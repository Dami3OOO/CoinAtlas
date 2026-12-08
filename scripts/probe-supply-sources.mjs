// Once, started by hand (.github/workflows/probe-supply-sources.yml), writes nothing: for every top 250 coin that data/mcap-history does not cover,
// checks which free source could give its circulating supply over time, and prints a table:
//   unlocks  - an open unlock schedule in DefiLlama's emissions-adapters repository (cloned by the workflow into ./ea)
//   wayback  - how many archived copies of its CoinGecko page the Internet Archive holds, per year (each one shows the circulating supply of that day)
// plus one test read of an archived page, to see that the supply can be parsed out of it.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), HIST = join(ROOT, "data", "mcap-history"), EA = join(ROOT, "ea");
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, json = true) { for (let i = 0; i < 3; i++) { try { const r = await fetch(url, { signal: AbortSignal.timeout(60000) }); if (r.ok) return json ? r.json() : r.text(); console.log("  " + r.status + " " + url); if (r.status === 404) return null; } catch (e) { console.log("  " + e.message + " " + url); } await sleep(4000 * (i + 1)); } return null; }
const lic = existsSync(join(EA, "LICENSE")) ? readFileSync(join(EA, "LICENSE"), "utf8").split("\n").slice(0, 3).join(" ") : "no LICENSE file";
console.log("emissions-adapters license: " + lic);
const files = existsSync(join(EA, "protocols")) ? readdirSync(join(EA, "protocols")).map(f => f.replace(/\.(ts|js)$/, "").toLowerCase()) : [];
console.log(files.length + " unlock adapters");
const list = await get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1");
const rows = []; let n = 0;
for (const c of list || []) {
  const S = String(c.symbol || "").toUpperCase(); if (existsSync(join(HIST, S + ".json"))) continue; n++;
  const id = String(c.id), name = String(c.name).toLowerCase().replace(/[^a-z0-9]/g, "");
  const ul = files.filter(f => f === id || f === name || f === S.toLowerCase() || f.replace(/[^a-z0-9]/g, "") === name);
  const cdx = await get("https://web.archive.org/cdx/search/cdx?url=coingecko.com/en/coins/" + id + "&output=json&fl=timestamp&filter=statuscode:200&collapse=timestamp:6");
  const per = {}; (cdx || []).slice(1).forEach(r => { const y = String(r[0]).slice(0, 4); per[y] = (per[y] || 0) + 1; });
  rows.push([c.market_cap_rank, S, id, ul.join("/") || "-", Object.keys(per).sort().map(y => y + ":" + per[y]).join(" ") || "-"]);
  await sleep(1500);
}
console.log("\nrank | coin | id | unlock adapter | archived CoinGecko pages per year (months with a copy)");
rows.forEach(r => console.log(r.join(" | ")));
console.log("\n" + n + " coins without history; with an unlock adapter: " + rows.filter(r => r[3] !== "-").length + "; with archived pages: " + rows.filter(r => r[4] !== "-").length);
/* one archived page, to see the supply in it */
const t = rows.find(r => r[1] === "SOL") || rows[0];
if (t) { const cdx = await get("https://web.archive.org/cdx/search/cdx?url=coingecko.com/en/coins/" + t[2] + "&output=json&fl=timestamp&filter=statuscode:200&from=2022&limit=1");
  const ts = cdx && cdx[1] && cdx[1][0]; if (ts) { const html = await get("https://web.archive.org/web/" + ts + "id_/https://www.coingecko.com/en/coins/" + t[2], false) || "";
    const m = html.match(/Circulating Supply[\s\S]{0,400}?([0-9][0-9,.]{4,})/i); console.log("test " + t[1] + " " + ts + ": circulating supply found = " + (m ? m[1] : "no") + " (page " + html.length + " chars)"); } }
