// Once, started by hand (.github/workflows/backfill-mcap-supply.yml): market cap = daily price x circulating supply OF THAT DAY, for every coin
// of CoinGecko's top 250 that data/mcap-history does not cover yet (SOL, BNB, TRX, AVAX ...). Source: CoinDesk Data (formerly CryptoCompare):
// on-chain circulating supply per day and the CADLI index price per day. A free key (secret COINDESK_KEY) is used when there is one.
// Written like the other files: data/mcap-history/SYM.json { sym, src, start, caps[] }. Existing files (DefiLlama, Coin Metrics) are kept.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "data", "mcap-history");
const KEY = process.env.COINDESK_KEY || "", CG = process.env.COINGECKO_KEY || "", BASE = "https://data-api.coindesk.com";
const DERIV = /\b(wrapped|staked|restaked|bridged|tokenized|liquid staking|binance-peg)\b/i;
const sleep = ms => new Promise(r => setTimeout(r, ms)), DAY = 864e5, dayOf = t => new Date(t).toISOString().slice(0, 10);
let shown = 0;
async function get(url, hdr) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { accept: "application/json", ...(hdr || {}) }, signal: AbortSignal.timeout(60000) }).catch(e => ({ ok: false, status: e.message, text: async () => "" }));
    if (r.ok) return r.json();
    const body = await r.text().catch(() => ""); if (shown++ < 6) console.log("  " + r.status + " " + url.replace(/api_key=[^&]+/, "api_key=***") + " " + body.slice(0, 200));
    if (r.status === 429) { await sleep(30000); continue; } if (r.status >= 400 && r.status < 500) return null; await sleep(5000);
  }
  return null;
}
const cd = (path) => get(BASE + path + (KEY ? "&api_key=" + KEY : ""));
const rows = j => { const d = j && (j.Data && (Array.isArray(j.Data) ? j.Data : j.Data.Data)); return Array.isArray(d) ? d : []; };
async function series(path, field) { /* every page back in time -> Map(day -> value) */
  const m = new Map(); let to = Math.floor(Date.now() / 1000);
  for (let p = 0; p < 6; p++) {
    const r = rows(await cd(path + "&limit=2000&to_ts=" + to)); if (!r.length) break;
    let min = Infinity; for (const x of r) { const t = +(x.TIMESTAMP || x.time) * 1000, v = +x[field]; if (t > 0) { min = Math.min(min, t); if (v > 0) m.set(dayOf(t), v); } }
    if (r.length < 2000 || !isFinite(min)) break; to = Math.floor(min / 1000) - 86400; await sleep(300);
  }
  return m;
}
async function main() {
  mkdirSync(OUT, { recursive: true });
  const idxFile = join(OUT, "index.json"), index = existsSync(idxFile) ? JSON.parse(readFileSync(idxFile, "utf8")) : { coins: {} };
  const list = await get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1", CG ? { "x-cg-demo-api-key": CG } : null);
  if (!Array.isArray(list) || !list.length) throw new Error("no coin list");
  console.log("CoinDesk key: " + (KEY ? "yes" : "no"));
  let added = 0, tried = 0; const without = [];
  for (const c of list) {
    const S = String(c.symbol || "").toUpperCase(); if (!S || /[^A-Z0-9]/.test(S) || DERIV.test(c.name || "")) continue;
    if (existsSync(join(OUT, S + ".json"))) continue; tried++;
    const sup = await series("/onchain/v2/historical/supply/days?asset=" + S + "&asset_lookup_priority=SYMBOL", "SUPPLY_CIRCULATING");
    const px = sup.size ? await series("/index/cc/v1/historical/days?market=cadli&instrument=" + S + "-USD", "CLOSE") : new Map();
    const days = [...px.keys()].filter(d => sup.has(d)).sort();
    if (days.length < 30) { without.push(S); console.log(S, "no history (supply " + sup.size + " days, price " + px.size + " days)"); if (tried >= 6 && !added) throw new Error("CoinDesk answers nothing usable here" + (KEY ? "" : ": a free key (secret COINDESK_KEY) is probably needed")); continue; }
    const t0 = Date.parse(days[0] + "T00:00:00Z"), t1 = Date.parse(days[days.length - 1] + "T00:00:00Z"), caps = [];
    let ls = null; for (let t = t0; t <= t1; t += DAY) { const d = dayOf(t); if (sup.has(d)) ls = sup.get(d); caps.push(px.has(d) && ls ? Math.round(px.get(d) * ls) : null); } /* a missing supply day keeps the last known one */
    const last = caps.filter(v => v != null).pop(); if (c.market_cap > 0 && last && Math.abs(last / c.market_cap - 1) > 0.5) { without.push(S); console.log(S, "skipped: " + (last / c.market_cap).toFixed(2) + "x today's market cap"); continue; }
    writeFileSync(join(OUT, S + ".json"), JSON.stringify({ sym: S, src: "CoinDesk", start: days[0], caps })); index.coins[S] = { src: "CoinDesk", start: days[0], days: caps.length }; added++;
    console.log(S, "CoinDesk", days[0], caps.length + " days, today " + (last / c.market_cap).toFixed(2) + "x CoinGecko");
    await sleep(500);
  }
  index.made = new Date().toISOString(); writeFileSync(idxFile, JSON.stringify(index));
  console.log(added + " coins added, " + Object.keys(index.coins).length + " with history; without: " + (without.join(", ") || "none"));
}
main().catch(e => { console.log("Backfill failed:", e.message); process.exit(1); });
