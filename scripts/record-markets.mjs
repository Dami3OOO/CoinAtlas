// Records daily candles of futures for the Charts screen (CME Futures and Commodities) into data/markets/<KEY>.json: [date, open, high, low, close, volume].
// From Yahoo Finance's chart endpoint, the continuous front month contract (e.g. NQ=F). Ten years, rewritten every day. Run: node scripts/record-markets.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "markets"); mkdirSync(DIR, { recursive: true });
const LIST = [["NQ1", "NQ=F"], ["ES1", "ES=F"], ["YM1", "YM=F"], ["RTY1", "RTY=F"], ["BTC1", "BTC=F"], ["MBT1", "MBT=F"], ["ETH1", "ETH=F"], ["ZT1", "ZT=F"], ["ZF1", "ZF=F"], ["ZN1", "ZN=F"], ["ZB1", "ZB=F"], ["DX1", "DX=F"], ["6E1", "6E=F"], ["6J1", "6J=F"], ["6B1", "6B=F"], ["6S1", "6S=F"], ["6A1", "6A=F"], ["6C1", "6C=F"], ["GC1", "GC=F"], ["SI1", "SI=F"], ["HG1", "HG=F"], ["PL1", "PL=F"], ["PA1", "PA=F"], ["CL1", "CL=F"], ["BZ1", "BZ=F"], ["NG1", "NG=F"], ["RB1", "RB=F"], ["HO1", "HO=F"], ["ZC1", "ZC=F"], ["ZW1", "ZW=F"], ["KE1", "KE=F"], ["ZS1", "ZS=F"], ["ZM1", "ZM=F"], ["ZL1", "ZL=F"], ["ZO1", "ZO=F"], ["ZR1", "ZR=F"], ["KC1", "KC=F"], ["CC1", "CC=F"], ["SB1", "SB=F"], ["CT1", "CT=F"], ["OJ1", "OJ=F"], ["LBR1", "LBR=F"], ["LE1", "LE=F"], ["GF1", "GF=F"], ["HE1", "HE=F"]];
let ok = 0;
for (const [key, sym] of LIST) {
  try {
    const r = await fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?range=10y&interval=1d", { headers: { "User-Agent": "Mozilla/5.0 (CoinAtlas data job)" } });
    if (!r.ok) throw new Error("Yahoo answered " + r.status);
    const res = (await r.json())?.chart?.result?.[0], q = res?.indicators?.quote?.[0], off = res?.meta?.gmtoffset || 0;
    if (!res || !q || !res.timestamp) throw new Error("no data");
    const rd = v => v == null ? null : +(+v).toPrecision(8), days = [];
    res.timestamp.forEach((t, i) => { if ([q.open[i], q.high[i], q.low[i], q.close[i]].some(v => v == null)) return; const d = new Date((t + off) * 1000).toISOString().slice(0, 10); if (days.length && days[days.length - 1][0] === d) days.pop(); days.push([d, rd(q.open[i]), rd(q.high[i]), rd(q.low[i]), rd(q.close[i]), q.volume[i] || 0]); });
    if (days.length < 50) throw new Error("too few rows: " + days.length);
    writeFileSync(join(DIR, key + ".json"), '{"updated":"' + days[days.length - 1][0] + '","source":"Yahoo Finance, ' + sym + ', daily","days":[\n' + days.map(d => JSON.stringify(d)).join(",\n") + "\n]}\n");
    ok++; console.log(key, sym + ":", days.length, "days, last", days[days.length - 1][0]);
  } catch (e) { console.log(key, sym + ": skipped,", e.message); }
  await new Promise(r => setTimeout(r, 400)); /* gently, one after another */
}
console.log(ok + " of " + LIST.length + " recorded");
