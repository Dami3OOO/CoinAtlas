/* CoinAtlas Bitcoin Network data layer: reads the Bitcoin network from the public mempool.space API.
   Only data, no UI: Desktop (index.html) and later Mobile draw it their own way.
   window.CoinAtlasBtc:
     hashrate(period)         period: 1m 3m 6m 1y 2y 3y all  -> { points: [{ t, h }], difficulty: [{ t, d, height, change }], current: { h, d } }  (t in ms, h in H/s)
     pools(period)            period: 24h 3d 1w 1m 3m 6m 1y 2y 3y all -> { blocks, hashrate, pools: [{ name, slug, link, blocks, share, empty }] }
     tip()                    -> the newest block height
     rewards(blocks)          -> { blocks, reward, fees, tx } over the last n blocks (sats; reward = subsidy + fees)
     hashprice(btcUsd)        -> { usdPhDay, usdThDay, btcPhDay, feeShare, hashrate }: what 1 PH/s (1 TH/s) earns a day now, from the last 144 blocks
     ASICS                    a few current miners [{ name, th, jth, kind }] (maker specs, approximate; no prices: there is no free live source)
     txStatus(txid)           -> { found, confirmed, height, confirmations, time, fee, vsize, rate } (found false: mempool.space does not know it)
   Every call is cached for a short while, so two views asking the same thing make one request. */
(function (root) {
  "use strict";
  var API = "https://mempool.space/api/";
  var cache = {}, TTL = { s: 30e3, m: 60e3, l: 10 * 60e3 };

  function fetchJson(url, ms) {
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null, to = ctl ? setTimeout(function () { ctl.abort(); }, ms || 12000) : 0;
    return fetch(url, ctl ? { signal: ctl.signal } : undefined).then(function (r) { clearTimeout(to); if (!r.ok) { var e = new Error("HTTP " + r.status); e.status = r.status; throw e; } var ct = r.headers.get("content-type") || ""; return /json/.test(ct) ? r.json() : r.text(); }, function (e) { clearTimeout(to); throw e; });
  }
  function get(path, ttl) { /* one request per path and time window; a failed request is not kept */
    var c = cache[path], now = Date.now();
    if (c && (c.p && !c.done || now - c.at < ttl)) return c.p;
    var e = { at: now, done: false }; cache[path] = e;
    e.p = fetchJson(API + path).then(function (v) { e.done = true; e.at = Date.now(); return v; }, function (err) { if (cache[path] === e) delete cache[path]; throw err; });
    return e.p;
  }
  var ms = function (t) { if (t == null) return null; if (typeof t === "string" && !/^\d+$/.test(t)) return Date.parse(t); t = +t; return t < 1e12 ? t * 1000 : t; };
  var num = function (v) { v = +v; return isFinite(v) ? v : null; };

  function hashrate(period) {
    return get("v1/mining/hashrate/" + (period || "1y"), TTL.l).then(function (j) {
      return {
        points: (j.hashrates || []).map(function (p) { return { t: ms(p.timestamp), h: num(p.avgHashrate) }; }).filter(function (p) { return p.t && p.h; }),
        difficulty: (j.difficulty || []).map(function (d) { return { t: ms(d.time || d.timestamp), d: num(d.difficulty), height: d.height, change: d.adjustment != null ? (d.adjustment - 1) * 100 : null }; }).filter(function (d) { return d.t && d.d; }),
        current: { h: num(j.currentHashrate), d: num(j.currentDifficulty) }
      };
    });
  }
  function pools(period) {
    return get("v1/mining/pools/" + (period || "1w"), TTL.l).then(function (j) {
      var L = j.pools || [], total = num(j.blockCount) || L.reduce(function (s, p) { return s + (+p.blockCount || 0); }, 0);
      return { blocks: total, hashrate: num(j.lastEstimatedHashrate), pools: L.map(function (p) { return { name: p.name, slug: p.slug, link: p.link, blocks: +p.blockCount || 0, share: total ? (+p.blockCount || 0) / total : 0, empty: +p.emptyBlocks || 0 }; }).sort(function (a, b) { return b.blocks - a.blocks; }) };
    });
  }
  function tip() { return get("blocks/tip/height", TTL.s).then(function (h) { return +h; }); }
  function rewards(n) {
    n = n || 144; return get("v1/mining/reward-stats/" + n, TTL.l).then(function (j) { var b = (+j.endBlock - +j.startBlock + 1) || n; return { blocks: b, reward: +j.totalReward, fees: +j.totalFee, tx: +j.totalTx }; });
  }
  function hashprice(btcUsd) {
    return Promise.all([rewards(144), hashrate("1m")]).then(function (a) { var r = a[0], h = a[1].current.h || (a[1].points[a[1].points.length - 1] || {}).h;
      if (!r.reward || !h) throw new Error("no data"); var btcPh = r.reward / r.blocks * 144 / 1e8 / (h / 1e15);
      return { btcPhDay: btcPh, usdPhDay: btcUsd ? btcPh * btcUsd : null, usdThDay: btcUsd ? btcPh * btcUsd / 1000 : null, feeShare: r.fees / r.reward, hashrate: h }; });
  }
  var ASICS = [ /* maker specs, rounded; checked Dec 2026 */
    { name: "Antminer S23 XP Hyd", th: 600, jth: 8.9, kind: "Hydro" }, { name: "Antminer S21 XP Hyd", th: 473, jth: 12, kind: "Hydro" }, { name: "Antminer S21 XP", th: 270, jth: 13.5, kind: "Air" },
    { name: "Whatsminer M60S++", th: 230, jth: 17, kind: "Air" }, { name: "Antminer S21", th: 200, jth: 17.5, kind: "Air" }, { name: "Whatsminer M50S++", th: 164, jth: 22, kind: "Air" },
    { name: "Antminer S19 Pro", th: 110, jth: 29.5, kind: "Air, older" }, { name: "Bitaxe Gamma", th: 1.2, jth: 15, kind: "Home, open source" }];
  function txStatus(txid) {
    txid = String(txid || "").trim();
    if (!/^[0-9a-fA-F]{64}$/.test(txid)) return Promise.reject(new Error("Not a Bitcoin transaction ID"));
    return Promise.all([get("tx/" + txid, TTL.s), tip().catch(function () { return null; })]).then(function (a) {
      var j = a[0], s = j.status || {}, vs = j.weight ? j.weight / 4 : j.vsize || j.size;
      return { found: true, confirmed: !!s.confirmed, height: s.block_height || null, confirmations: s.confirmed && a[1] ? Math.max(1, a[1] - s.block_height + 1) : 0, time: s.block_time ? s.block_time * 1000 : null, fee: j.fee, vsize: vs, rate: j.fee && vs ? j.fee / vs : null };
    }, function (e) { if (e && (e.status === 404 || e.status === 400)) return { found: false }; throw e; });
  }

  root.CoinAtlasBtc = { source: "mempool.space", api: API, hashrate: hashrate, pools: pools, tip: tip, rewards: rewards, hashprice: hashprice, ASICS: ASICS, txStatus: txStatus };
})(typeof window !== "undefined" ? window : this);
