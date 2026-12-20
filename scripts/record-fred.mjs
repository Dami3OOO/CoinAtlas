// Records the Fed balance sheet (WALCL, total assets, weekly, in millions of US dollars) from FRED into data/fred-walcl.json.
// FRED publishes it once a week; the file keeps every week since the series began. Run: node scripts/record-fred.mjs
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/* FRED sometimes does not answer in time: try up to three times */
/* FRED sometimes does not answer in time, and answers 403 or 429 when asked too fast: wait and try again, up to four times; a short pause before every request */
const fetchFred = async (url, opt) => { for (let i = 0; ; i++) { await new Promise(r => setTimeout(r, i ? 8000 * i : 1200));
  try { const r = await fetch(url, { ...opt, signal: AbortSignal.timeout(30000) }); if ((r.status === 403 || r.status === 429) && i < 4) continue; return r; } catch (e) { if (i >= 4) throw e; } } };
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "fred-walcl.json");
const res = await fetchFred("https://fred.stlouisfed.org/graph/fredgraph.csv?id=WALCL", { headers: { "User-Agent": "CoinAtlas data job" } });
if (!res.ok) throw new Error("FRED answered " + res.status);
const days = (await res.text()).trim().split(/\r?\n/).slice(1).map(l => l.split(",")).filter(r => /^\d{4}-\d{2}-\d{2}$/.test(r[0]) && isFinite(+r[1]) && r[1] !== "").map(r => [r[0], +r[1]]);
if (days.length < 500) throw new Error("too few rows: " + days.length);
writeFileSync(OUT, '{"updated":"' + days[days.length - 1][0] + '","source":"FRED, series WALCL, millions of US dollars, weekly","days":[\n' + days.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
console.log("WALCL:", days.length, "weeks, last", days[days.length - 1][0]);

// More economy charts for the Charts screen (Economy): one file per series in data/fred/, [date, value] per row.
// Made by CoinAtlas from FRED series: CPIYOY and COREPCEYOY (change against the same month a year before, %), PAYROLLSCHG (jobs added in the month, thousands)
// and NETLIQ (WALCL minus WTREGEN minus RRPONTSYD, millions of US dollars, on the WALCL weeks).
import { mkdirSync } from "node:fs";
const DIR = join(dirname(OUT), "fred"); mkdirSync(DIR, { recursive: true });
/* Charts (Dami 12-19): Financial Data, the Forex pairs only on FRED, and Commodities without a live source (gasoline and heating oil daily, IMF prices monthly).
   No more stock indexes, VIX, High Yield Spread, oil and the pairs traded live: their providers hold a copyright, or the chart comes live from an exchange now. */
const IDS = ["DTWEXBGS", "DGS10", "DGS2", "DGS5", "DGS30", "DGS3MO", "T10Y2Y", "DFF", "DFEDTARU", "DFEDTARL", "DFEDTAR", "MORTGAGE30US", "T10YIE",
  "CPIAUCSL", "PCEPILFE", "CPILFESL", "PCEPI", "PPIFIS", "CES0500000003", "JTSJOL", "CCSA", "A191RL1Q225SBEA", "RSAFS", "INDPRO", "HOUST", "BOPGSTB", "UNRATE", "PAYEMS", "ICSA", "UMCSENT", "M2SL", "WTREGEN", "RRPONTSYD",
  "DEXCHUS", "DEXSZUS", "DEXCAUS", "DEXUSAL", "DEXUSNZ", "DEXMXUS", "DEXINUS", "DEXKOUS", "DEXSIUS", "DEXHKUS", "DEXTAUS", "DEXTHUS", "DEXMAUS", "DEXSDUS", "DEXNOUS", "DEXDNUS", "DEXSFUS",
  "DGASNYH", "DHOILNYH", "PALUMUSDM", "PWHEAMTUSDM", "PMAIZMTUSDM", "PSOYBUSDM", "PSMEAUSDM", "PSOILUSDM", "PRICENPQUSDM", "PCOFFOTMUSDM", "PCOCOUSDM", "PSUGAISAUSDM", "PCOTTINDUSDM", "PORANGUSDM", "PBEEFUSDM", "PPORKUSDM"];
/* Rule (Dami 12-19): a series whose FRED notes mention a copyright is never shown. With the free FRED API key (secret FRED_API_KEY) the notes are read for every series;
   without it, the series known to carry one are listed. The app reads data/fred/blocked.json and hides those charts. */
const KNOWN_COPYRIGHT = ["BAMLH0A0HYM2", "SP500", "DJIA", "NASDAQ100", "NASDAQCOM", "VIXCLS", "UMCSENT"], blocked = new Set(KNOWN_COPYRIGHT), KEY = process.env.FRED_API_KEY || "";
const copyrighted = async id => { if (!KEY) return blocked.has(id);
  try { const r = await fetchFred("https://api.stlouisfed.org/fred/series?series_id=" + id + "&api_key=" + KEY + "&file_type=json"); const j = await r.json(); const n = ((j.seriess || [])[0] || {}).notes || ""; return /copyright/i.test(n); }
  catch (e) { return blocked.has(id); } };
const got = { WALCL: days };
const save = (name, list, what) => writeFileSync(join(DIR, name + ".json"), '{"updated":"' + list[list.length - 1][0] + '","source":"FRED, ' + what + '","days":[\n' + list.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
const yoy = rows => rows.slice(12).map((x, i) => [x[0], Math.round((x[1] / rows[i][1] - 1) * 10000) / 100]);
for (const id of IDS) {
  try {
    if (await copyrighted(id)) { blocked.add(id); console.log(id + ": copyright in its notes, not recorded"); continue; }
    const r = await fetchFred("https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + id, { headers: { "User-Agent": "CoinAtlas data job" } });
    if (!r.ok) throw new Error("FRED answered " + r.status);
    const rows = (await r.text()).trim().split(/\r?\n/).slice(1).map(l => l.split(",")).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x[0]) && x[1] !== "" && x[1] !== "." && isFinite(+x[1])).map(x => [x[0], +x[1]]);
    if (rows.length < 50) throw new Error("too few rows: " + rows.length);
    got[id] = rows;
    if (id === "CPIAUCSL") save("CPIYOY", yoy(rows), "CPIAUCSL, change against the same month a year before, %");
    else if (id === "PCEPILFE") save("COREPCEYOY", yoy(rows), "PCEPILFE, change against the same month a year before, %");
    else if (id === "CPILFESL") save("CORECPIYOY", yoy(rows), "CPILFESL, change against the same month a year before, %");
    else if (id === "PCEPI") save("PCEYOY", yoy(rows), "PCEPI, change against the same month a year before, %");
    else if (id === "PPIFIS") save("PPIYOY", yoy(rows), "PPIFIS (final demand), change against the same month a year before, %");
    else if (id === "CES0500000003") save("WAGESYOY", yoy(rows), "CES0500000003, change against the same month a year before, %");
    else if (id === "RSAFS") save("RETAILYOY", yoy(rows), "RSAFS, change against the same month a year before, %");
    else if (id === "INDPRO") save("INDPROYOY", yoy(rows), "INDPRO, change against the same month a year before, %");
    else if (id === "PAYEMS") save("PAYROLLSCHG", rows.slice(1).map((x, i) => [x[0], Math.round((x[1] - rows[i][1]) * 10) / 10]), "PAYEMS, change against the month before, thousands");
    else save(id, rows, "series " + id);
    console.log(id + ":", rows.length, "rows, last", rows[rows.length - 1][0]);
  } catch (e) { console.log(id + ": skipped,", e.message); } /* one series failing does not stop the others or WALCL */
}
if (got.DFEDTARU && got.DFEDTARL) { /* the Fed's target range at the end of every month: [month, lower, upper]; one target before Dec 2008 */
  const lo = new Map(got.DFEDTARL), m = new Map();
  (got.DFEDTAR || []).forEach(r => m.set(r[0].slice(0, 7) + "-01", [r[0].slice(0, 7) + "-01", r[1], r[1]]));
  got.DFEDTARU.forEach(r => { const l = lo.get(r[0]); if (l != null) m.set(r[0].slice(0, 7) + "-01", [r[0].slice(0, 7) + "-01", l, r[1]]); });
  const fr = [...m.values()].sort((a, b) => a[0] < b[0] ? -1 : 1);
  if (fr.length) { save("FEDRANGE", fr, "DFEDTARL and DFEDTARU (DFEDTAR before Dec 2008), end of month, [month, lower, upper] in %"); console.log("FEDRANGE:", fr.length, "months"); }
}
if (got.WTREGEN && got.RRPONTSYD) { /* Net Liquidity on every Fed week that has all three */
  const tga = new Map(got.WTREGEN), rrp = got.RRPONTSYD; let k = 0;
  const net = got.WALCL.filter(w => w[0] >= "2015-01-01").map(w => { while (k + 1 < rrp.length && rrp[k + 1][0] <= w[0]) k++; const t = tga.get(w[0]); return t == null || !rrp[k] || rrp[k][0] > w[0] ? null : [w[0], Math.round(w[1] - t - rrp[k][1] * 1000)]; }).filter(Boolean);
  if (net.length) { save("NETLIQ", net, "WALCL - WTREGEN - RRPONTSYD, millions of US dollars"); console.log("NETLIQ:", net.length, "weeks"); }
}
writeFileSync(join(DIR, "blocked.json"), JSON.stringify({ updated: new Date().toISOString().slice(0, 10), why: "FRED series whose notes carry a copyright of the data provider: not shown in CoinAtlas", series: [...blocked].sort() }) + "\n");
console.log("blocked:", [...blocked].join(", "));
