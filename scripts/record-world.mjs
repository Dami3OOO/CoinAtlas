// World commodity prices of the IMF (Primary Commodity Prices, monthly) for Commodities in the Charts screen, into data/fred/<FRED id>.json: [month, price].
// FRED does not answer GitHub's runners, so the same series come from DBnomics, which mirrors the IMF's data. Run: node scripts/record-world.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "fred"); mkdirSync(DIR, { recursive: true });
const IDS = ["PALUM", "PNICK", "PZINC", "PTIN", "PLEAD", "PCOBA", "PIORECR", "PURAN", "PCOALAU", "PNGASEU", "PNGASJP", "PRUBB", "PPOIL", "POLVOIL", "PSUNO", "PTEA", "PCOFFROB", "PBANSOP", "PORANG", "PBARL", "PBEEF", "PPOULT", "PLAMB", "PSALM", "PSHRI", "PWOOLF"];
let ok = 0;
for (const c of IDS) {
  try {
    const r = await fetch("https://api.db.nomics.org/v22/series/IMF/PCPS/M.W00." + c + ".USD?observations=1&format=json", { headers: { "User-Agent": "CoinAtlas data job" }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error("DBnomics answered " + r.status);
    const s = (await r.json())?.series?.docs?.[0];
    if (!s || !s.period) throw new Error("no data");
    const rows = s.period.map((p, i) => [p + "-01", s.value[i]]).filter(x => /^\d{4}-\d{2}-01$/.test(x[0]) && typeof x[1] === "number" && isFinite(x[1]));
    if (rows.length < 50) throw new Error("too few rows: " + rows.length);
    const id = c + "USDM";
    writeFileSync(join(DIR, id + ".json"), '{"updated":"' + rows[rows.length - 1][0] + '","source":"IMF Primary Commodity Prices (' + c + ', ' + (s.series_name || "US dollars") + '), monthly, via DBnomics","days":[\n' + rows.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
    ok++; console.log(id + ":", rows.length, "months, last", rows[rows.length - 1][0], "|", s.series_name || "");
  } catch (e) { console.log(c + ": skipped,", e.message); }
  await new Promise(r => setTimeout(r, 300));
}
console.log(ok + " of " + IDS.length + " recorded");
