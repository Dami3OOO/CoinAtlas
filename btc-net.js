/* CoinAtlas Bitcoin Network data layer: reads the Bitcoin network from the public mempool.space API.
   Only data, no UI: Desktop (index.html) and later Mobile draw it their own way.
   window.CoinAtlasBtc:
     hashrate(period)         period: 1m 3m 6m 1y 2y 3y all  -> { points: [{ t, h }], difficulty: [{ t, d, height, change }], current: { h, d } }  (t in ms, h in H/s)
     pools(period)            period: 24h 3d 1w 1m 3m 6m 1y 2y 3y all -> { blocks, hashrate, pools: [{ name, slug, link, blocks, share, empty }] }
     lightning()              -> { t, capacity (sats), nodes, channels, tor, clearnet, unannounced, avgCapacity, medCapacity, avgFeeRate }
     lightningHistory(period) period: 1m 3m 6m 1y 2y 3y -> [{ t, capacity, nodes, channels }]
     tip()                    -> the newest block height
     txStatus(txid)           -> { found, confirmed, height, confirmations, time, fee, vsize, rate } (found false: mempool.space does not know it)
     live(onUpdate, opts)     the projected next blocks, live over a websocket. opts.block: 0 = next block, 1 = the one after ...
                              onUpdate({ status: "connecting"|"live"|"offline", block, txs: [{ id, fee, vsize, value, rate, flags }], added: { id: 1 }, blocks: [mempool block summaries] })
                              returns { stop(), track(block) }
   Every call is cached for a short while, so two views asking the same thing make one request. */
(function (root) {
  "use strict";
  var API = "https://mempool.space/api/", WS = "wss://mempool.space/api/v1/ws";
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
  function lnRow(x) { return x && { t: ms(x.added), capacity: num(x.total_capacity), nodes: x.node_count != null ? num(x.node_count) : ["tor_nodes", "clearnet_nodes", "unannounced_nodes", "clearnet_tor_nodes"].reduce(function (n, k) { return n + (+x[k] || 0); }, 0) || null, /* the history has no total: the four kinds added up */ channels: num(x.channel_count), tor: num(x.tor_nodes), clearnet: num(x.clearnet_nodes), unannounced: num(x.unannounced_nodes), avgCapacity: num(x.avg_capacity), medCapacity: num(x.med_capacity), avgFeeRate: num(x.avg_fee_rate) }; }
  function lightning() { return get("v1/lightning/statistics/latest", TTL.l).then(function (j) { return lnRow(j.latest || j); }); }
  function lightningHistory(period) {
    return get("v1/lightning/statistics/" + (period || "1y"), TTL.l).then(function (L) { return (L || []).map(lnRow).filter(function (x) { return x && x.t; }).sort(function (a, b) { return a.t - b.t; }); });
  }
  function tip() { return get("blocks/tip/height", TTL.s).then(function (h) { return +h; }); }
  function txStatus(txid) {
    txid = String(txid || "").trim();
    if (!/^[0-9a-fA-F]{64}$/.test(txid)) return Promise.reject(new Error("Not a Bitcoin transaction ID"));
    return Promise.all([get("tx/" + txid, TTL.s), tip().catch(function () { return null; })]).then(function (a) {
      var j = a[0], s = j.status || {}, vs = j.weight ? j.weight / 4 : j.vsize || j.size;
      return { found: true, confirmed: !!s.confirmed, height: s.block_height || null, confirmations: s.confirmed && a[1] ? Math.max(1, a[1] - s.block_height + 1) : 0, time: s.block_time ? s.block_time * 1000 : null, fee: j.fee, vsize: vs, rate: j.fee && vs ? j.fee / vs : null };
    }, function (e) { if (e && (e.status === 404 || e.status === 400)) return { found: false }; throw e; });
  }

  /* the live view: one websocket for every listener */
  var sock = null, subs = [], state = { status: "offline", block: 0, txs: {}, order: [], blocks: [], added: {} }, retry = 0, pinger = 0, reTimer = 0;
  var tx = function (a) { return Array.isArray(a) ? { id: a[0], fee: a[1], vsize: a[2], value: a[3], rate: a[4], flags: a[5] } : { id: a.txid, fee: a.fee, vsize: a.vsize, value: a.value, rate: a.rate != null ? a.rate : a.fee / a.vsize, flags: a.flags }; };
  function emit() { var L = state.order.map(function (id) { return state.txs[id]; }).filter(Boolean), out = { status: state.status, block: state.block, txs: L, added: state.added, blocks: state.blocks }; subs.forEach(function (s) { try { s(out); } catch (e) {} }); state.added = {}; }
  function send(o) { if (sock && sock.readyState === 1) sock.send(JSON.stringify(o)); }
  function onMsg(ev) {
    var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
    if (m["mempool-blocks"]) state.blocks = m["mempool-blocks"];
    var p = m["projected-block-transactions"];
    if (p && (p.index == null || p.index === state.block)) {
      if (p.blockTransactions) { state.txs = {}; state.order = []; p.blockTransactions.forEach(function (a) { var t = tx(a); state.txs[t.id] = t; state.order.push(t.id); }); }
      else if (p.delta) {
        var d = p.delta, gone = {};
        (d.removed || []).forEach(function (id) { delete state.txs[id]; gone[id] = 1; });
        (d.changed || []).forEach(function (c) { var id = Array.isArray(c) ? c[0] : c.txid, t = state.txs[id]; if (t) { t.rate = Array.isArray(c) ? c[1] : c.rate; t.flags = Array.isArray(c) ? c[2] : c.flags; } });
        state.order = state.order.filter(function (id) { return !gone[id]; });
        (d.added || []).forEach(function (a) { var t = tx(a); if (!state.txs[t.id]) state.order.push(t.id); state.txs[t.id] = t; state.added[t.id] = 1; });
      }
      emit();
    } else if (m["mempool-blocks"]) emit();
  }
  function open() {
    if (sock || !subs.length || typeof WebSocket === "undefined") return;
    state.status = "connecting"; emit();
    try { sock = new WebSocket(WS); } catch (e) { sock = null; state.status = "offline"; emit(); return; }
    sock.onopen = function () { retry = 0; state.status = "live"; send({ action: "want", data: ["mempool-blocks"] }); send({ "track-mempool-block": state.block }); clearInterval(pinger); pinger = setInterval(function () { send({ action: "ping" }); }, 30e3); emit(); };
    sock.onmessage = onMsg;
    sock.onclose = sock.onerror = function () { if (!sock) return; try { sock.close(); } catch (e) {} sock = null; clearInterval(pinger); state.status = "offline"; emit();
      if (subs.length) { clearTimeout(reTimer); reTimer = setTimeout(open, Math.min(60e3, 3e3 * Math.pow(2, retry++))); } }; /* back again on its own, a little later each time */
  }
  function live(cb, opts) {
    subs.push(cb); if (opts && opts.block != null) state.block = opts.block;
    if (!sock) open(); else setTimeout(function () { var L = state.order.map(function (id) { return state.txs[id]; }).filter(Boolean); cb({ status: state.status, block: state.block, txs: L, added: {}, blocks: state.blocks }); }, 0);
    return {
      stop: function () { subs = subs.filter(function (s) { return s !== cb; }); if (!subs.length) { clearTimeout(reTimer); clearInterval(pinger); var s = sock; sock = null; if (s) try { s.close(); } catch (e) {} state.txs = {}; state.order = []; state.status = "offline"; } },
      track: function (i) { state.block = +i || 0; state.txs = {}; state.order = []; emit(); send({ "track-mempool-block": state.block }); }
    };
  }

  root.CoinAtlasBtc = { source: "mempool.space", api: API, hashrate: hashrate, pools: pools, lightning: lightning, lightningHistory: lightningHistory, tip: tip, txStatus: txStatus, live: live };
})(typeof window !== "undefined" ? window : this);
