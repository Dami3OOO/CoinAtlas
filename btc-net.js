/* CoinAtlas Bitcoin Network data layer: reads the Bitcoin network from the public mempool.space API.
   Only data, no UI: Desktop (index.html) and later Mobile draw it their own way.
   window.CoinAtlasBtc:
     hashrate(period)         period: 1m 3m 6m 1y 2y 3y all  -> { points: [{ t, h }], difficulty: [{ t, d, height, change }], current: { h, d } }  (t in ms, h in H/s)
     pools(period)            period: 24h 3d 1w 1m 3m 6m 1y 2y 3y all -> { blocks, hashrate, pools: [{ name, slug, link, blocks, share, empty }] }
     tip()                    -> the newest block height
     rewards(blocks)          -> { blocks, reward, fees, tx } over the last n blocks (sats; reward = subsidy + fees)
     hashprice(btcUsd)        -> { usdPhDay, usdThDay, btcPhDay, feeShare, hashrate }: what 1 PH/s (1 TH/s) earns a day now, from the last 144 blocks
     fleetTh(t)               the average miner of the whole network at time t (ms), in TH/s: an estimate, see FLEET below
     miners(h, t)             about how many machines mine: hashrate h (H/s) / the average miner at time t
     blockTxs(hash)           every transaction of a mined block: [{ id, value (sats, all outputs), fee, vsize }], the coinbase first
     txSizes(hashes)          the transactions of these blocks by amount moved -> { blocks, txs, buckets: [{ lo, hi, n, share, sats }] } (coinbase left out)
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
  /* The average machine in the whole network, not the newest one: the fleet is a mix of new and years-old miners.
     CoinAtlas estimate from the machine generations (S9 13.5 TH/s from 2016, S17 56, S19 95 to 140, S21 200 to 270, S23 up to 600) and how long they stay in use;
     nobody publishes a measured average. Between the points it grows evenly on a log scale. [year, TH/s] */
  var FLEET = [[2010, 0.0003], [2013, 0.01], [2014, 0.8], [2016, 8], [2018, 14], [2020, 35], [2022, 80], [2024, 110], [2025, 135], [2026, 160], [2027, 185], [2028, 210]];
  function fleetTh(t) { var y = new Date(t || Date.now()), x = y.getUTCFullYear() + (y - Date.UTC(y.getUTCFullYear(), 0, 1)) / 31557600000;
    if (x <= FLEET[0][0]) return FLEET[0][1]; for (var i = 1; i < FLEET.length; i++) if (x <= FLEET[i][0]) { var a = FLEET[i - 1], b = FLEET[i], f = (x - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + f * (Math.log(b[1]) - Math.log(a[1]))); }
    return FLEET[FLEET.length - 1][1]; }
  function miners(h, t) { return h / (fleetTh(t) * 1e12); }
  function blockTxs(hash) { /* a mined block never changes: kept for a day */
    return get("v1/block/" + hash + "/summary", 864e5).then(function (L) { return (L || []).map(function (t) { return { id: t.txid, value: +t.value || 0, fee: +t.fee || 0, vsize: +t.vsize || 0 }; }); });
  }
  var SIZES = [0, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, Infinity]; /* sats: < 0.001, 0.001-0.01, 0.01-0.1, 0.1-1, 1-10, 10-100, 100+ BTC */
  function txSizes(hashes) {
    return Promise.all(hashes.map(blockTxs)).then(function (all) { var B = SIZES.slice(0, -1).map(function (lo, i) { return { lo: lo, hi: SIZES[i + 1], n: 0, share: 0, sats: 0 }; }), n = 0;
      all.forEach(function (L) { L.slice(1).forEach(function (t) { for (var i = 0; i < B.length; i++) if (t.value < B[i].hi) { B[i].n++; B[i].sats += t.value; n++; break; } }); });
      B.forEach(function (b) { b.share = n ? b.n / n : 0; }); return { blocks: hashes.length, txs: n, buckets: B }; });
  }
  function txStatus(txid) {
    txid = String(txid || "").trim();
    if (!/^[0-9a-fA-F]{64}$/.test(txid)) return Promise.reject(new Error("Not a Bitcoin transaction ID"));
    return Promise.all([get("tx/" + txid, TTL.s), tip().catch(function () { return null; })]).then(function (a) {
      var j = a[0], s = j.status || {}, vs = j.weight ? j.weight / 4 : j.vsize || j.size;
      return { found: true, confirmed: !!s.confirmed, height: s.block_height || null, confirmations: s.confirmed && a[1] ? Math.max(1, a[1] - s.block_height + 1) : 0, time: s.block_time ? s.block_time * 1000 : null, fee: j.fee, vsize: vs, rate: j.fee && vs ? j.fee / vs : null };
    }, function (e) { if (e && (e.status === 404 || e.status === 400)) return { found: false }; throw e; });
  }

  root.CoinAtlasBtc = { source: "mempool.space", api: API, hashrate: hashrate, pools: pools, tip: tip, rewards: rewards, hashprice: hashprice, fleetTh: fleetTh, blockTxs: blockTxs, txSizes: txSizes, miners: miners, FLEET: FLEET, txStatus: txStatus };
})(typeof window !== "undefined" ? window : this);
