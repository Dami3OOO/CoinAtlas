// Once, started by hand (.github/workflows/backfill-mcap-archive.yml): gives every top 250 coin that data/mcap-history does not cover yet
// a daily market cap history = price of the day x circulating supply of the day, and checks it against CoinGecko's real last 365 days.
// Supply, best source first:
//   archive  - archived copies of the coin's CoinGecko page (Internet Archive), one per month, each shows the circulating supply of its day;
//              straight line between them. Each copy is checked (its own market cap / our price must agree), outliers dropped.
//              The copies of the last 365 days are compared with CoinGecko's real supply: median error over 10% -> not used.
//   estimate - no usable copies: the trend of the real last 365 days carried back at most 2 years, only if that trend is a clean line;
//              tested by fitting on the newer half of the year and predicting the older half.
//   none     - neither is good enough: the coin keeps only CoinGecko's real 365 days (no file).
// Price per day: data/candles/spot (Coinbase), else Binance, Gate or KuCoin daily candles; the last 365 days: CoinGecko's real market caps.
// Writes data/mcap-history/<SYM>.json {sym, src, quality, err, start, caps[]} and data/mcap-history/_report.json; commits every few coins,
// so a run that stops can simply be started again: coins already written by this job are skipped.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), HIST = join(ROOT, "data", "mcap-history"), SPOT = join(ROOT, "data", "candles", "spot");
const KEY = process.env.COINGECKO_KEY || "", CG = "https://api.coingecko.com/api/v3/";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), LIMIT = 330 * 60000; /* stop starting new coins before the job's time runs out */
const DAY = 864e5, day = t => Math.floor(t / DAY), iso = d => new Date(d * DAY).toISOString().slice(0, 10);

async function get(url, { json = true, tries = 4, headers = {} } = {}) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(60000), headers: { "user-agent": "CoinAtlas data backfill (GitHub Actions)", ...headers } });
      if (r.ok) return json ? await r.json() : await r.text();
      if (r.status === 404 || r.status === 400 || r.status === 451 || r.status === 403) return null;
      await sleep((r.status === 429 ? 40000 : 4000) * (i + 1)); }
    catch (e) { await sleep(4000 * (i + 1)); }
  }
  return null;
}
/* simple limiters: CoinGecko one call every 2.5 s (with key) / 7 s (without), the Internet Archive at most 5 at a time */
let cgNext = 0; async function cg(path) { const w = Math.max(0, cgNext - Date.now()); cgNext = Math.max(Date.now(), cgNext) + (KEY ? 2500 : 7000); await sleep(w);
  return get(CG + path, { tries: 6, headers: KEY ? { "x-cg-demo-api-key": KEY } : {} }); }
let wbActive = 0; async function wb(url, opt) { while (wbActive >= 5) await sleep(100); wbActive++; try { return await get(url, opt); } finally { wbActive--; } }

/* ---------- parsing an archived CoinGecko page ---------- */
const UNIT = { thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, billion: 1e9, b: 1e9, trillion: 1e12, t: 1e12 };
const num = s => +String(s).replace(/,/g, "");
function parseSupply(txt) {
  let m = txt.match(/circulating supply of ([0-9][0-9,]*(?:\.[0-9]+)?)\s*(thousand|million|billion|trillion|k|m|b|t)?\b/i);
  if (m) return num(m[1]) * (m[2] ? UNIT[m[2].toLowerCase()] : 1);
  m = txt.match(/"circulating_supply"\s*:\s*"?([0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+)?)/i); if (m) return +m[1];
  const i = txt.search(/Circulating Supply/i);
  if (i >= 0) { const seg = txt.slice(i, i + 1500).replace(/<[^>]+>/g, " "); m = seg.match(/([0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]+)?)/); if (m) return num(m[1]); }
  return null;
}
function parseMcap(txt) {
  let m = txt.match(/market cap(?:italization)? (?:of|is) \$\s?([0-9][0-9,]*(?:\.[0-9]+)?)\s*(thousand|million|billion|trillion|k|m|b|t)?\b/i);
  if (m) return num(m[1]) * (m[2] ? UNIT[m[2].toLowerCase()] : 1);
  m = txt.match(/"market_cap"\s*:\s*\{\s*"usd"\s*:\s*([0-9.e+]+)/i); if (m) return +m[1];
  const i = txt.search(/>\s*Market Cap\s*</i);
  if (i >= 0) { const seg = txt.slice(i, i + 800).replace(/<[^>]+>/g, " "); m = seg.match(/\$\s?([0-9]{1,3}(?:,[0-9]{3})+)/); if (m) return num(m[1]); }
  return null;
}

/* ---------- prices ---------- */
function spotPrices(S) { /* Coinbase daily closes from the repo; days before the first real trade (volume 0) are left out */
  const f = join(SPOT, S + "USD.json"); if (!existsSync(f)) return null;
  try { const j = JSON.parse(readFileSync(f, "utf8")); const P = new Map(); let live = false;
    for (const r of j.days || []) { if (!live && !(r[5] > 0)) continue; live = true; if (r[4] > 0) P.set(day(Date.parse(r[0] + "T00:00:00Z")), r[4]); }
    return P.size ? P : null; } catch { return null; }
}
async function binance(S) { const P = new Map(); let st = Date.UTC(2017, 0, 1);
  for (let k = 0; k < 12; k++) { const a = await get("https://data-api.binance.vision/api/v3/klines?symbol=" + S + "USDT&interval=1d&limit=1000&startTime=" + st, { tries: 2 });
    if (!Array.isArray(a) || !a.length) break; a.forEach(r => { const c = +r[4]; if (c > 0) P.set(day(r[0]), c); }); st = a[a.length - 1][0] + DAY; if (a.length < 1000) break; }
  return P.size ? P : null; }
async function gate(S) { const P = new Map(); const now = Math.floor(Date.now() / 1000);
  for (let to = now; to > Date.UTC(2016, 0, 1) / 1000;) { const from = to - 990 * 86400;
    const a = await get("https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=" + S + "_USDT&interval=1d&from=" + from + "&to=" + to, { tries: 2 });
    if (!Array.isArray(a) || !a.length) break; a.forEach(r => { const c = +r[2]; if (c > 0) P.set(day(+r[0] * 1000), c); }); to = from - 86400; }
  return P.size ? P : null; }
async function kucoin(S) { const P = new Map(); const now = Math.floor(Date.now() / 1000);
  for (let end = now; end > Date.UTC(2017, 0, 1) / 1000;) { const start = end - 1400 * 86400;
    const j = await get("https://api.kucoin.com/api/v1/market/candles?type=1day&symbol=" + S + "-USDT&startAt=" + start + "&endAt=" + end, { tries: 2 });
    const a = j && j.data; if (!Array.isArray(a) || !a.length) break; a.forEach(r => { const c = +r[2]; if (c > 0) P.set(day(+r[0] * 1000), c); }); end = start - 86400; }
  return P.size ? P : null; }
async function prices(S) { /* the source that reaches furthest back; the others fill its gaps */
  const all = [["Coinbase", spotPrices(S)]];
  for (const [n, f] of [["Binance", binance], ["Gate", gate], ["KuCoin", kucoin]]) { try { all.push([n, await f(S)]); } catch { } }
  const ok = all.filter(x => x[1]); if (!ok.length) return null;
  ok.sort((a, b) => Math.min(...a[1].keys()) - Math.min(...b[1].keys()));
  const P = new Map(ok[0][1]); for (const [, q] of ok.slice(1)) for (const [d, v] of q) if (!P.has(d)) P.set(d, v);
  return { P, src: ok[0][0] };
}

/* ---------- helpers ---------- */
const med = a => { const s = a.filter(isFinite).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
function lerp(A, d) { /* A: [[day, value]] sorted */ if (!A.length) return null; if (d <= A[0][0]) return A[0][1]; if (d >= A[A.length - 1][0]) return A[A.length - 1][1];
  let lo = 0, hi = A.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (A[m][0] <= d) lo = m; else hi = m; }
  const [d0, v0] = A[lo], [d1, v1] = A[hi]; return v0 + (v1 - v0) * (d - d0) / (d1 - d0); }
function fit(pts) { const n = pts.length; let sx = 0, sy = 0, sxx = 0, sxy = 0; for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const b = (n * sxy - sx * sy) / (n * sxx - sx * sx || 1), a = (sy - b * sx) / n; return { a, b, f: x => a + b * x }; }
function commit(msg) { try { execSync("git add data/mcap-history && (git diff --cached --quiet || (git commit -q -m \"" + msg + "\" && (git pull -q --rebase && git push -q || (sleep 5 && git pull -q --rebase && git push -q))))", { cwd: ROOT, stdio: "inherit", shell: "/bin/bash" }); } catch (e) { console.log("  commit failed, next time: " + e.message); } }

/* ---------- one coin ---------- */
async function coin(c) {
  const S = String(c.symbol).toUpperCase(), id = c.id, out = { sym: S, id, rank: c.market_cap_rank };
  const mc = await cg("coins/" + id + "/market_chart?vs_currency=usd&days=365");
  const RP = new Map(), RM = new Map(); for (const [t, v] of (mc && mc.prices) || []) if (v > 0) RP.set(day(t), v); for (const [t, v] of (mc && mc.market_caps) || []) if (v > 0) RM.set(day(t), v);
  const real = [...RM.keys()].filter(d => RP.has(d)).sort((a, b) => a - b).map(d => [d, RM.get(d) / RP.get(d)]);
  if (real.length < 30) return { ...out, quality: "none", note: "no real CoinGecko history" };
  const first = real[0][0];
  const pr = await prices(S); const P = pr ? pr.P : new Map(); for (const [d, v] of RP) P.set(d, v);
  const older = [...P.keys()].filter(d => d < first).length;
  /* archived pages: one per month */
  const cdx = await wb("https://web.archive.org/cdx/search/cdx?url=coingecko.com/en/coins/" + id + "&output=json&fl=timestamp&filter=statuscode:200&collapse=timestamp:6", { tries: 3 });
  const stamps = (cdx || []).slice(1).map(r => String(r[0]));
  const raw = (await Promise.all(stamps.map(async ts => {
    const html = await wb("https://web.archive.org/web/" + ts + "id_/https://www.coingecko.com/en/coins/" + id, { json: false, tries: 3 }); if (!html) return null;
    const txt = html.replace(/&nbsp;|&#160;/g, " "), s = parseSupply(txt), m = parseMcap(txt), d = day(Date.UTC(+ts.slice(0, 4), +ts.slice(4, 6) - 1, +ts.slice(6, 8)));
    if (!(s > 0)) return null; const p = P.get(d) || P.get(d - 1) || P.get(d + 1);
    if (m > 0 && p > 0) { const r = (m / p) / s; if (r < 0.5 || r > 2) return null; } /* the page's own market cap must fit its supply */
    return [d, s]; }))).filter(Boolean).sort((a, b) => a[0] - b[0]);
  const anc = raw.filter((a, i) => { const nb = raw.slice(Math.max(0, i - 2), i).concat(raw.slice(i + 1, i + 3)).map(x => x[1]); if (nb.length < 2) return true; const r = a[1] / med(nb); return r > 0.5 && r < 2; });
  /* check against the real year */
  const chk = anc.filter(a => a[0] >= first).map(a => { const r = lerp(real, a[0]); return Math.abs(a[1] / r - 1); });
  const archErr = med(chk), oldAnc = anc.filter(a => a[0] < first);
  out.pages = stamps.length; out.anchors = anc.length; out.checked = chk.length; out.priceDays = older; out.priceSrc = pr ? pr.src : "-";
  let supply = null, quality = "none", err = NaN, src = "";
  if (oldAnc.length && !(archErr > 0.10)) { /* archive: the old anchors, then the real year */
    const A = oldAnc.concat(real.filter((_, i) => i % 7 === 0)); const a0 = oldAnc[0][0];
    supply = d => d < a0 - 31 ? null : lerp(A, d); quality = "archive"; err = isFinite(archErr) ? archErr : NaN; src = "Internet Archive (CoinGecko pages)"; }
  else { /* estimate: a clean line through the real year, tested on the older half */
    const pts = real.map(([d, v]) => [d - first, v]), half = pts.filter(p => p[0] >= 182), test = pts.filter(p => p[0] < 182);
    const ft = fit(half), e = med(test.map(([x, y]) => Math.abs(ft.f(x) / y - 1)));
    const fa = fit(pts), resid = med(pts.map(([x, y]) => Math.abs(fa.f(x) / y - 1))), now = real[real.length - 1][1];
    if (e < 0.03 && resid < 0.02) { supply = d => { if (d < first - 730) return null; const v = fa.f(d - first); return v > 0.3 * now ? v : null; }; quality = "estimate"; err = e; src = "Estimate (supply trend of the last 365 days)"; }
    out.note = isFinite(archErr) ? "archive too far off (" + (archErr * 100).toFixed(1) + "%)" : anc.length ? "no archived copy older than a year" : "no archived copies";
  }
  out.quality = quality; out.err = isFinite(err) ? +err.toFixed(4) : null;
  if (!supply) return out;
  const days = [...P.keys()].filter(d => d < first && supply(d) > 0).sort((a, b) => a - b); if (!days.length) { out.quality = "none"; out.note = "no prices before the real year"; return out; }
  const start = days[0], end = real[real.length - 1][0], caps = [];
  for (let d = start; d <= end; d++) { let v = null; if (d >= first) { const m = RM.get(d); v = m > 0 ? m : null; } else { const p = P.get(d), s = supply(d); v = p > 0 && s > 0 ? p * s : null; } caps.push(v === null ? null : Math.round(v)); }
  writeFileSync(join(HIST, S + ".json"), JSON.stringify({ sym: S, src, quality, err: out.err, prices: out.priceSrc, start: iso(start), caps }));
  out.start = iso(start); return out;
}

/* ---------- run ---------- */
const repF = join(HIST, "_report.json"), report = existsSync(repF) ? JSON.parse(readFileSync(repF, "utf8")) : {};
const list = (await cg("coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1")) || [];
const todo = list.filter(c => { const S = String(c.symbol).toUpperCase(); if (!/^[A-Z0-9.]+$/.test(S) || report[S]) return false; /* done by an earlier start of this job */
  const f = join(HIST, S + ".json"); return !existsSync(f); });
console.log(list.length + " coins listed, " + todo.length + " to do");
let n = 0, q = [...todo];
async function worker() { while (q.length && Date.now() - T0 < LIMIT) { const c = q.shift(); let r;
  try { r = await coin(c); } catch (e) { r = { sym: String(c.symbol).toUpperCase(), quality: "none", note: "failed: " + e.message }; }
  report[r.sym] = r; n++;
  console.log([r.rank, r.sym, r.quality, r.err != null ? (r.err * 100).toFixed(1) + "%" : "-", "anchors " + (r.anchors ?? "-") + "/" + (r.pages ?? "-"), "checked " + (r.checked ?? "-"), "prices " + (r.priceSrc || "-") + " " + (r.priceDays ?? "-") + "d", r.start || "", r.note || ""].join(" | "));
  if (n % 10 === 0) { writeFileSync(repF, JSON.stringify(report, null, 1)); commit("Market cap history from archived pages (" + n + " coins)"); } } }
await Promise.all([worker(), worker(), worker()]);
writeFileSync(repF, JSON.stringify(report, null, 1));
const R = Object.values(report), cnt = k => R.filter(r => r.quality === k).length;
console.log("\narchive: " + cnt("archive") + ", estimate: " + cnt("estimate") + ", none (keeps the real 365 days): " + cnt("none") + (q.length ? "; " + q.length + " left for a next start" : ""));
console.log("median checked error, archive: " + (med(R.filter(r => r.quality === "archive").map(r => r.err)) * 100).toFixed(1) + "%, estimate: " + (med(R.filter(r => r.quality === "estimate").map(r => r.err)) * 100).toFixed(1) + "%");
