// Records the Fed balance sheet (WALCL, total assets, weekly, in millions of US dollars) from FRED into data/fred-walcl.json.
// FRED publishes it once a week; the file keeps every week since the series began. Run: node scripts/record-fred.mjs
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "fred-walcl.json");
const res = await fetch("https://fred.stlouisfed.org/graph/fredgraph.csv?id=WALCL", { headers: { "User-Agent": "CoinAtlas data job" } });
if (!res.ok) throw new Error("FRED answered " + res.status);
const days = (await res.text()).trim().split(/\r?\n/).slice(1).map(l => l.split(",")).filter(r => /^\d{4}-\d{2}-\d{2}$/.test(r[0]) && isFinite(+r[1]) && r[1] !== "").map(r => [r[0], +r[1]]);
if (days.length < 500) throw new Error("too few rows: " + days.length);
writeFileSync(OUT, '{"updated":"' + days[days.length - 1][0] + '","source":"FRED, series WALCL, millions of US dollars, weekly","days":[\n' + days.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
console.log("WALCL:", days.length, "weeks, last", days[days.length - 1][0]);

// More economy charts for the Charts screen (Economy): one file per series in data/fred/, [date, value] per row.
// CPIYOY is not a FRED series: it is CPIAUCSL turned into the change against the same month a year before, in %.
import { mkdirSync } from "node:fs";
const DIR = join(dirname(OUT), "fred"); mkdirSync(DIR, { recursive: true });
for (const id of ["DTWEXBGS", "NASDAQ100", "SP500", "DGS10", "DFF", "CPIAUCSL", "UNRATE", "M2SL"]) {
  try {
    const r = await fetch("https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + id, { headers: { "User-Agent": "CoinAtlas data job" } });
    if (!r.ok) throw new Error("FRED answered " + r.status);
    const rows = (await r.text()).trim().split(/\r?\n/).slice(1).map(l => l.split(",")).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x[0]) && x[1] !== "" && x[1] !== "." && isFinite(+x[1])).map(x => [x[0], +x[1]]);
    if (rows.length < 50) throw new Error("too few rows: " + rows.length);
    const save = (name, list, what) => writeFileSync(join(DIR, name + ".json"), '{"updated":"' + list[list.length - 1][0] + '","source":"FRED, ' + what + '","days":[\n' + list.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
    if (id === "CPIAUCSL") {
      const yoy = rows.slice(12).map((x, i) => [x[0], Math.round((x[1] / rows[i][1] - 1) * 10000) / 100]);
      save("CPIYOY", yoy, "CPIAUCSL, change against the same month a year before, %");
    } else save(id, rows, "series " + id);
    console.log(id + ":", rows.length, "rows, last", rows[rows.length - 1][0]);
  } catch (e) { console.log(id + ": skipped,", e.message); } /* one series failing does not stop the others or WALCL */
}
