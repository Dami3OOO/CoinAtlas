// The hourly market caps of the New York day that just ended (collected by scripts/collect-mcap.mjs into .mcap-hours),
// for the coins of that day's snapshot (the Top 200), into data/mcap/YYYY-MM-DD.json: { date, times: [t...], coins: { SYM: [cap...] } }.
// A coin missing in an hour gets null there. Runs in record-snapshot.yml before the commit; a failure never stops the snapshot.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { snapshotDay } from "./snapshot-time.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), DATA = process.env.SNAPSHOT_DIR || join(ROOT, "data");
function main() {
  const day = process.env.MCAP_DAY || snapshotDay(), src = join(ROOT, ".mcap-hours", day + ".json");
  if (!existsSync(src)) throw new Error("no hourly market caps for " + day);
  const h = JSON.parse(readFileSync(src, "utf8")).hours.sort((a, b) => a.t - b.t), snap = join(DATA, "snapshots", day + ".json");
  const syms = existsSync(snap) ? JSON.parse(readFileSync(snap, "utf8")).coins.slice(0, 200).map(c => String(c[0]).toUpperCase())
    : Object.keys(h[h.length - 1].caps).slice(0, 200);
  const coins = {}; for (const S of syms) { const v = h.map(x => (x.caps[S] > 0 ? x.caps[S] : null)); if (v.some(x => x != null)) coins[S] = v; }
  const dir = join(DATA, "mcap"); mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, day + ".json"), JSON.stringify({ date: day, times: h.map(x => x.t) }).slice(0, -1) + ',"coins":{\n' + Object.keys(coins).map(k => JSON.stringify(k) + ":" + JSON.stringify(coins[k])).join(",\n") + "\n}}\n");
  console.log("Hourly market caps for " + day + ": " + h.length + " hours, " + Object.keys(coins).length + " coins");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { try { main(); } catch (e) { console.log("Market caps not recorded:", e.message); process.exit(1); } }
