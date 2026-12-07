// Once an hour: the market cap of every coin of CoinGecko's top 250, added to .mcap-hours/YYYY-MM-DD.json (the New York day).
// The file lives in the GitHub Actions cache between the hourly runs (.github/workflows/collect-mcap.yml); the nightly snapshot
// (scripts/record-mcap.mjs in record-snapshot.yml) writes the finished day into data/mcap with everything else.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { nyParts } from "./snapshot-time.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), DIR = join(ROOT, ".mcap-hours"), KEY = process.env.COINGECKO_KEY || "";
async function markets() {
  const r = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1",
    { headers: KEY ? { "x-cg-demo-api-key": KEY, accept: "application/json" } : { accept: "application/json" }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error("HTTP " + r.status); return r.json();
}
async function main() {
  let list = null; for (let i = 0; i < 3 && !list; i++) { try { list = await markets(); } catch (e) { console.log("try " + (i + 1) + ":", e.message); await new Promise(r => setTimeout(r, 20000)); } }
  if (!Array.isArray(list) || !list.length) throw new Error("no market caps");
  const t = Date.now(), day = process.env.MCAP_DAY || nyParts(t).day, file = join(DIR, day + ".json"); mkdirSync(DIR, { recursive: true });
  const j = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { date: day, hours: [] }, caps = {};
  for (const c of list) { const S = String(c.symbol || "").toUpperCase(); if (S && c.market_cap > 0 && !(S in caps)) caps[S] = Math.round(c.market_cap); }
  j.hours.push({ t, caps }); writeFileSync(file, JSON.stringify(j));
  console.log(day + ": hour " + j.hours.length + ", " + Object.keys(caps).length + " coins");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch(e => { console.log("Market caps not collected:", e.message); process.exit(1); });
