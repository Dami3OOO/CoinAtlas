
  /* ===== CoinAtlas Mobile: the same UI and the same code, only placed for a phone ===== */
  (function mobile() {
    var H = document.documentElement; if (!H.classList.contains("mob")) return;
    var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var col = document.getElementById("pinned-col"), hdr = document.querySelector("header"), mainEl = document.querySelector("main");
    var SV = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
    var IC = { book: SV('<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13"/>', 1.8), back: SV('<path d="M15 5l-7 7 7 7"/>'), x: SV('<path d="M18 6L6 18M6 6l12 12"/>'), up: SV('<path d="M6 15l6-6 6 6"/>', 2.4),
      journal: SV('<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v18"/><path d="M12 3v6l1.75-1.4L15.5 9V3"/>', 1.8),
      gear: SV('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 1.6) };

    document.body.appendChild(col); /* out of the list, so the list can slide without taking the Landing Area along */
    /* the header: the logo in the middle, the search under it */
    var srch = qEl && qEl.closest(".search"), sbx = null; if (srch) { sbx = document.createElement("div"); sbx.className = "mb-search"; hdr.after(sbx); sbx.appendChild(srch); }
    function stick() { if (sbx) sbx.style.top = hdr.offsetHeight + "px"; } stick(); window.addEventListener("resize", stick); setTimeout(stick, 500);

    /* the Landing Area: a top bar, then the coin, then the real Locked Hoverchart */
    col.insertAdjacentHTML("afterbegin", '<div id="mb-top"><button class="gear mb-ib" type="button" id="mb-back" aria-label="Back">' + IC.back + '</button><div class="mb-ttl">' + IC.book + '<span id="mb-ttl">CoinAtlas Assets</span></div><span></span></div>' +
      '<div id="mb-coin"><div id="mb-stage"></div><div id="mb-name"></div><div id="mb-price"></div><div id="mb-sub"></div></div>');
    document.body.insertAdjacentHTML("beforeend", '<div class="mb-toast pinned-card" id="mb-toast"></div><div id="mb-tabs"></div>' +
      '<div class="mb-sheet" id="mb-rm"><div class="mb-shtop"><button class="gear mb-ib" type="button" data-mbclose aria-label="Close">' + IC.x + '</button><div class="mb-ttl">' + IC.journal + 'Mobile Roadmap</div><span></span></div><div id="mb-rm-in"></div></div>' +
      '<div class="mb-sheet" id="mb-set"><div class="mb-shtop"><button class="gear mb-ib" type="button" data-mbclose aria-label="Close">' + IC.x + '</button><div class="mb-ttl">' + IC.gear + 'Mobile Settings</div><span></span></div><div id="mb-set-in"></div></div>' +
      '<div id="mb-bar"><button class="gear mb-ib" type="button" id="mb-rmb" aria-label="Mobile Roadmap">' + IC.journal + '</button><div id="mb-dots"></div><button class="gear mb-ib" type="button" id="mb-setb" aria-label="Mobile Settings">' + IC.gear + '</button></div>');

    /* ---- gyroscope: the phone's tilt, eased; iOS asks once ---- */
    var tilt = { x: 0, y: 0, tx: 0, ty: 0, on: false, b: null };
    function ori(e) { if (e.beta == null) return; if (!tilt.b) tilt.b = [e.beta, e.gamma]; tilt.on = true; tilt.ty = Math.max(-1, Math.min(1, (e.gamma - tilt.b[1]) / 30)); tilt.tx = Math.max(-1, Math.min(1, (e.beta - tilt.b[0]) / 30)); }
    var DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === "function") { if ("ontouchstart" in window) { var gb = document.createElement("button"); gb.className = "gear mb-gyro"; gb.textContent = "Tilt the coins with your phone"; document.body.appendChild(gb);
      gb.onclick = function () { DOE.requestPermission().then(function (s) { if (s === "granted") window.addEventListener("deviceorientation", ori); }).catch(function () {}); gb.remove(); }; } }
    else if (DOE) window.addEventListener("deviceorientation", ori);
    document.addEventListener("pointermove", function (e) { if (tilt.on || e.pointerType !== "mouse") return; tilt.ty = (e.clientX / innerWidth - 0.5) * 1.4; tilt.tx = (e.clientY / innerHeight - 0.5) * 1.4; });

    /* ---- Mobile Settings ---- */
    var SET_KEY = "coinatlas-mobile-set", SET = {}; try { SET = JSON.parse(localStorage.getItem(SET_KEY)) || {}; } catch (e) {} if (SET.names == null) SET.names = true;
    function setApply() { H.classList.toggle("mb-noname", !SET.names); if (idx >= 0) { setWords(false); cardFix(); } }
    function setRender() { $("#mb-set-in").innerHTML = '<div class="pinned-card chart-container"><div class="pf-title">Detailed Coin View</div>' +
      '<div class="grp"><span class="lbl">Asset Name under the Coin</span><button class="toggle" type="button" data-mbset="names" role="switch" aria-checked="' + !!SET.names + '" aria-label="Asset Name under the Coin"><span></span></button></div>' +
      '<div class="pf-explain">On: the name in large letters right under the coin, as in the Mobile Format export. Off: the name in small letters under the price.</div></div>'; }
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-mbset]"); if (!b) return; var k = b.dataset.mbset; SET[k] = !SET[k]; try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch (er) {} b.setAttribute("aria-checked", String(SET[k])); setApply(); });

    /* ---- the Mobile Roadmap, in the desktop Roadmap's own window ---- */
    function rmRender() {
      var tabs = $$("header .header-actions button.gear[id$='-btn']").filter(function (b) { return !/^(set|filters)-btn$/.test(b.id); }).map(function (b) { return b.textContent.trim(); });
      var L = [{ t: "Implementation of every feature", st: "wip", d: "Everything the desktop version can do, on the phone: the same UI and the same code, only placed for a phone." },
        { t: "Asset List and Search", st: "done", d: "The list of the Top 200 with the search on top. Swipe from left to right for the tabs." },
        { t: "Detailed Coin View", st: "done", d: "The coin, its name and price, then the Locked Hoverchart. Swipe for the next coin; hold a finger on the chart for the line and the price." },
        { t: "Mobile Settings", st: "wip", d: "The settings for the phone, in the bar at the bottom. First: the Asset Name under the coin." }]
        .concat(tabs.map(function (n) { return { t: n, st: n === "Sentiment Squares" ? "wip" : "", d: n === "Sentiment Squares" ? "The board is in the tabs already: tap it to open the tab." : "The " + n + " tab for the phone." }; }))
        .concat([{ t: "Settings", st: "", d: "The Settings of the desktop version for the phone." }, { t: "Filters", st: "", d: "The Filters of the list for the phone." }, { t: "Mobile or desktop, found on its own", st: "", d: "One page that sees whether it is on a phone or a computer and shows the right version." }]);
      var rank = function (f) { return f.st === "done" ? 0 : f.st === "wip" ? 1 : 2; };
      $("#mb-rm-in").innerHTML = '<div class="pinned-card chart-container roadmap-card"><div class="roadmap-header"><div class="roadmap-title">Mobile Roadmap</div></div><div class="roadmap-timeline">' +
        L.map(function (f, i) { return [f, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (x) { var f = x[0]; return '<div class="roadmap-item' + (f.st ? " " + f.st : "") + '"><div class="roadmap-item-title">' + esc(f.t) + '</div><div class="roadmap-item-desc">' + esc(f.d) + '</div></div>'; }).join("") + '</div></div>'; }
    function sheet(id) { $$(".mb-sheet").forEach(function (s) { s.classList.toggle("on", s.id === id && !s.classList.contains("on")); }); }
    $("#mb-rmb").onclick = function () { rmRender(); sheet("mb-rm"); }; $("#mb-setb").onclick = function () { setRender(); sheet("mb-set"); };
    document.addEventListener("click", function (e) { if (e.target.closest("[data-mbclose]")) sheet(null); });

    /* ---- numbers that turn like a combination lock ---- */
    function roll(el, from, to, dur) {
      from = String(from || ""); to = String(to); if (from === to) { el.textContent = to; return; }
      var F = from.length > to.length ? from.slice(from.length - to.length) : from; while (F.length < to.length) F = " " + F;
      var h = '<span class="mb-roll">', strips = [];
      for (var k = 0; k < to.length; k++) { var ch = to[k];
        if (/\d/.test(ch)) { var f0 = /\d/.test(F[k]) ? +F[k] : 0, s = ""; for (var n = 0; n < 30; n++) s += "<b>" + (n % 10) + "</b>"; h += '<i class="d"><span style="transform:translateY(-' + f0 * 1.2 + 'em);--rt:' + ((dur || 0.9) + (to.length - k) * 0.04).toFixed(2) + 's">' + s + '</span></i>'; strips.push(20 + +ch); }
        else h += "<i>" + (ch === " " ? "&nbsp;" : esc(ch)) + "</i>"; }
      el.innerHTML = h + "</span>";
      var sp = $$(".d > span", el); el.offsetWidth; sp.forEach(function (x, j) { x.style.transform = "translateY(-" + strips[j] * 1.2 + "em)"; });
      clearTimeout(el._rt); el._rt = setTimeout(function () { if (el.isConnected && $(".mb-roll", el)) el.textContent = to; }, ((dur || 0.9) + to.length * 0.04) * 1000 + 150);
    }
    function numTexts(root) { var st = root.querySelector(".chart-stats"), out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /\d/.test(n.nodeValue) && n.nodeValue.length < 40 && !n.parentNode.closest("svg, .chart-axis, .price-tooltip, .mb-roll, .fg-tf-menu, .mid") && !(st && !st.contains(n) && st.compareDocumentPosition(n) & 4) ? 1 : 3; } }), n; while ((n = w.nextNode())) out.push(n); return out; }

    /* ---- the card: placed for the phone after every render, and as tall as the screen allows ---- */
    var cont = document.getElementById("pinned-container"), drawNext = false, rollNext = null;
    function cardFix() {
      var card = $(".pinned-card", cont); if (!card || !H.classList.contains("mb-coin")) return;
      var act = $(".chart-h-actions", card), tf = card.querySelector(":scope > .tf-row"); if (act && tf) act.appendChild(tf); /* the timeframe under the change, on the right */
      if (!$(".mb-detb", card)) card.insertAdjacentHTML("beforeend", '<button class="gear mb-detb" type="button">Details ' + IC.up + '</button>');
      var hit = $(".chart-hit-area", card); if (hit && !H.classList.contains("mb-det")) { hit.style.height = ""; var room = col.getBoundingClientRect().bottom - card.getBoundingClientRect().bottom - 10; hit.style.height = Math.max(110, Math.min(300, hit.offsetHeight + room)) + "px"; }
      if (drawNext) { drawNext = false; var sv = hit && $("svg", hit), pl = sv && $("polyline, path", sv), n = pl ? ((pl.getAttribute("points") || pl.getAttribute("d") || "").match(/[\d.]+[ ,][\d.]+/g) || []).length : 100;
        card.style.setProperty("--dd", (1.5 + 0.7 * Math.min(1, n / 800)).toFixed(2) + "s"); card.classList.add("mb-draw"); } /* a longer graph: a little longer, so the fast middle runs faster */
      if (rollNext) { var old = rollNext; rollNext = null; numTexts(card).forEach(function (t, k) { var sp = document.createElement("span"); t.parentNode.replaceChild(sp, t); roll(sp, old[k] || "", t.nodeValue, 0.8); }); }
      setWords(false);
    }
    var rp0 = renderPinned, up0 = updatePinnedChart; renderPinned = function () { rp0.apply(this, arguments); cardFix(); }; updatePinnedChart = function () { up0.apply(this, arguments); cardFix(); }; /* after every render of the real card */
    new MutationObserver(function () { cardFix(); }).observe(cont, { childList: true });
    window.addEventListener("resize", cardFix);

    /* ---- one coin: only the coin moves; the chart is drawn in again and the numbers turn ---- */
    var idx = -1, tex = {}, cvs = {}, POSE = TX_POSE, D = Math.min(2, window.devicePixelRatio || 1), stage = $("#mb-stage"), SP = 260;
    function texOf(c) { var S = c.symbol; if (!tex[S]) { tex[S] = { t: null }; txCoinLoad(c).then(function (t) { tex[S].t = t; }); } return tex[S]; }
    function canvasFor(i) { if (cvs[i]) return cvs[i]; var cv = document.createElement("canvas"); cv.width = cv.height = Math.round(202 * D); stage.appendChild(cv); return cvs[i] = { cv: cv, spin: Math.random() * 6, boost: 0 }; }
    function place(dx, anim) { var keep = {}; [idx - 1, idx, idx + 1].forEach(function (i) { if (i < 0 || i >= displayCoins.length) return; keep[i] = 1; var o = canvasFor(i); o.cv.style.transition = anim ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none"; o.cv.style.transform = "translateX(" + ((i - idx) * SP + dx) + "px)"; });
      Object.keys(cvs).forEach(function (k) { if (!keep[k]) { cvs[k].cv.remove(); delete cvs[k]; } }); }
    function tfLabel() { var b = $("#pinned-container .fg-yr-btn"); return b ? b.textContent.replace(/[▾\s]+$/, "").trim() : "Today"; } /* the timeframe the user picked, nothing else */
    function setWords(anim, old) { var c = displayCoins[idx]; if (!c) return; var S = String(c.symbol).toUpperCase(), p = price(c.current_price);
      $("#mb-name").textContent = c.name; var tg = document.createElement("i"); tg.innerHTML = catLabel(c) || ""; tg = tg.textContent.trim(); /* the asset's tag, moved here out of the Locked Hoverchart */
      $("#mb-sub").textContent = (SET.names ? "" : c.name + "  ·  ") + S + (tg ? "  ·  " + tg : "");
      if (anim && old) roll($("#mb-price"), old, p); else if (!$(".mb-roll", $("#mb-price"))) $("#mb-price").textContent = p; }
    function setCoin(i, animate) {
      var c = displayCoins[i]; if (!c) return; var oldP = idx >= 0 && displayCoins[idx] ? price(displayCoins[idx].current_price) : null, card = $(".pinned-card", cont);
      if (animate && card) { rollNext = numTexts(card).map(function (n) { return n.nodeValue; }); drawNext = true; }
      var tf = idx >= 0 && displayCoins[idx] && cardTf[displayCoins[idx].symbol] || "1D"; /* the next coin keeps the timeframe */
      idx = i; pinnedCoins.length = 0; pinnedCoins.push(c); cardTf[c.symbol] = tf; renderPinned(); /* the real Locked Hoverchart */
      setWords(animate, oldP); place(0, animate); [i - 1, i, i + 1].forEach(function (k) { if (displayCoins[k]) texOf(displayCoins[k]); });
    }
    function openCoin(i) { H.classList.remove("mb-tab", "mb-det"); H.classList.add("mb-land", "mb-coin"); $("#mb-ttl").textContent = "CoinAtlas Assets"; idx = -1; setCoin(i, false); col.scrollTop = 0; }
    function closeLand() { H.classList.remove("mb-land", "mb-det"); setTimeout(function () { if (!H.classList.contains("mb-land")) { H.classList.remove("mb-coin", "mb-tab"); if (pinnedCoins.length) { pinnedCoins.length = 0; renderPinned(); } tabClose(); } }, 450); }
    $("#mb-back").onclick = closeLand;
    rowsEl.addEventListener("click", function (e) { var tr = e.target.closest("tr"); if (!tr || e.target.closest(".badge-stake")) return; e.stopImmediatePropagation(); openCoin(+tr.dataset.i); }, true);
    document.addEventListener("click", function (e) { if (!e.target.closest(".mb-detb")) return; var on = H.classList.toggle("mb-det"); var hit = $("#pinned-container .chart-hit-area");
      if (on) { var s = $("#pinned-container .chart-stats + *"); if (s) setTimeout(function () { col.scrollTo({ top: s.getBoundingClientRect().top + col.scrollTop - col.getBoundingClientRect().top - 90, behavior: "smooth" }); }, 30); } else { col.scrollTo({ top: 0 }); cardFix(); } });

    /* one finger on the coin screen: moved at once = swipe to the next coin; held still for a second on the chart = the line and the price, as the mouse on the desktop */
    var g = null, HOLD = 1000, STILL = 3;
    function hitAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest && el.closest("#pinned-container .chart-hit-area"); }
    function scrub(x, y) { var h = $("#pinned-container .chart-hit-area"); if (!h) return; var r = h.getBoundingClientRect(), cx = Math.max(r.left + 1, Math.min(r.right - 1, x)), cy = Math.max(r.top + 1, Math.min(r.bottom - 1, y)), t = document.elementFromPoint(cx, cy) || h;
      t.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: cx, clientY: cy })); }
    function unscrub() { document.body.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 1, clientY: 1 })); }
    col.addEventListener("pointerdown", function (e) { if (!H.classList.contains("mb-coin") || e.target.closest("button, a, .fg-tf-menu")) return;
      var onChart = !!hitAt(e.clientX, e.clientY), onCoin = !!e.target.closest("#mb-stage");
      g = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, mode: null, id: e.pointerId };
      if (onChart || onCoin) g.tm = setTimeout(function () { if (!g || g.mode) return; if (onChart) { g.mode = "scrub"; scrub(g.x, g.y); if (navigator.vibrate) navigator.vibrate(10); } else { g.mode = "toss"; toss(); } }, onChart ? HOLD : 550); });
    col.addEventListener("pointermove", function (e) { if (!g) return; var dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (g.mode === "scrub") { e.preventDefault(); scrub(e.clientX, e.clientY); return; }
      if (g.mode && g.mode !== "swipe") return;
      if (!g.mode && Math.hypot(dx, dy) > STILL) { clearTimeout(g.tm); if (Math.hypot(dx, dy) > 8) { g.mode = Math.abs(dx) > Math.abs(dy) ? "swipe" : "scroll"; } }
      if (g.mode !== "swipe") return; if ((idx === 0 && dx > 0) || (idx === displayCoins.length - 1 && dx < 0)) dx *= 0.3; g.dx = dx; place(dx); });
    function gEnd() { if (!g) return; var s = g; g = null; clearTimeout(s.tm); if (s.mode === "scrub") { unscrub(); return; } if (s.mode !== "swipe") return;
      var v = s.dx / Math.max(1, performance.now() - s.t), n = idx;
      if ((s.dx > SP * 0.3 || v > 0.5) && idx > 0) n--; else if ((s.dx < -SP * 0.3 || v < -0.5) && idx < displayCoins.length - 1) n++;
      if (n !== idx) { setCoin(n, true); if (navigator.vibrate) navigator.vibrate(8); } else place(0, true); }
    col.addEventListener("pointerup", gEnd); col.addEventListener("pointercancel", gEnd); col.addEventListener("contextmenu", function (e) { if (H.classList.contains("mb-coin")) e.preventDefault(); });
    /* every frame: the coins sway, follow the tilt, and spin hard after a long press */
    var last = performance.now();
    (function frame(now) { var dt = Math.min(0.05, (now - last) / 1000); last = now; tilt.x += (tilt.tx - tilt.x) * 0.08; tilt.y += (tilt.ty - tilt.y) * 0.08;
      if (H.classList.contains("mb-coin")) Object.keys(cvs).forEach(function (k) { var o = cvs[k], c = displayCoins[k]; if (!c) return; o.boost *= Math.pow(0.25, dt); o.spin += dt * (2 * Math.PI / 3.2 + o.boost);
        var gg = o.cv.getContext("2d"), w = o.cv.width; gg.clearRect(0, 0, w, w);
        txDrawCoin(gg, w, 56, texOf(c).t, o.boost > 1 ? o.spin * 2.2 : POSE[0] + Math.sin(o.spin) * 0.08 + tilt.y * 0.55, POSE[1] + Math.sin(o.spin + 1) * 0.05 + tilt.x * 0.4); });
      if (page > 0 || hs) sway(now);
      requestAnimationFrame(frame); })(last);
    /* long press on the coin: a coin toss */
    function toss() { var o = cvs[idx]; if (!o) return; o.boost = 60; if (navigator.vibrate) navigator.vibrate([10, 40, 10, 40, 10]); var hd = Math.random() < 0.5, t = $("#mb-toast"), S = String(displayCoins[idx].symbol).toUpperCase();
      setTimeout(function () { t.innerHTML = '<div class="pf-title" style="margin:0">' + (hd ? "Heads" : "Tails") + '</div><div class="pf-explain" style="margin:4px 0 0">' + (hd ? "HODL " + S : "Take profit on " + S) + '</div>'; t.classList.add("on"); if (navigator.vibrate) navigator.vibrate(30); setTimeout(function () { t.classList.remove("on"); }, 1700); }, 1300); }

    /* ---- the main screen: the list; swiping from left to right brings Sentiment Squares, then the other tabs ---- */
    var TABS = [["sq-btn", "sq-container"]].concat($$("header .header-actions button.gear[id$='-btn']").filter(function (b) { return !/^(set|filters|sq)-btn$/.test(b.id); }).map(function (b) { return [b.id, null]; }))
      .map(function (t) { return { btn: document.getElementById(t[0]), box: t[1] && document.getElementById(t[1]) }; }).filter(function (t) { return t.btn; });
    var page = 0, hs = null, openTab = null;
    $("#mb-tabs").innerHTML = TABS.map(function (t, i) { var ed = ""; for (var k = 0; k < 10; k++) { var l = 18 + k * 1.6; ed += '<div class="mb-edge" style="transform:translateZ(' + (k * 1.4).toFixed(1) + 'px);background:rgb(' + [l, l, l - 2].map(Math.round).join(",") + ')"></div>'; } /* a slab with a real thickness: ten layers, darker to the back */
      return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage"><div class="mb-floor"></div><div class="mb-board">' + ed + '<div class="mb-face">' + (t.box ? "" : '<div class="pinned-card chart-container mb-soon"><div class="pf-explain">Coming soon</div></div>') + '</div><div class="mb-gl"></div></div></div><div class="mb-tn">' + esc(t.btn.textContent.trim()) + '</div></div>'; }).join("");
    $("#mb-dots").innerHTML = "<i></i>" + TABS.map(function () { return "<i></i>"; }).join("");
    function lay(dx, anim) { var W = innerWidth, tr = anim ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none";
      mainEl.style.transition = tr; mainEl.style.transform = page || dx ? "translateX(" + (page * W + dx) + "px)" : "";
      $$(".mb-tp").forEach(function (el, i) { el.style.transition = tr; el.style.transform = "translateX(" + ((page - i - 1) * W + dx) + "px)"; });
      $$("#mb-dots i").forEach(function (d, i) { d.classList.toggle("on", i === page); }); H.classList.toggle("mb-onpage", page > 0); if (page > 0) slab(page - 1); }
    /* the board shows the real Sentiment Squares, laid out wide as on the desktop */
    function slab(i) { var t = TABS[i], face = $$(".mb-face")[i]; if (!t || !t.box || !face || face._ok) return; face._ok = true;
      H.classList.add("mb-sqwide"); if (t.btn.classList.contains("active")) t.btn.click(); t.btn.click();
      (function grab(n) { setTimeout(function () { var src = t.box.querySelector(".sqm-map"); if (!src || (n < 6 && /Loading/.test(t.box.textContent))) return n < 12 ? grab(n + 1) : (face._ok = false);
        var r = src.getBoundingClientRect(), k = 340 / (r.width || 768), cl = src.cloneNode(true); cl.style.cssText += ";width:" + r.width + "px;height:" + r.height + "px;margin:0;transform-origin:0 0;transform:scale(" + k + ")";
        face.innerHTML = ""; face.style.width = "340px"; face.style.height = (r.height * k) + "px"; face.appendChild(cl); $$(".mb-edge", face.parentNode).forEach(function (e) { e.style.height = face.style.height; });
        H.classList.remove("mb-sqwide"); if (openTab !== t) t.btn.click(); }, n ? 400 : 1700); })(0); }
    var wide = document.createElement("style"); wide.textContent = "html.mob.mb-sqwide #sq-container { width: 768px !important; max-width: none !important; }"; document.head.appendChild(wide);
    function sway(now) { var s = now / 1000; $$(".mb-tp").forEach(function (el, i) { if (Math.abs(i + 1 - page) > 1) return; var ry = -16 + Math.sin(s * 0.9 + i) * 9 + tilt.y * 18, rx = 10 + Math.sin(s * 1.3 + i) * 4 - tilt.x * 14, b = $(".mb-board", el);
      b.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(" + (Math.sin(s * 1.1 + i) * 5).toFixed(1) + "px)"; $(".mb-gl", el).style.backgroundPosition = (50 + ry * 3) + "% 0"; $(".mb-floor", el).style.transform = "translateX(" + (-ry * 0.8).toFixed(1) + "px) scaleX(" + (1 - Math.abs(ry) / 90).toFixed(3) + ")"; }); }
    function homeOk(e) { return !H.classList.contains("mb-land") && !$(".mb-sheet.on") && !e.target.closest("#mb-bar, input, .mb-search"); }
    document.addEventListener("pointerdown", function (e) { if (!homeOk(e)) return; hs = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, lock: null, id: e.pointerId, tgt: e.target }; });
    document.addEventListener("pointermove", function (e) { if (!hs) return; var dx = e.clientX - hs.x, dy = e.clientY - hs.y;
      if (!hs.lock && Math.hypot(dx, dy) > 8) { hs.lock = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y"; if (hs.lock === "x") try { document.documentElement.setPointerCapture(hs.id); } catch (er) {} }
      if (hs.lock !== "x") return; if ((page === 0 && dx < 0) || (page === TABS.length && dx > 0)) dx *= 0.3; hs.dx = dx; lay(dx); });
    function hEnd(e) { if (!hs) return; var s = hs; hs = null;
      if (!s.lock) { var tp = s.tgt.closest && s.tgt.closest(".mb-tp"); if (tp && e.type === "pointerup" && page > 0) { var t = TABS[+tp.dataset.t]; if (t.box) tabEnter(t); } return; }
      if (s.lock !== "x") return; hEnd.at = Date.now(); var W = innerWidth, v = s.dx / Math.max(1, performance.now() - s.t);
      if ((s.dx > W * 0.25 || v > 0.5) && page < TABS.length) page++; else if ((s.dx < -W * 0.25 || v < -0.5) && page > 0) page--; lay(0, true); if (navigator.vibrate) navigator.vibrate(8); }
    document.addEventListener("pointerup", hEnd); document.addEventListener("pointercancel", hEnd);
    document.addEventListener("click", function (e) { if (e.isTrusted && Date.now() - (hEnd.at || 0) < 50) e.stopPropagation(); }, true);
    var tabCss = document.createElement("style"); document.head.appendChild(tabCss);
    function tabEnter(t) { tabClose(); openTab = t; if (t.btn.classList.contains("active")) t.btn.click(); t.btn.click(); /* laid out again for the phone */
      tabCss.textContent = "html.mob.mb-tab .pinned-col > :not(#mb-top):not(#" + t.box.id + ") { display: none !important; } html.mob.mb-tab #" + t.box.id + " { display: block !important; }";
      $("#mb-ttl").textContent = t.btn.textContent.trim(); H.classList.remove("mb-coin", "mb-det"); H.classList.add("mb-land", "mb-tab"); col.scrollTop = 0; }
    function tabClose() { if (openTab && openTab.btn.classList.contains("active")) openTab.btn.click(); openTab = null; }
    lay(0);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if ($(".mb-sheet.on")) sheet(null); else closeLand(); } });
  })();
