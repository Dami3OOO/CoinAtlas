// Once, started by hand (.github/workflows/backfill-t200-history.yml), read only by the mobile version: TOTAL 200 and the dominance
// for every day from 1 Jan 2018 up to the first day of data/dominance.json, written to data/mcap-history/TOTAL200.json with rows
// like data/dominance.json: { "YYYY-MM-DD": [btc %, eth %, total, coins, source, usdt %, stablecoins %, altcoins %] }.
//   - coins: every asset with a daily market cap at Coin Metrics Community (CapMrktCurUSD, free, CC BY-NC 4.0), dead ones included,
//     minus wrapped and staked copies and per-chain copies; stablecoins come from DefiLlama instead (every one it lists, dead ones too)
//   - each day: the 200 largest of them by that day's market cap, added up
// Coins neither source has are missing, so totals can be a little low; the log compares the overlap with dominance.json.
import { STABLECOINS } from "./stablecoins.mjs";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "data", "mcap-history");
const CM = ["https://community-api.coinmetrics.io/v4", "https://api.coinmetrics.io/v4"], LLAMA = "https://stablecoins.llama.fi", FROM = "2018-01-01";
const COPIES = new Set(["wbtc", "weth", "steth", "wsteth", "cbeth", "reth", "renbtc", "hbtc", "tbtc", "sbtc", "cbbtc", "beth", "seth", "seth2", "ankreth", "frxeth", "sfrxeth", "meth", "weeth", "ezeth", "rseth", "wbeth", "lbtc", "solvbtc", "wbnb", "wtrx", "wavax", "wmatic", "wftm", "btcb", "renfil", "stsol", "msol", "jitosol", "bnsol", "wust"]);
const sleep = ms => new Promise(r => setTimeout(r, ms)), DAY = 864e5, dayOf = t => new Date(t).toISOString().slice(0, 10);
async function getJson(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(60000) });
      if (r.status === 429) { await sleep(15000); continue; } if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
    catch (e) { if (i === tries - 1) throw e; await sleep(3000 * (i + 1)); }
  }
  throw new Error("rate limited");
}
let cmBase = null;
async function cm(path) { /* every page of a Coin Metrics answer */
  for (const b of cmBase ? [cmBase] : CM) {
    try { let url = b + path, out = []; for (let n = 0; url && n < 40; n++) { const j = await getJson(url, 2); out = out.concat(j.data || []); url = j.next_page_url || null; await sleep(700); }
      cmBase = b; return out; } /* 10 requests per 6 seconds: one every 0.7 s */
    catch (e) { if (cmBase) throw e; console.log(b, e.message); }
  }
  throw new Error("Coin Metrics unreachable");
}
function add(series, sym, day, v) { if (day < FROM || !(v > 0)) return; const s = series[sym] || (series[sym] = { sym, caps: {} }); s.caps[day] = (s.caps[day] || 0) + v; }

async function main() {
  const domFile = join(ROOT, "data", "dominance.json"), dom = existsSync(domFile) ? JSON.parse(readFileSync(domFile, "utf8")) : {};
  const first = Object.keys(dom).sort()[0] || dayOf(Date.now()), check = Object.keys(dom).sort().slice(0, 10), until = check[check.length - 1] || first;
  const series = {}, stableSyms = new Set(STABLECOINS);
  /* stablecoins: DefiLlama, every one it lists */
  const ll = await getJson(LLAMA + "/stablecoins?includePrices=true");
  for (const a of ll.peggedAssets || []) {
    const S = String(a.symbol || "").toUpperCase(), peg = a.pegType || "peggedUSD"; if (!S) continue; stableSyms.add(S);
    try { const j = await getJson(LLAMA + "/stablecoincharts/all?stablecoin=" + a.id);
      for (const r of j || []) { const usd = r.totalCirculatingUSD && r.totalCirculatingUSD[peg], n = r.totalCirculating && r.totalCirculating[peg]; add(series, S, dayOf(+r.date * 1000), usd > 0 ? usd : peg === "peggedUSD" ? n : 0); }
    } catch (e) { console.log(S, "DefiLlama:", e.message); }
    await sleep(250);
  }
  console.log(Object.keys(series).length + " stablecoins from DefiLlama");
  /* everything else: Coin Metrics, every asset with a daily market cap */
  const cat = await cm("/catalog-v2/asset-metrics?metrics=CapMrktCurUSD&page_size=10000"), assets = [];
  for (const a of cat) { const id = String(a.asset || ""); if (!id || /[_.]/.test(id) || COPIES.has(id) || stableSyms.has(id.toUpperCase())) continue;
    const m = (a.metrics || []).find(x => x.metric === "CapMrktCurUSD"), f = m && (m.frequencies || []).find(x => x.frequency === "1d");
    if (f && (!f.min_time || f.min_time.slice(0, 10) <= until) && (!f.max_time || f.max_time.slice(0, 10) >= FROM)) assets.push(id); }
  console.log(assets.length + " assets at Coin Metrics");
  for (let i = 0; i < assets.length; i += 20) { /* 20 assets per request */
    const ids = assets.slice(i, i + 20);
    try { const rows = await cm("/timeseries/asset-metrics?assets=" + ids.join(",") + "&metrics=CapMrktCurUSD&frequency=1d&page_size=10000&start_time=" + FROM + "&end_time=" + until + "&ignore_unsupported_errors=true");
      for (const r of rows) add(series, String(r.asset).toUpperCase(), String(r.time).slice(0, 10), +r.CapMrktCurUSD);
    } catch (e) { console.log(ids.join(","), e.message); }
  }
  /* each day: the 200 largest */
  const days = {}; Object.values(series).forEach(s => Object.keys(s.caps).forEach(d => (days[d] = days[d] || []).push([s.sym, s.caps[d]])));
  const out = {}, cmp = [];
  Object.keys(days).sort().forEach(d => {
    const top = days[d].sort((a, b) => b[1] - a[1]).slice(0, 200), tot = top.reduce((a, x) => a + x[1], 0), cap = s => (top.find(x => x[0] === s) || [0, 0])[1];
    if (top.length < 20 || !cap("BTC") || !cap("ETH")) return;
    const st = top.filter(x => stableSyms.has(x[0])).reduce((a, x) => a + x[1], 0) / tot * 100;
    const row = [+(cap("BTC") / tot * 100).toFixed(3), +(cap("ETH") / tot * 100).toFixed(3), Math.round(tot), top.length, "Coin Metrics + DefiLlama backfill", +(cap("USDT") / tot * 100).toFixed(3), +st.toFixed(3)];
    row.push(+Math.max(0, 100 - row[0] - row[1] - row[6]).toFixed(3));
    if (d < first) out[d] = row; else if (dom[d]) cmp.push(d + ": " + (tot / dom[d][2]).toFixed(3) + " of dominance.json, BTC.D " + row[0] + " vs " + dom[d][0]);
  });
  console.log("Overlap with dominance.json:\n" + (cmp.join("\n") || "none"));
  const ks = Object.keys(out); if (ks.length < 300) throw new Error("only " + ks.length + " days, nothing written");
  const per = {}; ks.forEach(d => { per[d.slice(0, 4)] = (per[d.slice(0, 4)] || 0) + 1; }); console.log("Days per year:", JSON.stringify(per));
  mkdirSync(OUT, { recursive: true }); writeFileSync(join(OUT, "TOTAL200.json"), JSON.stringify(out));
  console.log(ks.length + " days written, " + ks[0] + " to " + ks[ks.length - 1]);
}
main().catch(e => { console.log("Backfill failed:", e.message); process.exit(1); });
