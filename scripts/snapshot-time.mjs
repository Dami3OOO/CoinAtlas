// When the daily snapshot is due. The official snapshot is taken right after midnight in New York and is the record of the
// New York day that just ended. GitHub's scheduler is started several times between 00:05 and 00:50 New York time (in summer
// and in winter), so a run that is late or fails is simply repeated; a backup run around noon fills a day that is still missing.
//   node scripts/snapshot-time.mjs            prints "run=true" or "run=false" for $GITHUB_OUTPUT
//   SNAPSHOT_MODE=midnight | backup | manual | fill  (manual: always runs; fill: never, only missing days are filled)
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export function nyParts(t = Date.now()) {
  const p = {}; new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false }).formatToParts(new Date(t)).forEach(x => { p[x.type] = x.value; });
  return { day: p.year + "-" + p.month + "-" + p.day, hour: +p.hour % 24 };
}
export function nyYesterday(t = Date.now()) { const d = new Date(nyParts(t).day + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); }
/* the day a snapshot taken now belongs to: the New York day that ended at the last midnight */
export function snapshotDay(t = Date.now()) { return process.env.SNAPSHOT_DATE || nyYesterday(t); }
export function due(mode, t = Date.now(), dataDir) {
  if (mode === "manual") return { run: true, why: "started by hand" };
  if (mode === "fill") return { run: false, why: "started by hand, only to fill missing days" };
  const day = snapshotDay(t), file = join(dataDir, "snapshots", day + ".json"), ny = nyParts(t);
  let have = null; if (existsSync(file)) { try { have = JSON.parse(readFileSync(file, "utf8")); } catch { have = {}; } }
  /* a live snapshot taken hours after midnight would carry the wrong day's prices: past 02:59 a missing day is filled from
     recorded history instead (scripts/backfill-snapshot.mjs, see missingDays) */
  if (mode === "backup") return have ? { run: false, why: day + " is already recorded" } : ny.hour <= 2 ? { run: true, why: day + " is missing, backup run" } : { run: false, why: day + " is missing, too late for a live snapshot (" + ny.hour + ":xx), left to the backfill" };
  if (ny.hour !== 0) return { run: false, why: "not midnight in New York (" + ny.hour + ":xx)" };
  if (have && have.ny) return { run: false, why: day + " was already taken at midnight" };
  return { run: true, why: "midnight in New York, recording " + day };
}
/* days without a snapshot, from the first snapshot on, that only the backfill can still fill: every day before the last one,
   and the last one (snapshotDay) once New York is past 02:59 and the live midnight and backup runs can no longer take it.
   Only the last 80 days: CoinGecko keeps hourly history for 90. */
export function missingDays(t = Date.now(), dataDir) {
  const dir = join(dataDir, "snapshots"); if (!existsSync(dir)) return [];
  const have = new Set(readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).map(f => f.slice(0, 10)));
  const first = [...have].sort()[0]; if (!first) return [];
  const last = nyYesterday(t), ny = nyParts(t), out = [];
  const from = new Date(t - 80 * 86400000).toISOString().slice(0, 10);
  for (let d = new Date((first > from ? first : from) + "T12:00:00Z"); ; d.setUTCDate(d.getUTCDate() + 1)) {
    const k = d.toISOString().slice(0, 10); if (k > last) break;
    if (!have.has(k) && (k < last || ny.hour >= 3)) out.push(k);
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = join(dirname(fileURLToPath(import.meta.url)), "..", "data"), d = due(process.env.SNAPSHOT_MODE || "manual", Date.now(), data), miss = missingDays(Date.now(), data);
  console.error(d.why); console.log("run=" + d.run);
  console.error(miss.length ? "missing, to backfill: " + miss.join(" ") : "no missing days"); console.log("fill=" + (miss.length > 0));
}
