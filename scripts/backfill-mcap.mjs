// Once, started by hand (.github/workflows/backfill-mcap.yml): the daily market cap of every coin of CoinGecko's top 250, as far back as free sources go,
// written to data/mcap-history/SYM.json as { sym, src, start: "YYYY-MM-DD", caps: [one value per UTC day from start, null where unknown] }.
// Stablecoins: DefiLlama's circulating supply (free, the whole history; a USD stablecoin's market cap is its supply in dollars).
// Other coins: Coin Metrics Community API, CapMrktCurUSD (free, no key, data under CC BY-NC 4.0).
// Coins neither source has are left out: the app keeps price x supply for them. From then on the nightly snapshot (data/mcap) adds every day.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "data", "mcap-history"), KEY = process.env.COINGECKO_KEY || "";
const CM = ["https://community-api.coinmetrics.io/v4", "https://api.coinmetrics.io/v4"], LLAMA = "https://stablecoins.llama.fi";
const sleep = ms => new Promise(r => setTimeout(r, ms)), DAY = 864e5;
async function getJson(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { accept: "application/json", ...(KEY && url.includes("coingecko") ? { "x-cg-demo-api-key": KEY } : {}) }, signal: AbortSignal.timeout(45000) });
      if (r.status === 429) { await sleep(15000); continue; } if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
    catch (e) { if (i === tries - 1) throw e; await sleep(3000 * (i + 1)); }
  }
  throw new Error("rate limited");
}
const dayOf = t => new Date(t).toISOString().slice(0, 10);
function pack(sym, src, pts) { /* pts: [[ms, cap]] -> one value per day */
  const m = new Map(); for (const [t, v] of pts) if (v > 0) m.set(dayOf(t), Math.round(v));
  const days = [...m.keys()].sort(); if (days.length < 30) return null;
  const t0 = Date.parse(days[0] + "T00:00:00Z"), t1 = Date.parse(days[days.length - 1] + "T00:00:00Z"), caps = [];
  for (let t = t0; t <= t1; t += DAY) caps.push(m.has(dayOf(t)) ? m.get(dayOf(t)) : null);
  return { sym, src, start: days[0], caps };
}
async function llama(stables) { /* symbol -> { id, peg } of DefiLlama's stablecoins */
  const j = await getJson(LLAMA + "/stablecoins"), map = {};
  for (const a of j.peggedAssets || []) { const S = String(a.symbol || "").toUpperCase(); if (S && !(S in map)) map[S] = { id: a.id, peg: a.pegType || "peggedUSD", price: a.price }; }
  return map;
}
async function llamaCaps(x) { /* [[ms, cap in USD]] */
  const j = await getJson(LLAMA + "/stablecoincharts/all?stablecoin=" + x.id), out = [];
  for (const r of j || []) { const t = +r.date * 1000, usd = r.totalCirculatingUSD && r.totalCirculatingUSD[x.peg], n = r.totalCirculating && r.totalCirculating[x.peg];
    const v = usd > 0 ? usd : x.peg === "peggedUSD" && n > 0 ? n : null; if (t > 0 && v) out.push([t, v]); }
  return out;
}
let cmBase = null;
async function cmCaps(sym) { /* [[ms, cap in USD]] from Coin Metrics, every page */
  const bases = cmBase ? [cmBase] : CM;
  for (const b of bases) {
    let url = b + "/timeseries/asset-metrics?assets=" + sym.toLowerCase() + "&metrics=CapMrktCurUSD&frequency=1d&page_size=10000&start_time=2009-01-01", out = [];
    try { for (let n = 0; url && n < 10; n++) { const j = await getJson(url, 2); for (const r of j.data || []) { const v = +r.CapMrktCurUSD; if (v > 0) out.push([Date.parse(r.time), v]); } url = j.next_page_url || null; await sleep(700); }
      cmBase = b; return out; } /* 10 requests per 6 seconds: one every 0.7 s */
    catch (e) { if (/HTTP 4/.test(e.message) && cmBase) return []; }
  }
  return [];
}
async function main() {
  const list = await getJson("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1");
  if (!Array.isArray(list) || !list.length) throw new Error("no coin list");
  let st = {}; try { st = await llama(); } catch (e) { console.log("DefiLlama list failed:", e.message); }
  mkdirSync(OUT, { recursive: true }); const index = {}, seen = new Set();
  for (const c of list) {
    const S = String(c.symbol || "").toUpperCase(); if (!S || seen.has(S) || /[^A-Z0-9]/.test(S)) continue; seen.add(S);
    let f = null;
    try { if (st[S]) f = pack(S, "DefiLlama", await llamaCaps(st[S])); } catch (e) { console.log(S, "DefiLlama:", e.message); }
    if (!f) try { f = pack(S, "Coin Metrics", await cmCaps(S)); } catch (e) { console.log(S, "Coin Metrics:", e.message); }
    if (f && c.market_cap > 0) { const last = f.caps.filter(v => v != null).pop(); if (last && Math.abs(last / c.market_cap - 1) > 0.6) { console.log(S, "skipped: does not match today's market cap (another asset with the same ticker?)"); f = null; } }
    if (!f) { console.log(S, "no history"); continue; }
    writeFileSync(join(OUT, S + ".json"), JSON.stringify(f)); index[S] = { src: f.src, start: f.start, days: f.caps.length };
    console.log(S, f.src, f.start, f.caps.length + " days");
  }
  writeFileSync(join(OUT, "index.json"), JSON.stringify({ made: new Date().toISOString(), coins: index }));
  console.log(Object.keys(index).length + " coins with history");
}
main().catch(e => { console.log("Backfill failed:", e.message); process.exit(1); });
