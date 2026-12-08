// Once, started by hand (.github/workflows/validate-mcap-wayback.yml), writes nothing: tests whether archived CoinGecko pages
// (Internet Archive) can give the coins that data/mcap-history does not cover a real circulating supply over time.
// For each coin it reads one archived page per month of the last 13 months, parses the circulating supply out of it,
// and compares against CoinGecko's own last 365 days (supply of a day = market cap / price):
//   anchor error  - parsed supply vs CoinGecko's supply of that day (is the parser right?)
//   daily error   - market cap from (supply interpolated between the anchors x real price) vs CoinGecko's market cap, every day
// The same numbers decide whether the full backfill uses this source, and for which coins.
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), HIST = join(ROOT, "data", "mcap-history");
const N = +(process.env.COINS || 60);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, json = true) {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(60000), headers: { "user-agent": "CoinAtlas data check (GitHub Actions)" } });
      if (r.ok) return json ? r.json() : r.text();
      if (r.status === 404) return null;
      console.log("  " + r.status + " " + url); await sleep((r.status === 429 ? 30000 : 5000) * (i + 1)); }
    catch (e) { console.log("  " + e.message + " " + url); await sleep(5000 * (i + 1)); }
  }
  return null;
}
const UNIT = { thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, billion: 1e9, b: 1e9, trillion: 1e12, t: 1e12 };
const num = s => +String(s).replace(/,/g, "");
/* every way a CoinGecko page has shown the circulating supply over the years; returns [value, which] */
function parse(html) {
  const txt = html.replace(/&nbsp;|&#160;/g, " ");
  let m = txt.match(/circulating supply of ([0-9][0-9,]*(?:\.[0-9]+)?)\s*(thousand|million|billion|trillion|k|m|b|t)?\b/i);
  if (m) return [num(m[1]) * (m[2] ? UNIT[m[2].toLowerCase()] : 1), "sentence"];
  m = txt.match(/"circulating_supply"\s*:\s*"?([0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+)?)/i);
  if (m) return [+m[1], "json"];
  const i = txt.search(/Circulating Supply/i);
  if (i >= 0) { const seg = txt.slice(i, i + 1500).replace(/<[^>]+>/g, " ");
    m = seg.match(/([0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]+)?)/); if (m) return [num(m[1]), "table"]; }
  return [null, "none"];
}
const day = t => Math.floor(t / 864e5);
const tsDay = ts => day(Date.UTC(+ts.slice(0, 4), +ts.slice(4, 6) - 1, +ts.slice(6, 8)));
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const pct = x => isFinite(x) ? (x * 100).toFixed(1) + "%" : "-";

const list = await get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1");
const coins = (list || []).filter(c => !existsSync(join(HIST, String(c.symbol).toUpperCase() + ".json"))).slice(0, N);
const now = new Date(), from = new Date(now - 400 * 864e5).toISOString().slice(0, 10).replace(/-/g, "");
console.log("coin | anchors (parsed/pages) | parser | anchor error median/max | daily error median/p90/max | note");
const res = [];
for (const c of coins) {
  const S = String(c.symbol).toUpperCase(), id = c.id;
  const mc = await get("https://api.coingecko.com/api/v3/coins/" + id + "/market_chart?vs_currency=usd&days=365"); await sleep(6500);
  if (!mc || !mc.prices) { console.log(S + " | - | - | - | - | no CoinGecko history"); continue; }
  const P = new Map(mc.prices.map(([t, v]) => [day(t), v])), M = new Map(mc.market_caps.map(([t, v]) => [day(t), v]));
  const cdx = await get("https://web.archive.org/cdx/search/cdx?url=coingecko.com/en/coins/" + id + "&output=json&fl=timestamp&filter=statuscode:200&collapse=timestamp:6&from=" + from);
  const stamps = (cdx || []).slice(1).map(r => String(r[0]));
  const anchors = [], how = {}, aErr = [];
  for (const ts of stamps) {
    const html = await get("https://web.archive.org/web/" + ts + "id_/https://www.coingecko.com/en/coins/" + id, false); await sleep(1500);
    if (!html) continue;
    const [v, w] = parse(html); how[w] = (how[w] || 0) + 1;
    const d = tsDay(ts), real = M.get(d) / P.get(d);
    if (!(v > 0)) continue;
    if (isFinite(real) && real > 0) aErr.push(Math.abs(v / real - 1));
    anchors.push([d, v]);
  }
  anchors.sort((a, b) => a[0] - b[0]);
  /* supply between anchors: straight line; before the first / after the last: held flat */
  const dErr = [];
  if (anchors.length) for (const [d, m] of M) { const p = P.get(d); if (!(m > 0 && p > 0)) continue;
    let s; const k = anchors.findIndex(a => a[0] >= d);
    if (k < 0) s = anchors[anchors.length - 1][1]; else if (k === 0) s = anchors[0][1];
    else { const [d0, s0] = anchors[k - 1], [d1, s1] = anchors[k]; s = s0 + (s1 - s0) * (d - d0) / (d1 - d0); }
    dErr.push(Math.abs(s * p / m - 1)); }
  const ds = [...dErr].sort((a, b) => a - b);
  const r = { S, n: anchors.length, pages: stamps.length, how: Object.entries(how).map(e => e.join(":")).join(" ") || "-",
    am: med(aErr), ax: Math.max(...aErr, NaN), dm: med(dErr), d9: ds[Math.floor(ds.length * 0.9)], dx: ds[ds.length - 1] };
  res.push(r);
  console.log([S, r.n + "/" + r.pages, r.how, pct(r.am) + " / " + pct(r.ax), pct(r.dm) + " / " + pct(r.d9) + " / " + pct(r.dx), aErr.length ? "" : "no anchor to check"].join(" | "));
}
const ok = res.filter(r => r.dm < 0.02).length, mid = res.filter(r => r.dm >= 0.02 && r.dm < 0.1).length, bad = res.length - ok - mid;
console.log("\n" + res.length + " coins checked: daily error under 2%: " + ok + ", 2-10%: " + mid + ", over 10% or no anchors: " + bad);
console.log("median of the daily medians: " + pct(med(res.map(r => r.dm).filter(isFinite))) + "; median anchor error: " + pct(med(res.map(r => r.am).filter(isFinite))));
