// Fills a day that has no snapshot, with real recorded prices instead of today's.
// GitHub's scheduler can start the nightly run many hours late (on 9 Dec 2026 every midnight run came after noon New York
// time), and then the day is lost: a snapshot taken later would carry the prices of the wrong day. For each missing day this
// asks CoinGecko for the hourly history of every coin and writes what each coin stood at when that New York day ended:
//   snapshots/YYYY-MM-DD.json  price, market cap, 24h volume and circulating supply (market cap / price), marked "backfilled"
//   mcap/YYYY-MM-DD.json       the day's hourly market caps (only if that file is missing)
//   dominance.json, new.json   as the nightly snapshot writes them
//   readings.json              the Reading of that day, from the page's own Formula (only with the headless browser)
// The source must never contain the word "backfill": the page hides such days (they mark the history before 12 Nov 2026).
// Which coins: those of the snapshots right before and after the gap, so the list is the site's own list of those days.
// Nothing is estimated: a coin CoinGecko has no hour for is left out. CoinGecko keeps hourly history for 90 days, so only the
// last 80 days are looked at.
//   node scripts/backfill-snapshot.mjs                 every missing day (scripts/snapshot-time.mjs missingDays)
//   BACKFILL_DAYS=2026-12-08,... node scripts/...      only these days
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { missingDays } from "./snapshot-time.mjs";
import { build, write, writeReading } from "./record-snapshot.mjs";
import { nyMidnight } from "./record-intraday.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = process.env.SNAPSHOT_DIR || join(ROOT, "data");
const KEY = process.env.COINGECKO_KEY || "", BASE = "https://api.coingecko.com/api/v3/", WAIT = +process.env.CG_WAIT || (KEY ? 2200 : 13000);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const nextDay = d => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };

async function cg(path, tries = 5) {
  for (let i = 0; ; i++) {
    const r = await fetch(BASE + path, { headers: KEY ? { "x-cg-demo-api-key": KEY, accept: "application/json" } : { accept: "application/json" }, signal: AbortSignal.timeout(30000) }).catch(e => ({ ok: false, status: e.message }));
    if (r.ok) { await sleep(WAIT); return r.json(); }
    if (i >= tries) throw new Error("CoinGecko " + r.status + " for " + path.split("?")[0]);
    await sleep(r.status === 429 ? 65000 : 15000);
  }
}

const snapFiles = () => readdirSync(join(DATA, "snapshots")).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).map(f => f.slice(0, 10)).sort();
const readSnap = d => JSON.parse(readFileSync(join(DATA, "snapshots", d + ".json"), "utf8"));
/* the coins of the snapshots right before and after the day: [symbol, name, market cap there], the one before first */
export function neighbourCoins(day, days = snapFiles(), read = readSnap) {
  const before = days.filter(d => d < day).pop(), after = days.find(d => d > day), out = new Map();
  [before, after].filter(Boolean).forEach(d => read(d).coins.forEach(c => { const S = String(c[0]).toUpperCase(); if (!out.has(S)) out.set(S, [String(c[1]), +c[3] || 0]); }));
  return [...out].map(([S, v]) => [S, ...v]);
}
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
/* symbol -> CoinGecko id: the coin of that symbol in CoinGecko's top 1000 whose name matches, else the biggest of that symbol */
export function matchIds(coins, markets) {
  const bySym = {}; markets.forEach(m => { const S = String(m.symbol).toUpperCase(); (bySym[S] = bySym[S] || []).push(m); });
  const ids = {};
  coins.forEach(([S, name]) => { const c = bySym[S]; if (!c) return; ids[S] = (c.find(m => norm(m.name) === norm(name)) || c[0]).id; });
  return ids;
}
/* the value at the hour closest to t, if CoinGecko has one within 90 minutes */
export function at(series, t) {
  let best = null; (series || []).forEach(p => { if (p[1] != null && (!best || Math.abs(p[0] - t) < Math.abs(best[0] - t))) best = p; });
  return best && Math.abs(best[0] - t) <= 90 * 60000 ? best[1] : null;
}
/* one coin's hourly history -> the snapshot row and the day's hourly market caps */
export function coinOfDay(S, name, chart, start, end) {
  const price = at(chart.prices, end), cap = at(chart.market_caps, end), vol = at(chart.total_volumes, end);
  if (!(price > 0) || !(cap > 0)) return null;
  const hours = []; for (let t = start + 3600000; t <= end; t += 3600000) hours.push(at(chart.market_caps, t));
  return { row: [S, name, price, Math.round(cap), vol > 0 ? Math.round(vol) : null, Math.round(cap / price)], hours: hours.map(v => (v > 0 ? Math.round(v) : null)) };
}

async function readings(days) { /* the Reading of each day, from the page's own Formula, as the nightly run does it */
  const out = {};
  try {
    const { chromium } = await import("playwright"), browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      await page.goto(pathToFileURL(join(ROOT, "index.html")).href + "?snapshot=1");
      await page.waitForFunction(() => window.coinAtlasList && window.coinAtlasList.coins.length >= 150, null, { timeout: 120000 });
      await page.evaluate(() => document.getElementById("ratio-btn").click());
      await page.waitForSelector("#rt-reading .rt-vd", { state: "attached", timeout: 120000 }); await page.waitForTimeout(1500);
      for (const d of days) out[d] = await page.evaluate(d => { const x = window.coinAtlasDev.readAt(Date.parse(d + "T00:00:00Z"), ""); delete x.expl; return x; }, d);
    } finally { await browser.close(); }
  } catch (e) { console.log("Readings not recorded:", e.message.split("\n")[0]); }
  return out;
}

async function main() {
  const days = (process.env.BACKFILL_DAYS || "").split(",").map(s => s.trim()).filter(Boolean);
  const todo = days.length ? days : missingDays(Date.now(), DATA);
  if (!todo.length) return console.log("No missing days.");
  console.log("Missing days:", todo.join(" "));
  const markets = []; for (const p of [1, 2, 3, 4]) markets.push(...await cg("coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=" + p));
  const fg = {}; try { JSON.parse(readFileSync(join(DATA, "history", "fear-greed.json"), "utf8")).days.forEach(d => { fg[d[0]] = d[1]; }); } catch { /* none */ }
  const done = [];
  for (const day of todo) {
    if (existsSync(join(DATA, "snapshots", day + ".json"))) { console.log(day, "is already recorded"); continue; }
    const start = nyMidnight(day), end = nyMidnight(nextDay(day));
    if (Date.now() - end > 80 * 86400000) { console.log(day, "is too old for CoinGecko's hourly history"); continue; }
    if (Date.now() < end) { console.log(day, "has not ended yet"); continue; }
    const coins = neighbourCoins(day), ids = matchIds(coins, markets), rows = [], caps = {};
    for (const [S, name, near] of coins) {
      if (!ids[S]) continue;
      try {
        const chart = await cg("coins/" + encodeURIComponent(ids[S]) + "/market_chart/range?vs_currency=usd&from=" + Math.floor((start - 7200000) / 1000) + "&to=" + Math.ceil((end + 7200000) / 1000));
        const one = coinOfDay(S, name, chart, start, end);
        /* a market cap far from the one the site recorded the day before or after means CoinGecko's coin is another one of that symbol */
        if (one && near > 0 && (one.row[3] > near * 3 || one.row[3] < near / 3)) { console.log(S, "skipped: CoinGecko's", ids[S], "does not match the site's coin"); continue; }
        if (one) { rows.push(one.row); caps[S] = one.hours; }
      } catch (e) { console.log(S, "skipped:", e.message); }
    }
    const snap = build({ source: "CoinGecko hourly history · end of day", coins: rows.map(r => r.slice(0, 4)) }, Object.fromEntries(rows.map(r => [r[0], [r[4], r[5]]])));
    Object.assign(snap, { date: day, taken: new Date().toISOString(), ny: undefined, late: undefined, backfilled: true, at: new Date(end).toISOString() });
    if (fg[day] != null) snap.fg = fg[day];
    const out = write(snap);
    const mfile = join(DATA, "mcap", day + ".json");
    if (!existsSync(mfile)) {
      mkdirSync(join(DATA, "mcap"), { recursive: true });
      const times = []; for (let t = start + 3600000; t <= end; t += 3600000) times.push(t);
      const keep = snap.coins.slice(0, 200).map(c => c[0]).filter(S => caps[S] && caps[S].some(v => v != null));
      writeFileSync(mfile, JSON.stringify({ date: day, times, source: "CoinGecko hourly history · end of day" }).slice(0, -1) + ',"coins":{\n' + keep.map(k => JSON.stringify(k) + ":" + JSON.stringify(caps[k])).join(",\n") + "\n}}\n");
    }
    console.log(day, "· backfilled ·", snap.coins.length, "of", coins.length, "coins · BTC", snap.btc + "% · ETH", snap.eth + "% ·", out.days, "days recorded");
    done.push(day);
  }
  // new.json is counted from the newest snapshot; write() stamps it with the day it just wrote, so put the newest day back
  const nf = join(DATA, "new.json"), all = snapFiles();
  if (done.length && existsSync(nf)) { const j = JSON.parse(readFileSync(nf, "utf8")); j.updated = all[all.length - 1]; writeFileSync(nf, JSON.stringify(j, null, 1) + "\n"); }
  const rd = await readings(done.filter(d => !(JSON.parse(readFileSync(join(DATA, "readings.json"), "utf8"))[d])));
  for (const d of Object.keys(rd)) writeReading(d, Object.assign({ recorded: new Date().toISOString(), backfilled: true }, rd[d]));
  console.log("filled:", done.join(" ") || "none", "· readings:", Object.keys(rd).join(" ") || "none");
  if (process.env.GITHUB_OUTPUT) writeFileSync(process.env.GITHUB_OUTPUT, "filled=" + done.join(",") + "\n", { flag: "a" });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch(e => { console.log("Backfill failed:", e.message); process.exit(1); });
