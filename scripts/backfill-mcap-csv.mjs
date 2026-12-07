// Once, started by hand (.github/workflows/backfill-mcap-csv.yml): the full daily market cap history of every coin of CoinGecko's top 250
// that data/mcap-history does not cover yet (SOL, BNB, TRX, AVAX ...), from the CSV that CoinGecko's own "Export data" button on each coin page
// offers (columns snapped_at, price, market_cap, total_volume). Written like the other files: data/mcap-history/SYM.json { sym, src, start, caps[] }.
// Files that already exist (DefiLlama, Coin Metrics) are kept. Credit: Data from CoinGecko (coingecko.com).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "data", "mcap-history"), KEY = process.env.COINGECKO_KEY || "";
const DERIV = /\b(wrapped|staked|restaked|bridged|tokenized|liquid staking|binance-peg)\b/i;
const sleep = ms => new Promise(r => setTimeout(r, ms)), DAY = 864e5, dayOf = t => new Date(t).toISOString().slice(0, 10);
const UA = { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36", accept: "text/csv,application/json;q=0.9,*/*;q=0.8" };
async function get(url, json) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: json && KEY ? { ...UA, "x-cg-demo-api-key": KEY } : UA, signal: AbortSignal.timeout(60000) }).catch(e => ({ ok: false, status: e.message }));
    if (r.ok) return json ? r.json() : r.text();
    console.log("  " + r.status + " for " + url); if (r.status === 404) return null;
    await sleep(r.status === 429 ? 70000 : 10000 * (i + 1));
  }
  return null;
}
function parse(csv) { /* -> [[ms, cap]] */
  const out = [], lines = String(csv || "").trim().split(/\r?\n/); if (!/snapped_at/.test(lines[0] || "")) return out;
  for (const l of lines.slice(1)) { const [t, , cap] = l.split(","); const ms = Date.parse(String(t).replace(" UTC", "Z").replace(" ", "T")), v = +cap; if (ms > 0 && v > 0) out.push([ms, v]); }
  return out;
}
function pack(sym, pts) {
  const m = new Map(); for (const [t, v] of pts) m.set(dayOf(t), Math.round(v));
  const days = [...m.keys()].sort(); if (days.length < 30) return null;
  const t0 = Date.parse(days[0] + "T00:00:00Z"), t1 = Date.parse(days[days.length - 1] + "T00:00:00Z"), caps = [];
  for (let t = t0; t <= t1; t += DAY) caps.push(m.has(dayOf(t)) ? m.get(dayOf(t)) : null);
  return { sym, src: "CoinGecko", start: days[0], caps };
}
async function main() {
  mkdirSync(OUT, { recursive: true });
  const idxFile = join(OUT, "index.json"), index = existsSync(idxFile) ? JSON.parse(readFileSync(idxFile, "utf8")) : { coins: {} };
  const list = await get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1", true);
  if (!Array.isArray(list) || !list.length) throw new Error("no coin list");
  let added = 0, failed = [];
  for (const c of list) {
    const S = String(c.symbol || "").toUpperCase(); if (!S || /[^A-Z0-9]/.test(S) || DERIV.test(c.name || "")) continue;
    if (existsSync(join(OUT, S + ".json"))) continue; /* DefiLlama or Coin Metrics already has it */
    await sleep(4000);
    const f = pack(S, parse(await get("https://www.coingecko.com/price_charts/export/" + encodeURIComponent(c.id) + "/usd.csv")));
    if (!f) { failed.push(S); console.log(S, "no CSV"); continue; }
    const last = f.caps.filter(v => v != null).pop(); if (c.market_cap > 0 && last && Math.abs(last / c.market_cap - 1) > 0.6) { failed.push(S); console.log(S, "skipped: last value does not match today's market cap"); continue; }
    writeFileSync(join(OUT, S + ".json"), JSON.stringify(f)); index.coins[S] = { src: f.src, start: f.start, days: f.caps.length }; added++;
    console.log(S, "CoinGecko", f.start, f.caps.length + " days");
    if (failed.length >= 8 && added === 0) throw new Error("the CSV export does not answer here (" + failed.join(", ") + ")");
  }
  index.made = new Date().toISOString(); writeFileSync(idxFile, JSON.stringify(index));
  console.log(added + " coins added, " + Object.keys(index.coins).length + " with history; without: " + (failed.join(", ") || "none"));
}
main().catch(e => { console.log("Backfill failed:", e.message); process.exit(1); });
