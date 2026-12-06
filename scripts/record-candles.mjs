// Records the daily candles of every crypto chart the Charts screen shows, into data/candles/<venue>/<SYMBOL>.json: [date, open, high, low, close, volume].
// For each coin of the newest snapshot (without stablecoins, the top 250 so a coin entering the top 200 already has its history):
//   spot     the same source the Charts screen uses: Bitstamp USD, else Coinbase USD, else Binance USDT, else Bitget USDT,
//            else KuCoin USDT (KCS and others: KuCoin sends no CORS headers, so the browser only gets these from here)
//   binance  Binance USDT perpetual (its servers refuse some regions; then this part is skipped and logged)
//   bitget   Bitget USDT perpetual
// The first run loads the whole history; every run after that only the last days, merged into the file. Weekly and monthly candles are built from these.
// Run: node scripts/record-candles.mjs   (FULL=1 loads every history again)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { STABLECOINS } from "./stablecoins.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "data", "candles"), DAY = 864e5, FULL = process.env.FULL === "1";
const TOP = 250, EXTRA_FUT = ["XAUUSDT", "XAGUSDT"]; /* the live metals of Commodities */
const sleep = ms => new Promise(r => setTimeout(r, ms));
const iso = t => new Date(t).toISOString().slice(0, 10);
const rd = v => +(+v).toPrecision(8);
async function get(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (CoinAtlas data job)" } }); if (r.status === 429 || r.status >= 500) throw new Error("status " + r.status); if (!r.ok) { const e = new Error("status " + r.status); e.hard = true; throw e; } return await r.json(); }
    catch (e) { if (e.hard || i === tries - 1) throw e; await sleep(1500 * (i + 1)); }
  }
}

/* ---------- the coins ---------- */
const snaps = readdirSync(join(ROOT, "data", "snapshots")).filter(f => /^\d{4}-\d\d-\d\d\.json$/.test(f)).sort();
const snap = JSON.parse(readFileSync(join(ROOT, "data", "snapshots", snaps[snaps.length - 1]), "utf8"));
const coins = []; for (const c of snap.coins) { const s = String(c[0]).toUpperCase(); if (STABLECOINS.includes(s) || coins.includes(s)) continue; coins.push(s); if (coins.length >= TOP) break; }
console.log(coins.length + " coins from snapshot " + snap.date);

/* ---------- what each venue lists ---------- */
const listed = { bs: new Set(), cb: new Set(), bn: new Set(), bgs: new Set(), ku: new Set(), bnf: new Set(), bgf: new Set() };
const lists = [
  ["bs", "https://www.bitstamp.net/api/v2/trading-pairs-info/", j => j.filter(x => x.trading !== "Disabled").map(x => x.url_symbol)],
  ["cb", "https://api.exchange.coinbase.com/products", j => j.filter(x => x.status === "online" && x.quote_currency === "USD").map(x => x.id)],
  ["bn", "https://data-api.binance.vision/api/v3/exchangeInfo?permissions=SPOT", j => j.symbols.filter(x => x.status === "TRADING").map(x => x.symbol)],
  ["bgs", "https://api.bitget.com/api/v2/spot/public/symbols", j => j.data.filter(x => x.status === "online").map(x => x.symbol)],
  ["ku", "https://api.kucoin.com/api/v2/symbols", j => j.data.filter(x => x.enableTrading).map(x => x.symbol)],
  ["bnf", "https://fapi.binance.com/fapi/v1/exchangeInfo", j => j.symbols.filter(x => x.status === "TRADING" && x.contractType === "PERPETUAL").map(x => x.symbol)],
  ["bgf", "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES", j => j.data.map(x => x.symbol)]];
for (const [k, url, f] of lists) { try { f(await get(url)).forEach(s => listed[k].add(s)); console.log("list " + k + ": " + listed[k].size); } catch (e) { console.log("list " + k + ": not reachable (" + e.message + "), skipped"); } }
const fsym = (set, s) => [s + "USDT", "1000" + s + "USDT", "1000000" + s + "USDT"].find(x => set.has(x)); /* very cheap coins are listed as 1000PEPEUSDT */

/* ---------- loaders: each returns [[date, o, h, l, c, v]] from `from` (ms) to now ---------- */
async function bitstamp(pair, from) { /* newest first: walks back from today with end, as asking from a start before the pair existed answers nothing */
  const out = []; let end = Math.floor(Date.now() / 1000);
  for (let n = 0; n < 20; n++) {
    const j = await get(`https://www.bitstamp.net/api/v2/ohlc/${pair}/?step=86400&limit=1000&end=${end}`), d = (j && j.data && j.data.ohlc) || [];
    d.forEach(x => out.push([iso(+x.timestamp * 1000), rd(x.open), rd(x.high), rd(x.low), rd(x.close), rd(x.volume)]));
    if (d.length < 1000) break; const first = Math.min(...d.map(x => +x.timestamp)); if (first * 1000 <= from) break; end = first - 86400; await sleep(250);
  }
  return out;
}
async function coinbase(id, from) {
  const out = [], step = 300 * 86400;
  for (let t = Math.floor(from / 1000), now = Date.now() / 1000; t < now; t += step) {
    const j = await get(`https://api.exchange.coinbase.com/products/${id}/candles?granularity=86400&start=${new Date(t * 1000).toISOString()}&end=${new Date(Math.min(now, t + step) * 1000).toISOString()}`);
    (j || []).forEach(x => out.push([iso(x[0] * 1000), rd(x[3]), rd(x[2]), rd(x[1]), rd(x[4]), rd(x[5])])); await sleep(250);
  }
  return out;
}
async function binanceLike(base, sym, from, lim) {
  const out = []; let start = from;
  for (let n = 0; n < 20; n++) {
    const j = await get(`${base}?symbol=${sym}&interval=1d&limit=${lim}&startTime=${start}`);
    (j || []).forEach(x => out.push([iso(x[0]), rd(x[1]), rd(x[2]), rd(x[3]), rd(x[4]), rd(x[5])]));
    if (!j || j.length < lim) break; start = j[j.length - 1][0] + DAY; await sleep(200);
  }
  return out;
}
async function bitget(url, from) { /* newest first, 200 per answer, walking back with endTime */
  const out = []; let end = Date.now() + DAY;
  for (let n = 0; n < 40; n++) {
    const j = await get(url + "&limit=200&endTime=" + end), d = (j && j.data) || [];
    d.forEach(x => out.push([iso(+x[0]), rd(x[1]), rd(x[2]), rd(x[3]), rd(x[4]), rd(x[5])]));
    if (d.length < 200) break; const first = Math.min(...d.map(x => +x[0])); if (first <= from) break; end = first; await sleep(200);
  }
  return out;
}

async function kucoin(sym, from) { /* newest first, 1500 per answer, walking back with endAt */
  const out = []; let end = Math.floor(Date.now() / 1000) + 86400;
  for (let n = 0; n < 20; n++) {
    const j = await get(`https://api.kucoin.com/api/v1/market/candles?type=1day&symbol=${sym}&startAt=${Math.max(Math.floor(from / 1000), end - 1500 * 86400)}&endAt=${end}`), d = (j && j.data) || [];
    d.forEach(x => out.push([iso(+x[0] * 1000), rd(x[1]), rd(x[3]), rd(x[4]), rd(x[2]), rd(x[5])])); /* [time, open, close, high, low, volume] */
    if (d.length < 1500) break; const first = Math.min(...d.map(x => +x[0])); if (first * 1000 <= from) break; end = first - 1; await sleep(250);
  }
  return out;
}

/* ---------- one file ---------- */
let saved = 0, failed = 0;
async function record(venue, sym, source, load) {
  const dir = join(OUT, venue); mkdirSync(dir, { recursive: true });
  const file = join(dir, sym + ".json"); let old = [];
  if (!FULL && existsSync(file)) { try { old = JSON.parse(readFileSync(file, "utf8")).days || []; } catch (e) {} }
  const from = old.length ? Date.parse(old[old.length - 1][0] + "T00:00:00Z") - 5 * DAY : Date.UTC(2010, 0, 1); /* the last days again: today's candle is still moving */
  try {
    const fresh = await load(from), m = new Map(old.map(r => [r[0], r]));
    fresh.forEach(r => { if (r.slice(1, 5).every(v => isFinite(v) && v > 0)) m.set(r[0], r); });
    const days = [...m.values()].sort((a, b) => a[0] < b[0] ? -1 : 1);
    if (!days.length) throw new Error("no candles");
    writeFileSync(file, '{"updated":"' + days[days.length - 1][0] + '","source":"' + source + ', daily","days":[\n' + days.map(r => JSON.stringify(r)).join(",\n") + "\n]}\n");
    saved++; if (!old.length) console.log(venue + "/" + sym + ": " + days.length + " days from " + days[0][0]);
  } catch (e) { failed++; console.log(venue + "/" + sym + ": skipped, " + e.message); }
}

for (const s of coins) {
  const lo = s.toLowerCase();
  if (listed.bs.has(lo + "usd")) await record("spot", s + "USD", "Bitstamp " + s + "/USD", f => bitstamp(lo + "usd", f));
  else if (listed.cb.has(s + "-USD")) await record("spot", s + "USD", "Coinbase " + s + "-USD", f => coinbase(s + "-USD", f));
  else if (listed.bn.has(s + "USDT")) await record("spot", s + "USDT", "Binance " + s + "/USDT", f => binanceLike("https://data-api.binance.vision/api/v3/klines", s + "USDT", f, 1000));
  else if (listed.bgs.has(s + "USDT")) await record("spot", s + "USDT", "Bitget " + s + "/USDT", f => bitget(`https://api.bitget.com/api/v2/spot/market/history-candles?symbol=${s}USDT&granularity=1day`, f));
  else if (listed.ku.has(s + "-USDT")) await record("spot", s + "USDT", "KuCoin " + s + "/USDT", f => kucoin(s + "-USDT", f));
  const bf = fsym(listed.bnf, s); if (bf) await record("binance", bf, "Binance Futures " + bf, f => binanceLike("https://fapi.binance.com/fapi/v1/klines", bf, f, 1500));
  const gf = fsym(listed.bgf, s); if (gf) await record("bitget", gf, "Bitget Futures " + gf, f => bitget(`https://api.bitget.com/api/v2/mix/market/history-candles?symbol=${gf}&productType=USDT-FUTURES&granularity=1D`, f));
}
for (const s of EXTRA_FUT) if (listed.bnf.has(s)) await record("binance", s, "Binance Futures " + s, f => binanceLike("https://fapi.binance.com/fapi/v1/klines", s, f, 1500));
console.log(saved + " files saved, " + failed + " skipped");
