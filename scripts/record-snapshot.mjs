// Daily snapshot of the CoinAtlas top 300. Run by .github/workflows/record-snapshot.yml right after midnight in New York;
// a snapshot is the record of the New York day that just ended (scripts/snapshot-time.mjs).
//
// Writes under data/:
//   snapshots/YYYY-MM-DD.json  the top 300 of that day: symbol, name, price, market cap, 24h volume, circulating supply
//                              (volume and supply from Coinpaprika only, so they stay comparable from day to day).
//                              Total, dominance and "new in the top 200" use the first 200, as the site does.
//   readings.json              the Reading of the BTC|ETH Ratio as it stood at the end of each day: what the site really said
//   dominance.json             one line per day: [BTC %, ETH %, total market cap, coins, source, USDT %, stablecoins %, altcoins %]
//   new.json                   coins that entered the top 200 less than 14 snapshots ago
//   history/btc-eth.json       every daily close of BTC and ETH since 2017 (Binance)
//   history/fear-greed.json    every daily Fear & Greed value since 2018 (alternative.me)
//   logos/SYMBOL.png           one logo per coin, fetched once, so the page has a logo even when its live source has none
// The two history files are the page's backup for when those sources are unreachable. Days already
// stored are never dropped: each run only adds to them or corrects them.
//
// The list comes from the page itself: index.html is opened in a headless browser and its own
// top 200 is read out, so the snapshot always matches what the site shows. If the page cannot
// build a list, CoinGecko's or CoinPaprika's top 200 is stored instead and marked as such.
import { STABLECOINS } from "./stablecoins.mjs";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = process.env.SNAPSHOT_DIR || join(ROOT, "data");
import { snapshotDay } from "./snapshot-time.mjs";
const DAY = snapshotDay(), MODE = process.env.SNAPSHOT_MODE || "manual";
const NEW_WINDOW = 14;

export async function pageList(prepare) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    if (prepare) await prepare(page);
    await page.goto(pathToFileURL(join(ROOT, "index.html")).href + "?snapshot=1");
    const h = await page.waitForFunction(() => (window.coinAtlasList && window.coinAtlasList.coins.length >= 150 ? window.coinAtlasList : null), null, { timeout: 120000 });
    const list = await h.jsonValue();
    let reading = null;
    try { /* the Reading of the day, from the page's own Formula, with only the data of that day */
      await page.evaluate(() => document.getElementById("ratio-btn").click());
      await page.waitForSelector("#rt-reading .rt-vd", { state: "attached", timeout: 120000 }); await page.waitForTimeout(1500);
      reading = await page.evaluate(d => { const x = window.coinAtlasDev.readAt(Date.parse(d + "T00:00:00Z"), ""); delete x.expl; return x; }, DAY);
    } catch (e) { console.log("Reading not recorded:", e.message.split("\n")[0]); }
    return { source: "CoinAtlas · " + list.label, coins: list.coins, reading };
  } finally { await browser.close(); }
}

async function getJson(url) {
  const r = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error("HTTP " + r.status + " from " + new URL(url).hostname);
  return r.json();
}
async function apiList() {
  const sources = [
    ["CoinGecko top 300", async () => [1, 2].reduce(async (acc, pg) => (await acc).concat((await getJson("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=" + pg)).map(c => [String(c.symbol).toUpperCase(), c.name, c.current_price, c.market_cap])), Promise.resolve([]))],
    ["CoinPaprika top 300", async () => (await getJson("https://api.coinpaprika.com/v1/tickers")).map(c => [String(c.symbol).toUpperCase(), c.name, c.quotes?.USD?.price, c.quotes?.USD?.market_cap])]
  ];
  let last;
  for (const [source, get] of sources) for (let attempt = 0; attempt < 3; attempt++) {
    try { return { source, coins: await get() }; }
    catch (e) { last = e; console.log(source, "attempt", attempt + 1, "failed:", e.message); await new Promise(r => setTimeout(r, 15000 * (attempt + 1))); }
  }
  throw last;
}

const dayOf = t => new Date(t).toISOString().slice(0, 10);
async function klines(pair, get) {
  const out = {};
  for (let start = 0; ;) {
    const rows = await get("https://data-api.binance.vision/api/v3/klines?symbol=" + pair + "&interval=1d&startTime=" + start + "&limit=1000");
    rows.forEach(r => { out[dayOf(r[0])] = +r[4]; });
    if (rows.length < 1000) return out;
    start = rows[rows.length - 1][0] + 1;
  }
}
function merge(name, source, fresh) { /* fresh: { "YYYY-MM-DD": row values } */
  const dir = join(DATA, "history"), file = join(dir, name); mkdirSync(dir, { recursive: true });
  const all = {};
  if (existsSync(file)) JSON.parse(readFileSync(file, "utf8")).days.forEach(d => { all[d[0]] = d.slice(1); });
  Object.keys(fresh).forEach(k => { all[k] = fresh[k]; });
  const keys = Object.keys(all).sort();
  writeFileSync(file, JSON.stringify({ updated: DAY, source }).slice(0, -1) + ',"days":[\n' + keys.map(k => JSON.stringify([k].concat(all[k]))).join(",\n") + "\n]}\n");
  return keys.length;
}
export async function recordHistory(get = getJson) { /* each source on its own: one failing must not block the other, and neither blocks the snapshot */
  const out = {};
  try {
    const [b, e] = [await klines("BTCUSDT", get), await klines("ETHUSDT", get)], rows = {};
    Object.keys(b).forEach(k => { if (b[k] > 0 && e[k] > 0) rows[k] = [b[k], e[k]]; });
    if (Object.keys(rows).length < 30) throw new Error("too few days");
    out.ratio = merge("btc-eth.json", "Binance daily closes, BTCUSDT and ETHUSDT", rows);
  } catch (e) { console.log("BTC|ETH history not updated:", e.message); }
  try {
    const j = await get("https://api.alternative.me/fng/?limit=0"), rows = {};
    j.data.forEach(d => { const v = parseInt(d.value, 10); if (v >= 0) rows[dayOf(d.timestamp * 1000)] = [v]; });
    if (Object.keys(rows).length < 30) throw new Error("too few days");
    out.fg = merge("fear-greed.json", "alternative.me Fear & Greed Index", rows);
    out.fgToday = rows[DAY] ? rows[DAY][0] : null;
  } catch (e) { console.log("Fear & Greed history not updated:", e.message); }
  return out;
}

async function getImage(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  if (!(r.headers.get("content-type") || "").startsWith("image/") || buf.length < 200 || buf.length > 400000) throw new Error("not a usable image");
  return buf;
}
export async function recordLogos(coins, get = getImage) { /* coins: [symbol, name, price, cap, image url, paprika id]. Only coins without a stored logo are fetched */
  const dir = join(DATA, "logos"); mkdirSync(dir, { recursive: true });
  const todo = coins.filter(c => /^[A-Z0-9]{1,15}$/.test(c[0]) && !existsSync(join(dir, c[0] + ".png")));
  let saved = 0;
  const one = async c => {
    const s = encodeURIComponent(c[0].toLowerCase());
    const urls = [c[4], c[5] && "https://static.coinpaprika.com/coin/" + encodeURIComponent(c[5]) + "/logo.png", "https://assets.coincap.io/assets/icons/" + s + "@2x.png", "https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/" + s + ".png"].filter(Boolean);
    for (const url of urls) { try { writeFileSync(join(dir, c[0] + ".png"), await get(url)); saved++; return; } catch { /* next source */ } }
  };
  for (let i = 0; i < todo.length; i += 8) await Promise.all(todo.slice(i, i + 8).map(one));
  return { saved, missing: todo.length - saved };
}

/* 24h volume and circulating supply of every coin, from Coinpaprika: { SYMBOL: [volume, supply] }, the biggest coin of a symbol wins */
export async function extras(get = getJson) {
  const out = {};
  try { (await get("https://api.coinpaprika.com/v1/tickers")).forEach(t => { const s = String(t.symbol).toUpperCase(); if (out[s]) return; out[s] = [Math.round(+t.quotes?.USD?.volume_24h || 0) || null, +t.circulating_supply || null]; }); }
  catch (e) { console.log("volume and supply not added:", e.message); }
  return out;
}
function shares(top, total, cap) { /* stablecoins and altcoins as recorded that day, so a later change of the stablecoin list never changes a past day */
  const st = top.filter(c => STABLECOINS.includes(c[0])).reduce((a, c) => a + c[3], 0) / total * 100, b = cap("BTC") / total * 100, e = cap("ETH") / total * 100;
  return { stable: +st.toFixed(3), alts: +Math.max(0, 100 - b - e - st).toFixed(3) };
}
export function build(found, ext = {}) {
  const all = found.coins.map(c => [String(c[0]).toUpperCase(), String(c[1]), +c[2] || 0, +c[3] || 0]).sort((a, b) => b[3] - a[3]).slice(0, 300);
  all.forEach(c => { const x = ext[c[0]]; c.push(x ? x[0] : null, x ? x[1] : null); });
  const top = all.slice(0, 200), total = top.reduce((s, c) => s + c[3], 0), cap = s => (top.find(c => c[0] === s) || [])[3] || 0; /* totals and dominance: the top 200, as on the site */
  if (all.length < 150 || !(cap("BTC") > 0) || !(cap("ETH") > 0)) throw new Error("incomplete list: " + all.length + " coins");
  return { date: DAY, taken: new Date().toISOString(), ny: MODE === "midnight" || undefined, late: MODE === "backup" || undefined, source: found.source, total: Math.round(total), btc: +(cap("BTC") / total * 100).toFixed(3), eth: +(cap("ETH") / total * 100).toFixed(3), ...shares(top, total, cap), ratio: +(all.find(c => c[0] === "BTC")[2] / all.find(c => c[0] === "ETH")[2]).toFixed(4), fields: ["symbol", "name", "price", "market cap", "24h volume", "circulating supply"], coins: all };
}

export function write(snap) {
  const dir = join(DATA, "snapshots"); mkdirSync(dir, { recursive: true });
  const { coins, ...head } = snap;
  writeFileSync(join(dir, snap.date + ".json"), JSON.stringify(head).slice(0, -1) + ',"coins":[\n' + coins.map(c => JSON.stringify(c)).join(",\n") + "\n]}\n");

  const domFile = join(DATA, "dominance.json"), dom = existsSync(domFile) ? JSON.parse(readFileSync(domFile, "utf8") || "{}") : {};
  dom[snap.date] = [snap.btc, snap.eth, snap.total, Math.min(200, coins.length), snap.source, +((coins.slice(0, 200).find(c => c[0] === "USDT") || [0, 0, 0, 0])[3] / snap.total * 100).toFixed(3), snap.stable, snap.alts]; /* [.., USDT %, stablecoins %, altcoins %] */
  writeFileSync(domFile, "{\n" + Object.keys(dom).sort().map(k => JSON.stringify(k) + ": " + JSON.stringify(dom[k])).join(",\n") + "\n}\n");

  // new in the top 200: how many snapshots in a row, counted back from today, a coin has been on the list
  const days = readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().slice(-NEW_WINDOW).reverse();
  const sets = days.map(f => new Set(JSON.parse(readFileSync(join(dir, f), "utf8")).coins.slice(0, 200).map(c => c[0]))); /* the top 200, also in snapshots that keep 300 */
  const ready = sets.length >= NEW_WINDOW, fresh = {};
  if (ready) for (const sym of sets[0]) { /* how far back the coin has been in the top 200; a gap of up to 2 days (a source that missed it) does not make it new */
    let n = 0, miss = 0; for (let i = 0; i < sets.length; i++) { if (sets[i].has(sym)) { n = i + 1; miss = 0; } else if (++miss > 2) break; }
    if (n < NEW_WINDOW) fresh[sym] = n;
  }
  writeFileSync(join(DATA, "new.json"), JSON.stringify({ updated: snap.date, snapshots: readdirSync(dir).length, window: NEW_WINDOW, ready, coins: fresh }, null, 1) + "\n");
  return { days: Object.keys(dom).length, fresh };
}
export function writeReading(day, r) { /* one line per day in readings.json; a day already there is replaced */
  const file = join(DATA, "readings.json"), all = existsSync(file) ? JSON.parse(readFileSync(file, "utf8") || "{}") : {};
  all[day] = r;
  writeFileSync(file, "{\n" + Object.keys(all).sort().map(k => JSON.stringify(k) + ": " + JSON.stringify(all[k])).join(",\n") + "\n}\n");
  return Object.keys(all).length;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let found;
  try { found = await pageList(); }
  catch (e) { console.log("CoinAtlas list not available (" + e.message.split("\n")[0] + "), using a public top 200 instead"); found = await apiList(); }
  const hist = await recordHistory(), snap = build(found, await extras());
  if (hist.fgToday != null) snap.fg = hist.fgToday;
  const out = write(snap);
  if (found.reading) console.log("reading:", found.reading.call, "· score", found.reading.score, "·", writeReading(DAY, Object.assign({ recorded: snap.taken }, found.reading)), "days recorded");
  const on = new Set(snap.coins.map(c => c[0])), logos = await recordLogos(found.coins.filter(c => on.has(String(c[0]).toUpperCase())).map(c => [String(c[0]).toUpperCase(), ...c.slice(1)])).catch(e => ({ saved: 0, missing: e.message }));
  console.log("logos: saved", logos.saved, "· still without a logo:", logos.missing);
  console.log("history: BTC|ETH", hist.ratio || "unchanged", "days · Fear & Greed", hist.fg || "unchanged", "days");
  console.log(snap.date, "·", snap.source, "·", snap.coins.length, "coins · BTC", snap.btc + "% · ETH", snap.eth + "% ·", out.days, "days recorded · new:", Object.keys(out.fresh).join(" ") || "none");
}
