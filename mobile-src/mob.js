
  /* ===== CoinAtlas Mobile: the same UI and the same code, only placed for a phone ===== */
  (function mobile() {
    var H = document.documentElement; if (!H.classList.contains("mob")) return;
    var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var col = document.getElementById("pinned-col"), hdr = document.querySelector("header"), mainEl = document.querySelector("main");
    var SV = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
    var IC = { clock: SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>', 1.8), book: SV('<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13"/>', 1.8), back: SV('<path d="M15 5l-7 7 7 7"/>'), x: SV('<path d="M18 6L6 18M6 6l12 12"/>'), up: SV('<path d="M6 15l6-6 6 6"/>', 2.4),
      journal: SV('<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v18"/><path d="M12 3v6l1.75-1.4L15.5 9V3"/>', 1.8),
      gear: SV('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 1.6) };

    document.body.appendChild(col);
    function brandSync() { var src = document.getElementById("logo-svg"), b = $(".mb-brand"); if (src && b && b.innerHTML !== src.innerHTML) b.innerHTML = src.innerHTML; } /* the CoinAtlas logo of the list's header, the same in the coin view */ /* out of the list, so the list can slide without taking the Landing Area along */
    /* the header: the logo in the middle, the search under it */
    var srch = qEl && qEl.closest(".search"), sbx = null; if (srch) { sbx = document.createElement("div"); sbx.className = "mb-search"; hdr.after(sbx); sbx.appendChild(srch); }
    function stick() { if (sbx) sbx.style.top = hdr.offsetHeight + "px"; } stick(); window.addEventListener("resize", stick); setTimeout(stick, 500);

    /* the Landing Area: a top bar, then the coin, then the real Locked Hoverchart */
    col.insertAdjacentHTML("afterbegin", '<div id="mb-top"><span></span><div class="mb-ttl mb-brandt"><svg class="mb-brand" viewBox="0 0 24 24" aria-hidden="true"></svg><span id="mb-ttl">CoinAtlas Assets</span><span id="mb-tsub"></span></div><button class="gear mb-ib" type="button" id="mb-back" aria-label="Close">' + IC.x + '</button></div>' +
      '<div id="mb-coin"><div id="mb-stage"></div><div id="mb-name"></div><div id="mb-price"></div><div id="mb-sub"></div><div id="mb-hold"></div></div>');
    document.body.insertAdjacentHTML("beforeend", '<div class="mb-toast pinned-card" id="mb-toast"></div><div id="mb-tabs"></div>' +
      '<div class="mb-sheet" id="mb-rm"><div class="mb-shtop"><span></span><div class="mb-ttl">' + IC.journal + 'Roadmap</div><button class="gear mb-ib" type="button" data-mbclose aria-label="Close">' + IC.x + '</button></div><div id="mb-rm-in"></div></div>' +
      '<div id="mb-bar"><button class="gear mb-ib" type="button" id="mb-rmb" aria-label="Roadmap">' + IC.journal + '</button><button class="gear mb-ib" type="button" id="mb-ttb" aria-label="Time Travel">' + IC.clock + '</button><div id="mb-dots"></div><span class="mb-rgrp"><button class="gear mb-ib" type="button" id="mb-dxb" aria-label="Export this screen">' + SV('<path d="M12 4v11M7 10l5 5 5-5M5 19.5h14"/>', 1.8) + '</button><button class="gear mb-ib" type="button" id="mb-setb" aria-label="Mobile Settings">' + IC.gear + '</button></span></div>');

    /* ---- the iPad (Dami 12-29): head.js sets mb-pad (room for the iPad layout) and mb-wide (held sideways: the list stays on the left, everything else opens beside it) ---- */
    var LISTW = 390; function isPad() { return H.classList.contains("mb-pad"); } function isWide() { return H.classList.contains("mb-wide"); } function paneX() { return isWide() ? LISTW : 0; } function paneW() { return innerWidth - paneX(); }

    /* ---- gyroscope: the phone's tilt, eased; iOS asks once ---- */
    var tilt = { x: 0, y: 0, tx: 0, ty: 0, on: false, b: null };
    function ori(e) { if (e.beta == null) return; if (!tilt.b) tilt.b = [e.beta, e.gamma]; tilt.on = true; tilt.ty = Math.max(-1, Math.min(1, (e.gamma - tilt.b[1]) / 30)); tilt.tx = Math.max(-1, Math.min(1, (e.beta - tilt.b[0]) / 30)); }
    var DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === "function") { if ("ontouchstart" in window) { var gb = document.createElement("button"); gb.className = "gear mb-gyro"; gb.textContent = "Tilt the coins with your phone"; document.body.appendChild(gb);
      gb.onclick = function () { DOE.requestPermission().then(function (s) { if (s === "granted") window.addEventListener("deviceorientation", ori); }).catch(function () {}); gb.remove(); }; } }
    else if (DOE) window.addEventListener("deviceorientation", ori);
    document.addEventListener("pointermove", function (e) { if (tilt.on || e.pointerType !== "mouse") return; tilt.ty = (e.clientX / innerWidth - 0.5) * 1.4; tilt.tx = (e.clientY / innerHeight - 0.5) * 1.4; });

    /* ---- Mobile Settings ---- */
    var SET_KEY = "coinatlas-mobile-set", SET = {}; try { SET = JSON.parse(localStorage.getItem(SET_KEY)) || {}; } catch (e) {} if (SET.names == null) SET.names = true; if (SET.slide == null) SET.slide = true; if (SET.hold == null) SET.hold = false; H.classList.toggle("mb-nohold", !SET.hold);
    function setApply() { H.classList.toggle("mb-noname", !SET.names); H.classList.toggle("mb-nohold", !SET.hold); if (idx >= 0) { setWords(false); try { if (pinnedCoins.length) renderPinned(); } catch (er) {} cardFix(); } }
    var MB_BUILD = /*BUILD*/""; /* which mobile.html is open: date and commit, stamped by build.py */
    /* Dami 12-13: the settings come up as the Bottom Popup Window, so a toggle shows its effect live behind it. On top the timezone (New York by default),
       then the New York / London session lines of the Today chart */
    var setEl = document.createElement("div"); setEl.id = "mb-set-in"; setEl.className = "mb-setw";
    function setRender() { setEl.innerHTML = '<div class="mb-set-h">' + IC.gear + 'Mobile Settings</div>' + tzCard() +
      '<div class="pinned-card chart-container"><div class="pf-title">Intraday Charts</div>' +
      '<div class="grp"><span class="lbl">New York and London Session Lines</span><button class="toggle" type="button" data-mbsess="1" role="switch" aria-checked="' + !!advTimeOn + '" aria-label="New York and London Session Lines"><span></span></button></div>' +
      '<div class="pf-explain">On: two dashed vertical lines in every Intraday chart where the London Session (8:00 London) and the New York Session (9:30 New York) open, with their time under the chart. Off: only 00:00, 12:00, 00:00.</div></div>' +
      '<div class="pinned-card chart-container"><div class="pf-title">Detailed Coin View</div>' +
      '<div class="grp"><span class="lbl">Asset Name under the Coin</span><button class="toggle" type="button" data-mbset="names" role="switch" aria-checked="' + !!SET.names + '" aria-label="Asset Name under the Coin"><span></span></button></div>' +
      '<div class="pf-explain">On: the name in large letters right under the coin, as in the Mobile Format export. Off: the name in small letters under the price.</div>' +
      '<div class="grp"><span class="lbl">Text moves with the Coin</span><button class="toggle" type="button" data-mbset="slide" role="switch" aria-checked="' + !!SET.slide + '" aria-label="Text moves with the Coin"><span></span></button></div>' +
      '<div class="pf-explain">On: name, price, ticker and tag slide along when you swipe the coin, and the next coin brings its own. Off: only the coin moves, the numbers turn.</div>' +
      '<div class="grp"><span class="lbl">Incorporate Portfolio Data into Charts</span><button class="toggle" type="button" data-mbset="hold" role="switch" aria-checked="' + !!SET.hold + '" aria-label="Incorporate Portfolio Data into Charts"><span></span></button></div>' +
      '<div class="pf-explain">On: your Portfolio Manager in the coin view. Under the coin a line like "You hold 0.5 BTC" with its value and profit, and your Average Entry as a line in the coin\'s chart (above or below the shown range, a note says so). Off by default.</div></div>' + '<div class="mb-build">Version ' + MB_BUILD + '</div>'; }
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-mbset]"); if (!b) return; var k = b.dataset.mbset; SET[k] = !SET[k]; try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch (er) {} b.setAttribute("aria-checked", String(SET[k])); setApply(); });
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-mbsess]"); if (!b) return; var t = document.getElementById("adv-time-toggle"); if (t) t.click(); else { advTimeOn = !advTimeOn; renderPinned(); } b.setAttribute("aria-checked", String(!!advTimeOn)); setApply(); });

    /* ---- the timezone (Dami 12-13): New York unless chosen otherwise. It moves the times of the Today charts (axis, session times, the time under the finger)
       and the candle times of the Charts viewer. The Today chart is still the New York day: only its clock changes ---- */
    var TZ_NY = "America/New_York", TZS = [["NYC", "New York", TZ_NY], ["WAS", "Washington", TZ_NY], ["OTT", "Ottawa", "America/Toronto"], ["MEX", "Mexico City", "America/Mexico_City"], ["HAV", "Havana", "America/Havana"],
      ["BOG", "Bogotá", "America/Bogota"], ["LIM", "Lima", "America/Lima"], ["PTY", "Panama City", "America/Panama"], ["CCS", "Caracas", "America/Caracas"], ["SCL", "Santiago", "America/Santiago"],
      ["BUE", "Buenos Aires", "America/Argentina/Buenos_Aires"], ["BSB", "Brasília", "America/Sao_Paulo"], ["MVD", "Montevideo", "America/Montevideo"], ["RKV", "Reykjavík", "Atlantic/Reykjavik"],
      ["LON", "London", "Europe/London"], ["DUB", "Dublin", "Europe/Dublin"], ["LIS", "Lisbon", "Europe/Lisbon"], ["ABV", "Abuja", "Africa/Lagos"], ["PAR", "Paris", "Europe/Paris"], ["BER", "Berlin", "Europe/Berlin"],
      ["MAD", "Madrid", "Europe/Madrid"], ["ROM", "Rome", "Europe/Rome"], ["AMS", "Amsterdam", "Europe/Amsterdam"], ["BRU", "Brussels", "Europe/Brussels"], ["LUX", "Luxembourg", "Europe/Luxembourg"],
      ["BRN", "Bern", "Europe/Zurich"], ["VIE", "Vienna", "Europe/Vienna"], ["PRG", "Prague", "Europe/Prague"], ["WAW", "Warsaw", "Europe/Warsaw"], ["BUD", "Budapest", "Europe/Budapest"],
      ["CPH", "Copenhagen", "Europe/Copenhagen"], ["OSL", "Oslo", "Europe/Oslo"], ["STO", "Stockholm", "Europe/Stockholm"], ["HEL", "Helsinki", "Europe/Helsinki"], ["ATH", "Athens", "Europe/Athens"],
      ["BUH", "Bucharest", "Europe/Bucharest"], ["KYV", "Kyiv", "Europe/Kiev"], ["CAI", "Cairo", "Africa/Cairo"], ["PRY", "Pretoria", "Africa/Johannesburg"], ["ANK", "Ankara", "Europe/Istanbul"],
      ["MOW", "Moscow", "Europe/Moscow"], ["RUH", "Riyadh", "Asia/Riyadh"], ["DOH", "Doha", "Asia/Qatar"], ["NBO", "Nairobi", "Africa/Nairobi"], ["THR", "Tehran", "Asia/Tehran"], ["AUH", "Abu Dhabi", "Asia/Dubai"],
      ["KBL", "Kabul", "Asia/Kabul"], ["ISB", "Islamabad", "Asia/Karachi"], ["DEL", "New Delhi", "Asia/Kolkata"], ["KTM", "Kathmandu", "Asia/Kathmandu"], ["DAC", "Dhaka", "Asia/Dhaka"],
      ["BKK", "Bangkok", "Asia/Bangkok"], ["HAN", "Hanoi", "Asia/Ho_Chi_Minh"], ["JKT", "Jakarta", "Asia/Jakarta"], ["BJS", "Beijing", "Asia/Shanghai"], ["SIN", "Singapore", "Asia/Singapore"],
      ["KUL", "Kuala Lumpur", "Asia/Kuala_Lumpur"], ["MNL", "Manila", "Asia/Manila"], ["TYO", "Tokyo", "Asia/Tokyo"], ["SEL", "Seoul", "Asia/Seoul"], ["CBR", "Canberra", "Australia/Sydney"], ["WLG", "Wellington", "Pacific/Auckland"]]
      .filter(function (z) { try { new Intl.DateTimeFormat("en-US", { timeZone: z[2] }); return true; } catch (e) { return false; } });
    if (!SET.tzc || !TZS.some(function (z) { return z[0] === SET.tzc; })) SET.tzc = "NYC";
    function tzRow() { for (var i = 0; i < TZS.length; i++) if (TZS[i][0] === SET.tzc) return TZS[i]; return TZS[0]; }
    function TZ() { return tzRow()[2]; }
    var TZF = {}; function tzFmt(o) { var k = TZ() + "|" + o; if (!TZF[k]) { var op = o === "hm" ? { hour: "2-digit", minute: "2-digit", hourCycle: "h23" } : o === "dhm" ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" } : o === "off" ? { timeZoneName: "shortOffset" } : { hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }; op.timeZone = TZ(); TZF[k] = new Intl.DateTimeFormat(o === "off" ? "en-US" : "en-GB", op); } return TZF[k]; }
    function tzOff(tz, ts) { try { var p = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(new Date(ts || Date.now())).filter(function (x) { return x.type === "timeZoneName"; })[0]; var v = p ? p.value.replace("GMT", "") : ""; return "UTC" + (v ? v.replace("-", "−") : "+0"); } catch (e) { return "UTC"; } }
    function tzMin(tz) { var m = tzOff(tz).replace("−", "-").match(/([+-])(\d+)(?::(\d+))?/); return m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + (+m[3] || 0)) : 0; }
    function tzWall(ts) { var o = {}; tzFmt("parts").formatToParts(new Date(ts)).forEach(function (p) { o[p.type] = p.value; }); return new Date(+o.year, +o.month - 1, +o.day, +o.hour % 24, +o.minute, +o.second, ts % 1000).getTime(); } /* the clock of the chosen city, as a local date */
    /* the app's own clock helpers, now in the chosen timezone (they were fixed to New York) */
    fmtHM = function (ts) { if (!ts) return "--:--"; return tzFmt("hm").format(new Date(ts)); };
    getUTCOffset = function (ts) { return tzOff(TZ(), ts); };
    var fmtPt0 = fmtPt; fmtPt = function (t, span) { return span <= 8 * 864e5 ? tzFmt("dhm").format(new Date(t)) : fmtPt0(t, span); };
    var allAxis0 = allAxis; allAxis = function (ts) { var sp = ts[ts.length - 1] - ts[0]; if (sp > 2 * 864e5) return allAxis0(ts); var f = function (t) { return tzFmt("hm").format(new Date(t)); };
      return '<div class="chart-axis"><span style="left:0;">' + f(ts[0]) + '</span><span style="left:50%;">' + f(ts[Math.floor(ts.length / 2)]) + '</span><span style="left:100%;">' + f(ts[ts.length - 1]) + '</span></div>'; };
    var chartTz = chart; chart = function (c, d, tag, showClose, refKey, mode) { var h = chartTz.apply(this, arguments); if (mode === "ALL" || TZ() === TZ_NY || typeof h !== "string") return h; var day = nyDay(Date.now());
      return h.replace('<span style="left:0;">00:00</span>', '<span style="left:0;">' + fmtHM(day.start) + '</span>').replace('<span style="left:50%;">12:00</span>', '<span style="left:50%;">' + fmtHM(day.start + day.ms / 2) + '</span>').replace('<span style="left:100%;">00:00</span>', '<span style="left:100%;">' + fmtHM(day.end) + '</span>'); };
    /* Charts: every KLineChart gets the timezone, and its dates are written in that clock */
    var chDate0 = chDate; chDate = function (dtf, ts, format, type) { return chDate0(dtf, tzWall(ts), format, type); };
    var KC = []; if (window.klinecharts) { var kInit = klinecharts.init; klinecharts.init = function (el, o) { o = Object.assign({}, o || {}); o.timezone = TZ(); if (o.customApi && o.customApi.formatDate === chDate0) o.customApi = Object.assign({}, o.customApi, { formatDate: chDate }); var c = kInit.call(this, el, o); if (c) { KC.push(c); axSmart(c); } return c; }; }
    function tzOld(c) { try { if (c && KC.indexOf(c) < 0) { c.setCustomApi({ formatDate: chDate }); c.setTimezone(TZ()); KC.push(c); axSmart(c); } } catch (e) {} } /* charts made before this layer ran */
    /* Dami 12-18: a smart time axis, one kind of label at a time for what is in view (like TradingView, but never mixed):
       up to a day in view = clock times, up to a month = weekday and day ("Mon 15"), up to four months = month and day ("Nov 24"), up to a year = months ("Nov"),
       up to three years = month and year ("Nov 26"), beyond = years. Clock and days in the chosen timezone; daily and longer candles by their UTC day */
    function axSmart(c) {
      var pane, ax; try { pane = c.getDrawPaneById("x_axis_pane"); ax = pane && pane.getAxisComponent(); } catch (e) {} if (!ax || ax._mbSmart) return; ax._mbSmart = 1;
      var MW = { m: 0, f: "" }, WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], p2 = function (n) { return (n < 10 ? "0" : "") + n; };
      var D = 864e5, TIERS = [ /* [largest span in view, unit, steps, sample label] */
        [1.1 * D, "n", [1, 2, 5, 10, 15, 30, 60, 120, 180, 240, 360, 720], "00:00"],
        [35 * D, "d", [1, 2, 3], "Wed 28"],
        [130 * D, "w", [7, 14], "Sep 28"],
        [370 * D, "M", [1, 2, 3, 6], "Sep"],
        [3.1 * 365 * D, "Y", [3, 6, 12], "Sep 26"],
        [Infinity, "y", [1, 2, 5, 10, 20, 50], "2026"]];
      var MS = { n: 6e4, d: D, w: D, M: 30.44 * D, Y: 30.44 * D, y: 365.25 * D };
      ax.optimalTicks = function () {
        var ch = this.getParent().getChart(), st = ch.getChartStore(), tsS = st.getTimeScaleStore(), dl = st.getDataList(), r = this._range, a = Math.max(0, Math.floor(r.from)), b = Math.min(dl.length - 1, Math.floor(r.to));
        if (b - a < 1) return [];
        var W = this.getSelfBounding().width, bar = tsS.getBarSpace().bar, iv = (dl[b].timestamp - dl[a].timestamp) / (b - a), span = iv * W / bar, utc = iv >= 20 * 36e5;
        var tt = ch.getStyles().xAxis.tickText, font = (tt.weight || "normal") + " " + tt.size + "px " + tt.family; if (MW.f !== font) { MW = { f: font, w: {} }; }
        var meas = function (t) { if (MW.w[t] == null) { var cx = (axSmart.cv = axSmart.cv || document.createElement("canvas")).getContext("2d"); cx.font = font; MW.w[t] = Math.ceil(cx.measureText(t).width); } return MW.w[t]; };
        var unit = null, k = 0, gap = 0, sp = span;
        for (var ti = 0; ti < TIERS.length && !unit; ti++) { var T = TIERS[ti]; if (sp > T[0] && ti < TIERS.length - 1) continue; gap = meas(T[3]) + 16;
          for (var si = 0; si < T[2].length; si++) { var ms = T[2][si] * MS[T[1]]; if (ms < iv * 0.99) continue; if (W * ms / span >= gap) { unit = T[1]; k = T[2][si]; break; } }
          if (!unit) sp = T[0] + 1; } /* nothing fits in this tier: the next, coarser one */
        if (!unit) return [];
        var off0 = utc ? 0 : tzWall(dl[a].timestamp) - dl[a].timestamp, off1 = utc ? 0 : tzWall(dl[b].timestamp) - dl[b].timestamp;
        var wall = function (t) { if (utc) { var u = new Date(t); return [u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), u.getUTCHours(), u.getUTCMinutes(), u.getUTCDay()]; }
          var d = new Date(off0 === off1 ? t + off0 : tzWall(t)); return [d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getDay()]; };
        var key = function (w) { var dn = Date.UTC(w[0], w[1], w[2]) / D;
          return unit === "n" ? Math.floor((dn * 1440 + w[3] * 60 + w[4]) / k) : unit === "d" || unit === "w" ? (k >= 7 ? Math.floor((dn + 3) / k) : Math.floor(dn / k)) : unit === "y" ? Math.floor(w[0] / k) : Math.floor((w[0] * 12 + w[1]) / k); };
        var text = function (w) { return unit === "n" ? p2(w[3]) + ":" + p2(w[4]) : unit === "d" ? WD[w[5]] + " " + w[2] : unit === "w" ? MO[w[1]] + " " + w[2] : unit === "M" ? MO[w[1]] : unit === "Y" ? MO[w[1]] + " " + p2(w[0] % 100) : String(w[0]); };
        var out = [], last = -1e9, prev = a > 0 ? key(wall(dl[a - 1].timestamp)) : null;
        for (var i = a; i <= b; i++) { var w = wall(dl[i].timestamp), kk = key(w);
          if (prev !== null && kk !== prev) { var x = this.convertToPixel(i), tx = text(w); var hw = meas(tx) / 2 + 2; if (x - last >= gap && x - hw >= 0 && x + hw <= W) { /* never a label cut off at the edge */ out.push({ text: tx, coord: x, value: dl[i].timestamp }); last = x; } }
          prev = kk; }
        return out;
      };
      try { ax.buildTicks(true); c.resize(); } catch (e) {}
    }
    tzOld(chChart); try { chMiniLive.forEach(function (l) { tzOld(l.c); }); } catch (e) {}
    function tzApply() { tzOld(chChart); try { chMiniLive.forEach(function (l) { tzOld(l.c); }); } catch (e) {}  KC = KC.filter(function (c) { try { c.setTimezone(TZ()); return true; } catch (e) { return false; } }); setApply(); try { if (current > -1) showPop(current); } catch (e) {} }
    /* Dami 12-13 (2): in the settings only the row "Timezone" with a button showing the chosen one; the button opens all timezones in their own Bottom Popup Window,
       sorted from the most negative (top left) to the most positive (bottom right). Picking one goes back to the settings */
    function tzLbl() { var r = tzRow(); return r[0] + " · " + tzOff(r[2]); }
    function tzCard() { return '<div class="pinned-card chart-container mb-tzc"><div class="grp"><span class="lbl">Timezone</span><button type="button" class="gear mb-tzb" data-mbtzo="1">' + tzLbl() + '</button></div>' +
      '<div class="pf-explain">The clock of the Intraday charts (axis, session times, the time under your finger) and of the candles in Charts. The day itself stays the New York day. New York is the default.</div></div>'; }
    var tzEl = document.createElement("div"); tzEl.className = "mb-tzw";
    function tzOpen() { var r = tzRow(), L = TZS.map(function (z, i) { return [z, tzMin(z[2]), i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; });
      tzEl.innerHTML = '<div class="mb-set-h">Timezone</div><div class="mb-tzg">' + L.map(function (x) { var z = x[0]; return '<button type="button" class="mb-tzt' + (z[0] === r[0] ? " on" : "") + '" data-mbtz="' + z[0] + '"><b>' + z[0] + '</b><small>' + tzOff(z[2]) + '</small><i>' + esc(z[1]) + '</i></button>'; }).join("") + '</div>';
      BS.open(tzEl, { home: park, btn: $("#mb-setb"), cls: "mb-bs-set", onClose: function () { if (tzEl._back) { tzEl._back = false; setTimeout(setOpen, 30); } } });
      requestAnimationFrame(function () { var t = $(".mb-tzt.on", tzEl); if (t) { var tr = t.getBoundingClientRect(), sr = BS.slot.getBoundingClientRect(); if (tr.bottom > sr.bottom - 10) BS.slot.scrollTop += tr.bottom - sr.bottom + 40; } }); }
    document.addEventListener("click", function (e) { if (e.target.closest("[data-mbtzo]")) { tzOpen(); return; } var b = e.target.closest("[data-mbtz]"); if (!b) return; var ch = SET.tzc !== b.dataset.mbtz; SET.tzc = b.dataset.mbtz; try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch (er) {}
      $$(".mb-tzt", tzEl).forEach(function (x) { x.classList.toggle("on", x === b); }); if (navigator.vibrate) try { navigator.vibrate(6); } catch (er) {} if (ch) tzApply(); tzEl._back = true; setTimeout(function () { BS.close(true); }, 190); });

    /* ---- round dots (Dami 12-13): a chart stretched to the phone (preserveAspectRatio none) pulled its dots into ellipses. Each such picture tells its circles
       how much to squeeze back, so they are real circles at the smaller of the two scales (never bigger than before) ---- */
    (function () { var SEL = 'svg[preserveAspectRatio="none"]', ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); }) : null, seen = new WeakSet();
      function fit(sv) { var vb = sv.viewBox && sv.viewBox.baseVal; if (!vb || !vb.width || !vb.height) return; var w = sv.clientWidth, h = sv.clientHeight; if (!w || !h) { var r = sv.getBoundingClientRect(); w = r.width; h = r.height; } if (!w || !h) return;
        var sx = w / vb.width, sy = h / vb.height, m = Math.min(sx, sy); sv.style.setProperty("--mb-ux", (m / sx).toFixed(4)); sv.style.setProperty("--mb-uy", (m / sy).toFixed(4)); }
      function scan(n) { if (n.nodeType !== 1) return; var l = n.matches(SEL) ? [n] : []; if (n.querySelectorAll) l = l.concat([].slice.call(n.querySelectorAll(SEL))); l.forEach(function (sv) { if (!sv.querySelector("circle")) return; fit(sv); if (!seen.has(sv)) { seen.add(sv); if (ro) ro.observe(sv); } }); }
      new MutationObserver(function (ms) { ms.forEach(function (r) { [].forEach.call(r.addedNodes, scan); }); }).observe(document.body, { childList: true, subtree: true }); scan(document.body); })();

    /* ---- the Roadmap: the desktop Roadmap itself (ROADMAP_FEATURES), so both stay the same ---- */
    var RM_ADD = { "Statistics in the Profile Tab": ["Shows Hours Spent inside Charts", "Shows Amount of Drawings Placed in Total", "Shows Amount of Coinflips", "Shows the Amount of Heads / Tails as a result", "And More"],
      "Forums": ["A Community Forum. It shows the Total Coinflips of the whole Website: every coinflip anyone makes is saved and shown to every user, with the amount of Heads / Tails under it in low opacity."] };
    var RM_NEW = [{ after: "Charting History", f: { title: "Real Market Cap history", notes: ["Planned. Today every coin's Market Cap chart reaches back one year with CoinGecko's real daily market caps; 54 coins (Coin Metrics, DefiLlama) go back their whole life. Older years for the other coins need a licensed full history.", "No estimates: a coin only gets an older Market Cap history from a real, licensed source of its daily circulating supply."], desc: "The real Market Cap of every coin for its whole life, day by day: price times the circulating supply of that day, not today's supply carried back." } },
      { after: "Community Forum", f: { title: "Community Tab", notes: ["Not started. Goes hand in hand with the Community Forum; depends on Accounts and the Backend.", "Coin Of The Day Voting: everyone votes on the Coin Of The Day for the next day. Today the Coin Of The Day is picked at random (hold the Data Export preview on mobile).", "Public Statistics: Total Coinflips of everyone, how many came up Heads and how many Tails.", "More gimmick stats from the easter eggs, then the Forums and more."], desc: "One place for everything the community does together: Coin Of The Day voting, public statistics like Total Coinflips and Heads / Tails, gimmick stats and the Forums." } },
      { after: "Chart Finalization", f: { title: "Trading Journal", notes: ["Planned. Lives in the Charts tab, on Desktop and on Mobile. Trading Journals usually cost a monthly fee online; on CoinAtlas it is free.", "Log every trade: asset, Long or Short, entry, exit, size, Stop Loss and Take Profit, date and time. A Long / Short Position drawn on the chart can become a trade with one tap.", "Statistics: Profit and Loss, Win Rate, average Risk / Reward, best and worst trade, PnL calendar by day.", "Notes, tags and a chart picture per trade, to learn from your own trades. Saved on the device first; across devices once Accounts and the Backend exist."], desc: "Track your own trades right next to the chart: every trade with its entry, exit and result, your Win Rate and Profit and Loss over time, notes and screenshots. What paid Trading Journals offer, free inside CoinAtlas." } }];
    function rmList() { var L = ROADMAP_FEATURES.slice(); RM_NEW.forEach(function (x) { if (L.some(function (f) { return f.title === x.f.title; })) return; var i = L.findIndex(function (f) { return f.title === x.after; }); L.splice(i < 0 ? L.length : i + 1, 0, x.f); }); return L; }
    var rmOpen = {};
    function rmNotes(f) { var n = (f.notes || []).slice(), add = RM_ADD[f.title] || []; /* the new points, until the desktop Roadmap carries them itself */
      add.forEach(function (a) { var key = a.toLowerCase().slice(0, 24); if (!n.some(function (x) { return x.toLowerCase().indexOf(key) > -1 || (/coinflip/i.test(a) && /coinflip/i.test(x) && f.title === "Forums"); })) n.push(a); }); return n; }
    function rmRender() {
      var rank = function (f) { return f.st === "done" ? 0 : f.st === "wip" ? 1 : 2; };
      $("#mb-rm-in").innerHTML = '<div class="pinned-card chart-container roadmap-card"><div class="roadmap-header"><div class="roadmap-title">Roadmap</div></div><div class="roadmap-timeline">' +
        rmList().map(function (f, i) { return [f, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (x) { var f = x[0], fold = f.st === "done", open = !fold || rmOpen[f.title];
          return '<div class="roadmap-item' + (f.st ? " " + f.st : "") + (fold ? " fold" + (open ? " open" : "") : "") + '">' +
            (fold ? '<button type="button" class="roadmap-item-title roadmap-fold" data-mbrm="' + esc(f.title) + '" aria-expanded="' + open + '">' + esc(f.title) + '<span class="roadmap-chev" aria-hidden="true">›</span></button>' : '<div class="roadmap-item-title">' + esc(f.title) + '</div>') +
            (open ? '<div class="roadmap-item-desc">' + esc(f.desc || "").replace(/\n/g, "<br>") + '</div>' + rmNotes(f).map(function (n) { return '<div class="roadmap-item-note">[' + esc(n) + ']</div>'; }).join("") : "") + '</div>'; }).join("") + '</div></div>'; }
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-mbrm]"); if (!b) return; rmOpen[b.dataset.mbrm] = !rmOpen[b.dataset.mbrm]; rmRender(); });
    function sheet(id) { if (id) BS.close(true); $$(".mb-sheet").forEach(function (s) { s.classList.toggle("on", s.id === id && !s.classList.contains("on")); }); }
    $("#mb-rmb").onclick = function () { rmRender(); sheet("mb-rm"); }; function setOpen() { sheet(null); setRender(); BS.open(setEl, { home: park, btn: $("#mb-setb"), cls: "mb-bs-set" }); }
    $("#mb-setb").onclick = function () { if (BS.is(setEl) || BS.is(tzEl)) { BS.close(); return; } setOpen(); };
    document.addEventListener("click", function (e) { if (e.target.closest("[data-mbclose]")) sheet(null); });

    /* ---- one sheet from the bottom for every small window (drawing tools, watchlist, drawing settings, chart settings, Time Travel): a third of the screen,
       its bronze pill pulls it up to two thirds or down to close it; a tap beside it closes it. Only its content changes ---- */
    document.body.insertAdjacentHTML("beforeend", '<div id="mb-bsbg"></div><div id="mb-bs" role="dialog"><div class="mb-bs-top"><i class="mb-bs-pill"></i></div><div class="mb-bs-in"></div></div><div id="mb-park" hidden></div>');
    /* the Bottom Popup Window: as tall as its content, at most 40 % of the screen; the pill (a tap or a pull) takes it to two thirds and back */
    var park = $("#mb-park"), BS = (function () { var sh = $("#mb-bs"), bg = $("#mb-bsbg"), slot = $(".mb-bs-in", sh), cur = null, pend = null, MAXF = 0.4, opT = 0;
      function px(h, anim) { sh.style.transition = anim ? "" : "transform .42s cubic-bezier(.22,1,.36,1)"; sh.style.height = Math.round(h) + "px"; }
      function fitH() { if (!cur) return innerHeight * MAXF; var cs = getComputedStyle(slot), need = 26 + cur.el.offsetHeight + parseFloat(cs.paddingBottom || 0) + 2; return Math.max(90, Math.min(innerHeight * ((cur.o && cur.o.max) || MAXF), need)); } /* the content's height, never more than 40 % */
      function fit(anim) { if (cur && cur.fit) px(fitH(), anim); }
      var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(true); }) : null; /* content that grows after opening (a calendar loading) takes the window along, up to the cap */
      function open(el, o) { o = o || {}; if (cur && cur.el === el) return; if (cur) close(true); if (pend) { var p = pend; pend = null; p(); }
        opT = performance.now(); cur = { el: el, home: o.home || el.parentNode, next: o.home ? null : el.nextSibling, o: o, fit: true }; slot.appendChild(el);
        sh.className = o.cls || ""; sh.style.background = o.bg || ""; sh.style.setProperty("--mbsbg", o.bg || "var(--bg)"); /* a sticky title paints this ground */ fit(false); slot.scrollTop = 0; void sh.offsetWidth; sh.classList.add("on"); bg.classList.add("on"); if (o.btn) o.btn.classList.add("on"); if (ro) ro.observe(el); }
      function close(quick) { if (!cur) return; var c = cur; cur = null; if (ro) ro.unobserve(c.el); sh.classList.remove("on"); bg.classList.remove("on"); if (c.o.btn) c.o.btn.classList.remove("on");
        var put = function () { if (cur && cur.el === c.el) return; if (c.el.parentNode === slot) { if (c.next && c.next.parentNode === c.home) c.home.insertBefore(c.el, c.next); else c.home.appendChild(c.el); } };
        if (quick) put(); else { pend = put; setTimeout(function () { if (pend === put) { pend = null; put(); } }, 430); } if (c.o.onClose) c.o.onClose(); }
      bg.addEventListener("click", function () { if (performance.now() - opT < 450) return; close(); }); /* Dami 12-19: a touchscreen sends the finger's click after the lift that opened the window; it lands on the fresh backdrop and closed it at once */
      function need() { var cs = getComputedStyle(slot); return 26 + cur.el.offsetHeight + parseFloat(cs.paddingBottom || 0) + 2; } function hiF() { return Math.max(2 / 3, (cur && cur.o.max) || 0); } function tall(on) { if (!cur) return; cur.fit = !on; if (on) px(Math.max(90, Math.min(innerHeight * hiF(), need())), true); else fit(true); } /* bigger only as far as there is content: never empty space below it */
      /* the pill: a tap or a pull up = two thirds; again or pulled down = back to its own size; further down closes */
      var top = $(".mb-bs-top", sh), d = null;
      top.addEventListener("pointerdown", function (e) { if (!cur) return; e.preventDefault(); d = { y: e.clientY, h: sh.offsetHeight, t: performance.now(), id: e.pointerId }; try { top.setPointerCapture(e.pointerId); } catch (er) {} sh.style.transition = "none"; });
      top.addEventListener("pointermove", function (e) { if (!d) return; sh.style.height = Math.max(60, Math.min(innerHeight * hiF(), need() + 24, d.h - (e.clientY - d.y))) + "px"; });
      function up(e) { if (!d) return; var s = d; d = null; var h = sh.offsetHeight, v = (e.clientY - s.y) / Math.max(1, performance.now() - s.t), base = fitH();
        if (Math.abs(e.clientY - s.y) < 6) { tall(!!cur.fit); return; }
        if (h < base * 0.7 || (v > 0.8 && h < innerHeight * 0.5)) { px(h, true); close(); return; } tall(v < -0.5 ? true : v > 0.5 ? false : h > (base + Math.min(innerHeight * hiF(), need())) / 2); }
      top.addEventListener("pointerup", up); top.addEventListener("pointercancel", up);
      window.addEventListener("resize", function () { if (cur && !d) { if (cur.fit) fit(true); else tall(true); } });
      return { open: open, close: close, slot: slot, is: function (el) { return !!cur && cur.el === el; }, cls: function (c) { return !!cur && (" " + (cur.o.cls || "") + " ").indexOf(" " + c + " ") > -1; }, on: function () { return !!cur; } }; })();

    /* ---- one press for every popup of the Charts tab (Dami 12-16): the button under the finger lights in copper (.mb-prs), the lift flashes it (.mb-tap),
       and a window that closes after a pick always does so SHUT ms later, the same everywhere ---- */
    var SHUT = 190, PRS = "#mb-bs.mb-bs-cs .mb-bs-in button, #mb-bs.mb-bs-cs .csn-row[data-wl], #mb-wlm .mb-wlm-o, #mb-bs.mb-bs-chm button";
    /* ---- Dami 12-18: a tap on a wheel (bottom-bar pages, Charts timeframes) opens its options as tiles in the Bottom Popup Window; sliding still turns the wheel.
       items = [{t: label, on: current, off: disabled, cls}], cols = tiles per row; a tap or a thumb slid over the tiles and let go picks ---- */
    function mbTiles(items, o) { var w = document.createElement("div"); w.className = "mb-lgp mb-wtl"; var g = document.createElement("div"); g.className = "mb-lgy"; g.style.gridTemplateColumns = "repeat(" + (o.cols || 3) + ", minmax(0, 1fr))"; w.appendChild(g);
      var opts = items.map(function (it, i) { var b = document.createElement("button"); b.type = "button"; b.className = "mb-lgo mb-lgch" + (it.on ? " active" : "") + (it.cls ? " " + it.cls : ""); b.disabled = !!it.off; b.innerHTML = "<span>" + esc(it.t) + "</span>"; b._i = i; g.appendChild(b); return b; }), done = false, sw = null;
      function go(b) { if (!b || b.disabled || done) return; done = true; opts.forEach(function (x) { x.classList.toggle("active", x === b); x.classList.remove("mb-hl"); }); b.classList.add("mb-tap"); if (navigator.vibrate) try { navigator.vibrate(6); } catch (er) {} setTimeout(function () { BS.close(); o.pick(b._i); }, SHUT); }
      function under(x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest && el.closest(".mb-lgo"); return t && w.contains(t) && !t.disabled ? t : null; }
      function lit(t) { if (sw.t === t) return; if (sw.t) sw.t.classList.remove("mb-hl"); sw.t = t; if (t) { t.classList.add("mb-hl"); if (sw.moved && navigator.vibrate) try { navigator.vibrate(4); } catch (er) {} } }
      w.addEventListener("pointerdown", function (e) { if (e.button > 0 || done) return; sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: null, moved: false }; try { w.setPointerCapture(e.pointerId); } catch (er) {} lit(under(e.clientX, e.clientY)); });
      w.addEventListener("pointermove", function (e) { if (!sw || e.pointerId !== sw.id) return; if (Math.abs(e.clientX - sw.x) + Math.abs(e.clientY - sw.y) > 6) sw.moved = true; lit(under(e.clientX, e.clientY)); });
      w.addEventListener("pointerup", function (e) { if (!sw || e.pointerId !== sw.id) return; var t = sw.t; sw = null; go(t); });
      w.addEventListener("pointercancel", function () { if (!sw) return; if (sw.t) sw.t.classList.remove("mb-hl"); sw = null; });
      w.addEventListener("click", function (e) { e.preventDefault(); });
      BS.open(w, { home: park, cls: "mb-bs-lgp" + (o.cls ? " " + o.cls : ""), bg: o.bg, max: 0.88, onClose: function () { setTimeout(function () { if (!BS.is(w)) w.remove(); }, 600); } }); return w; }
    function mbTap(b) { if (!b) return; b.classList.remove("mb-prs"); b.classList.add("mb-tap"); clearTimeout(b._tapT); b._tapT = setTimeout(function () { b.classList.remove("mb-tap"); }, 260); if (navigator.vibrate) try { navigator.vibrate(6); } catch (er) {} }
    (function () { var cur = null, x0 = 0, y0 = 0; function off() { if (cur) cur.classList.remove("mb-prs"); cur = null; }
      document.addEventListener("pointerdown", function (e) { off(); if (e.button > 0 || !e.target.closest) return; var b = e.target.closest(PRS); if (!b || b.disabled) return; cur = b; x0 = e.clientX; y0 = e.clientY; b.classList.add("mb-prs"); }, true);
      document.addEventListener("pointermove", function (e) { if (cur && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) off(); }, true);
      document.addEventListener("pointerup", function () { setTimeout(off, 0); }, true); document.addEventListener("pointercancel", off, true); document.addEventListener("scroll", off, true);
      document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(PRS); if (b && !b.disabled) mbTap(b); }, true); })();

    /* ---- the choosers (Dami 12-12): Uncensored / Light Censor / Full Censor / Share Individual Coins, Censored, Copy or Download, Desktop or Mobile Format...
       never a small window floating in the middle of the screen: the options come up from the bottom in the Bottom Popup Window ---- */
    (function () { function menu(m) { if (!m || !m.classList || !m.classList.contains("pf-share-m")) return;
        if (!m.hidden && m.isConnected && !BS.is(m)) BS.open(m, { cls: "mb-bs-menu" + (/^mb-(zm|delq|tbx)$/.test(m.id) ? " mb-bs-chm" : ""), onClose: function () { if (m.hidden) return; m.hidden = true; if (m._btn) m._btn.classList.remove("active"); var sb = document.getElementById("pf-share"); if (m.id === "pf-share-m" && sb) sb.classList.remove("active"); } });
        else if (m.hidden && BS.is(m)) BS.close(); }
      new MutationObserver(function (ms) { ms.forEach(function (r) { if (r.type === "attributes") menu(r.target); else [].forEach.call(r.addedNodes, function (x) { if (x.nodeType !== 1) return; menu(x); if (x.querySelectorAll) [].forEach.call(x.querySelectorAll(".pf-share-m"), menu); }); }); })
        .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden"] }); })();

    /* ---- Liquid Glass (Dami 12-12): the choice is a glass lens. Press anywhere on the options, slide the lens with your thumb, let go where you want: that one is chosen.
       The options stay where they are, only the lens travels; the option under it grows a little (the glass magnifies what it passes). Used by the bottom bar's tab names,
       the Charts timeframes and every timeframe picker (now a Bottom Popup Window). ---- */
    function mbLens(o) { var L = document.createElement("div"); L.className = "mb-lg" + (o.cls ? " " + o.cls : ""); L.innerHTML = '<span class="mb-lgi"><canvas></canvas></span>'; o.host.appendChild(L);
      var I = L.firstChild, C = I.firstChild, X = C.getContext("2d"), S = document.createElement("canvas"), SX = S.getContext("2d", { willReadFrequently: true }), OUT = null;
      /* the geometry is measured once (on a press, after a redraw) and then only shifted: reading positions every frame makes the whole app lay out again and the thumb lags */
      var K = ["x", "y", "w", "h"], s = {}, v = {}, on = false, raf = 0, until = 0, last = 0, drag = null, lz = null, swal = 0, pend = null, geo = null, inF = false, still = false;
      var G = { g: 0, gv: 0, z: 1, zv: 0 }; /* g: how much it is clear, bending glass (0 = the flat pill at rest); z: its size, on a wobbly spring (the wiggle) */
      var sh = function () { return o.shift ? o.shift() : { x: 0, y: 0 }; }, hs = function () { return o.hshift ? o.hshift() : { x: 0, y: 0 }; };
      function bgOf(n) { for (; n && n.nodeType === 1; n = n.parentNode) { var c = getComputedStyle(n).backgroundColor; if (c && !/rgba\(.*,\s*0\)$|transparent/.test(c)) return c; } return "#111"; }
      function measure() { if (L.parentNode !== o.host) o.host.appendChild(L); /* a host that rewrites its content took the lens with it */ var h = o.host.getBoundingClientRect(), a = sh(), hh = hs(), list = o.items(); geo = [];
        list.forEach(function (b) { if (b.disabled || !b.isConnected) return; var r = b.getBoundingClientRect(); if (!r.width) return; var cx = r.left + r.width / 2, cy = r.top + r.height / 2, runs = [], op = parseFloat(getComputedStyle(b).opacity) || 1;
          var tw = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = tw.nextNode())) { var t = n.nodeValue.replace(/\s+/g, " "); if (!t.trim()) continue; var rg = document.createRange(); rg.selectNodeContents(n); var rr = rg.getBoundingClientRect(); if (!rr.width) continue;
            var cs = getComputedStyle(n.parentNode); if (cs.display === "none" || cs.visibility === "hidden") continue; if (cs.textTransform === "uppercase") t = t.toUpperCase();
            runs.push({ t: t.trim(), f: cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily, c: cs.color, dx: rr.left - cx + (t.charAt(0) === " " ? 0 : 0), dy: rr.top + rr.height / 2 - cy }); }
          geo.push({ b: b, x: cx - h.left - a.x, y: cy - h.top - a.y, w: b.offsetWidth || r.width, h: b.offsetHeight || r.height, runs: runs, op: op }); });
        geo.n = list.length; geo.hl = h.left - hh.x; geo.ht = h.top - hh.y; geo.f = list[0] || null; var vr = (o.view || o.host).getBoundingClientRect(); geo.vr = vr; geo.vb = { l: vr.left - h.left, r: vr.right - h.left };
        geo.bg = o.bg ? o.bg() : bgOf(o.host); geo.fg = (getComputedStyle(H).getPropertyValue("--fg") || "#f2f2f2").trim() || "#f2f2f2"; }
      function stale() { if (!geo) return true; var list = o.items(); return list.length !== geo.n || list[0] !== geo.f || (geo.f && !geo.f.isConnected); }
      function gOf(b) { for (var i = 0; i < geo.length; i++) if (geo[i].b === b) return geo[i]; return null; }
      function pos(g) { var a = sh(); return { x: g.x + a.x, y: g.y + a.y, w: g.w, h: g.h }; }
      function fin(cx, cy) { var hh = hs(); return { x: cx - geo.hl - hh.x, y: cy - geo.ht - hh.y }; } /* a finger point in the host's own coordinates */
      function near(cx, cy) { var f = fin(cx, cy), best = null, bd = 1e12; geo.forEach(function (g) { var p = pos(g), dx = Math.max(0, Math.abs(f.x - p.x) - p.w / 2), dy = Math.max(0, Math.abs(f.y - p.y) - p.h / 2);
        var d = o.axis === "x" ? dx * dx + dy * dy * 0.01 : o.axis === "y" ? dy * dy + dx * dx * 0.01 : dx * dx + dy * dy; if (d < bd) { bd = d; best = g.b; } }); return best; }
      function cl(a, lo, hi) { return a < lo ? lo : a > hi ? hi : a; }
      function target() { var b = drag ? drag.hb : (pend && pend.isConnected ? pend : o.cur()); var g = b && gOf(b); if (!g) return null; var t = pos(g);
        if (drag) { var f = fin(drag.fx, drag.fy), ps = geo.map(pos);
          if (o.axis === "x") { var xs = ps.filter(function (c) { return Math.abs(c.y - t.y) < 4; }).map(function (c) { return c.x; }); if (xs.length) t.x = cl(f.x, Math.min.apply(0, xs), Math.max.apply(0, xs)); }
          else if (o.axis === "y") { var ys = ps.filter(function (c) { return Math.abs(c.x - t.x) < 4; }).map(function (c) { return c.y; }); if (ys.length) t.y = cl(f.y, Math.min.apply(0, ys), Math.max.apply(0, ys)); }
          else { t.x = cl(f.x, t.x - t.w * 0.3, t.x + t.w * 0.3); t.y = cl(f.y, t.y - t.h * 0.3, t.y + t.h * 0.3); } } /* on a grid it hangs on the finger, held by its option */
        if (o.size) o.size(t, !!drag); else { t.w += 10; t.h += 4; } if (o.axis === "x" && geo.vb) { var l = geo.vb.l + 1, r = geo.vb.r - 1; t.x = t.w >= r - l ? (l + r) / 2 : cl(t.x, l + t.w / 2, r - t.w / 2); } return t; } /* the lens never leaves its strip */
      function mark(b) { if (lz === b) return; if (lz) lz.classList.remove("mb-lz"); lz = b; if (b) b.classList.add("mb-lz"); }
      /* ---- the glass itself: what lies under the lens is drawn again, magnified, and bent towards the rim (with a thin colour split), like the clear glass in the docs ---- */
      function paint(VW, VH, cx, cy) { var dpr = Math.min(3, window.devicePixelRatio || 1), cw = Math.max(2, Math.round(VW * dpr)), ch = Math.max(2, Math.round(VH * dpr)), M = 1 + (o.mag == null ? 0.16 : o.mag) * G.g, st = G.g * (o.refr == null ? 1 : o.refr);
        if (C.width !== cw || C.height !== ch) { C.width = cw; C.height = ch; OUT = null; } var P = 16, RW = VW / 2 / M + P, RH = VH / 2 / M + P, sw = Math.ceil(RW * 2 * dpr), shh = Math.ceil(RH * 2 * dpr);
        if (S.width !== sw || S.height !== shh) { S.width = sw; S.height = shh; } SX.setTransform(dpr, 0, 0, dpr, (RW - cx) * dpr, (RH - cy) * dpr); SX.globalAlpha = 1; SX.fillStyle = geo.bg; SX.fillRect(cx - RW, cy - RH, RW * 2, RH * 2); SX.textBaseline = "middle";
        var hot = drag ? drag.hb : (pend || o.cur());
        geo.forEach(function (g) { var p = pos(g); if (Math.abs(p.x - cx) > RW + p.w / 2 + 40 || Math.abs(p.y - cy) > RH + p.h / 2 + 20) return; g.runs.forEach(function (r) { SX.font = r.f; SX.fillStyle = g.b === hot ? geo.fg : r.c; SX.globalAlpha = g.b === hot ? 1 : g.op; SX.fillText(r.t, p.x + r.dx, p.y + r.dy); }); });
        var src = SX.getImageData(0, 0, sw, shh).data; if (!OUT) OUT = X.createImageData(cw, ch); var d = OUT.data;
        var rad = o.radius === "pill" || o.radius == null ? VH / 2 : Math.min(o.radius, VH / 2, VW / 2), A = VW / 2 - rad, B = VH / 2 - rad, bez = Math.min(rad * 0.5, 10), DISP = 0.16, lift = 1 + 0.06 * G.g;
        function smp(x, y, c) { x = x * dpr; y = y * dpr; var x0 = x | 0, y0 = y | 0; if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x0 > sw - 2) x0 = sw - 2; if (y0 > shh - 2) y0 = shh - 2; var fx = x - x0, fy = y - y0; if (fx < 0) fx = 0; if (fx > 1) fx = 1; if (fy < 0) fy = 0; if (fy > 1) fy = 1;
          var i = (y0 * sw + x0) * 4 + c, j = i + sw * 4; return (src[i] * (1 - fx) + src[i + 4] * fx) * (1 - fy) + (src[j] * (1 - fx) + src[j + 4] * fx) * fy; }
        for (var yy = 0, k = 0; yy < ch; yy++) { var py = (yy + 0.5) / dpr - VH / 2; for (var xx = 0; xx < cw; xx++, k += 4) { var px = (xx + 0.5) / dpr - VW / 2;
            var qx = px < -A ? -A : px > A ? A : px, qy = py < -B ? -B : py > B ? B : py, ex = px - qx, ey = py - qy, len = Math.sqrt(ex * ex + ey * ey), dd, nx, ny;
            if (len > 0) { dd = rad - len; nx = ex / len; ny = ey / len; } else { var ax = A - Math.abs(px), by = B - Math.abs(py); if (ax < by) { dd = rad + ax; nx = px < 0 ? -1 : 1; ny = 0; } else { dd = rad + by; nx = 0; ny = py < 0 ? -1 : 1; } }
            if (dd < -0.6) { d[k + 3] = 0; continue; } var t = dd < bez ? 1 - dd / bez : 0, push = st * t * t * bez * 1.3, aa = dd + 0.6; aa = aa > 1 ? 255 : aa * 255;
            var bx = RW + px / M, byy = RH + py / M, pr = push * (1 + DISP), pb = push * (1 - DISP);
            var rim = st * (t * t * t * t) * (ny < 0 ? 70 : 26) + st * 10; /* light on the rim, more on the top edge */
            d[k] = Math.min(255, smp(bx + nx * pr / M, byy + ny * pr / M, 0) * lift + rim); d[k + 1] = Math.min(255, smp(bx + nx * push / M, byy + ny * push / M, 1) * lift + rim); d[k + 2] = Math.min(255, smp(bx + nx * pb / M, byy + ny * pb / M, 2) * lift + rim); d[k + 3] = aa; } }
        X.putImageData(OUT, 0, 0); }
      function step(now) { var dt = Math.min(0.034, Math.max(0.001, (now - (last || now - 16)) / 1000)); last = now; if (stale()) measure();
        if (drag && o.pan) { var E = 26, p = 0, vr = geo.vr; if (o.axis === "y") { if (drag.fy < vr.top + E) p = drag.fy - vr.top - E; else if (drag.fy > vr.bottom - E) p = drag.fy - vr.bottom + E; }
          else { if (drag.fx < vr.left + E) p = drag.fx - vr.left - E; else if (drag.fx > vr.right - E) p = drag.fx - vr.right + E; } if (p) { o.pan(p * 0.22 + (p > 0 ? 1.5 : -1.5)); var nb = near(drag.fx, drag.fy); if (nb && nb !== drag.hb) { drag.hb = nb; buzz(); } until = now + 300; } }
        var gT = drag ? 1 : 0, zT = drag ? (o.lift || 1.03) : 1; G.gv += (240 * (gT - G.g) - 2 * Math.sqrt(240) * 0.95 * G.gv) * dt; G.g += G.gv * dt; if (G.g < 0) G.g = 0;
        G.zv += (430 * (zT - G.z) - 2 * Math.sqrt(430) * 0.8 * G.zv) * dt; G.z += G.zv * dt; /* under-damped: it overshoots and wiggles */
        var t = target(); if (!t) { L.style.opacity = "0"; mark(null); still = Math.abs(G.g) < 0.01; return; } L.style.opacity = "";
        var k = drag ? 900 : 520, c = 2 * Math.sqrt(k) * (drag ? 0.78 : 0.6); still = Math.abs(G.g - gT) < 0.005 && Math.abs(G.gv) < 0.01 && Math.abs(G.z - zT) < 0.002 && Math.abs(G.zv) < 0.01;
        K.forEach(function (q) { if (!on) { s[q] = t[q]; v[q] = 0; return; } var a = k * (t[q] - s[q]) - c * v[q]; v[q] += a * dt; s[q] += v[q] * dt; if (Math.abs(t[q] - s[q]) > 0.3 || Math.abs(v[q]) > 4) still = false; }); on = true;
        var vx = o.axis === "y" ? 0 : v.x, vy = o.axis === "x" ? 0 : v.y, sp = Math.sqrt(vx * vx + vy * vy), st = Math.min(0.06, sp / 9000), hz = Math.abs(vx) >= Math.abs(vy); /* stretched along the way it moves, thinner across */
        var sx = G.z * (hz ? 1 + st : 1 - st * 0.45), sy = G.z * (hz ? 1 - st * 0.45 : 1 + st);
        L.style.width = Math.max(4, s.w).toFixed(1) + "px"; L.style.height = Math.max(4, s.h).toFixed(1) + "px"; L.style.transform = "translate3d(" + (s.x - s.w / 2).toFixed(2) + "px," + (s.y - s.h / 2).toFixed(2) + "px,0)";
        I.style.transform = "scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")"; L.classList.toggle("lift", G.g > 0.35);
        if (G.g > 0.02 && o.glass) { C.style.opacity = Math.min(1, G.g * 1.6).toFixed(3); paint(s.w * sx, s.h * sy, s.x, s.y); C.style.width = "100%"; } else C.style.opacity = "0";
        mark(drag ? drag.hb : (pend && pend.isConnected ? pend : o.cur())); }
      function frame(now) { inF = true; try { step(now); } finally { inF = false; raf = 0; if (drag || now < until || !still) raf = requestAnimationFrame(frame); } } /* one loop only, however often it is kicked */
      function kick(ms) { until = Math.max(until, performance.now() + (ms || 700)); if (!raf && !inF) { last = 0; raf = requestAnimationFrame(frame); } }
      function buzz() { if (navigator.vibrate) try { navigator.vibrate(5); } catch (e) {} }
      var el = o.el || o.host; el.classList.add("mb-lgz"); /* the mouse drag-scroll leaves it to the lens */
      el.addEventListener("pointerdown", function (e) { if (e.button > 0 || (o.skip && o.skip(e))) return; e.stopPropagation(); measure(); var hb = near(e.clientX, e.clientY); if (!hb) return;
        drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, fx: e.clientX, fy: e.clientY, hb: hb, moved: false }; pend = null; try { el.setPointerCapture(e.pointerId); } catch (er) {} el.classList.add("mb-lgon");
        if (!on || hb !== o.cur()) { var f = fin(e.clientX, e.clientY); s.x = f.x; s.y = f.y; s.w = s.h = 14; K.forEach(function (q) { v[q] = 0; }); on = true; G.z = 0.9; G.zv = 0; } /* on another option the glass grows out of the press point */
        kick(); }, true);
      el.addEventListener("pointermove", function (e) { if (!drag || e.pointerId !== drag.id) return; e.stopPropagation(); if (e.cancelable) e.preventDefault(); drag.fx = e.clientX; drag.fy = e.clientY;
        if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) > 6) drag.moved = true; var nb = near(e.clientX, e.clientY); if (nb && nb !== drag.hb) { drag.hb = nb; buzz(); } kick(); }, true);
      function end(e, cancel) { if (!drag || (e && e.pointerId !== drag.id)) return; var d = drag; drag = null; el.classList.remove("mb-lgon"); swal = Date.now() + 450; if (e) e.stopPropagation();
        if (!cancel && d.hb) { pend = d.hb; o.pick(d.hb, d.moved); } kick(900); }
      el.addEventListener("pointerup", function (e) { end(e); }, true); el.addEventListener("pointercancel", function (e) { end(e, true); }, true);
      el.addEventListener("click", function (e) { if (e.isTrusted && Date.now() < swal) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); /* the finger's own click after a pick: already handled */
      return { kick: kick, el: L, busy: function () { return !!drag; }, settle: function () { pend = null; kick(); }, remeasure: function () { geo = null; kick(); } }; }

    /* ---- every timeframe picker (coin view Price / Today, Sentiment Squares, Portfolio, Staking, F&G, the year pickers...) opens as the Bottom Popup Window, not as a
       window under the button; inside it the glass lens picks: press anywhere, slide to the option, let go ---- */
    (function () {
      /* Dami 12-12: the ranges and the years were two columns side by side; now the ranges are glass chips on top, the years tiles below (three per row, the year big, its Bull / Bear / Bridge under it), one lens over all of them */
      function open(pk) { var m = pk.querySelector(".fg-tf-menu, .fg-yr-menu"); if (!m) return false; var cols = [].slice.call(m.querySelectorAll(":scope > .fg-tf-col")); if (!cols.length) cols = [m];
        var w = document.createElement("div"); w.className = "mb-lgp"; var opts = [], secs = 0;
        function mk(x, cls, html) { var b = document.createElement("button"); b.type = "button"; b.className = "mb-lgo " + cls + (x.classList.contains("active") || x.classList.contains("on") ? " active" : ""); b.innerHTML = html; b.disabled = x.disabled; b._src = x; b._html = x.outerHTML; opts.push(b); return b; }
        cols.forEach(function (col) { var bs = [].filter.call(col.children, function (x) { return x.tagName === "BUTTON"; }); if (!bs.length) return;
          var yr = function (x) { return /^\s*\d{4}(?!\d)/.test(x.textContent); }, ys = bs.filter(yr), rs = bs.filter(function (x) { return !yr(x); });
          if (rs.length) { var ch = document.createElement("div"); ch.className = "mb-lgk"; rs.forEach(function (x) { ch.appendChild(mk(x, "mb-lgch", '<span>' + esc(x.textContent.replace(/\s*▾\s*$/, "").trim()) + '</span>')); }); if (secs++) ch.classList.add("mb-lgsep"); w.appendChild(ch); }
          if (ys.length) { var g = document.createElement("div"); g.className = "mb-lgy"; ys.forEach(function (x) { var y = x.textContent.match(/\d{4}/)[0], stn = x.querySelector(".st"), st = stn ? stn.textContent.trim() : (x.textContent.split("·")[1] || "").trim(), sc = /bull/i.test(st) ? "st-bull" : /bear/i.test(st) ? "st-bear" : /bridge/i.test(st) ? "st-bridge" : "";
              g.appendChild(mk(x, "mb-lgyr", '<b>' + y + '</b>' + (st ? '<small class="st ' + sc + '">' + esc(st) + '</small>' : ''))); }); if (secs++) g.classList.add("mb-lgsep"); w.appendChild(g); } });
        if (!opts.length) return false; var done = false;
        /* Dami 12-13: the newest year is the Current Year: one of them chosen, both are lit */
        (function () { var cy = String(new Date().getFullYear()), a = null, b2 = null; opts.forEach(function (x) { var t = x.textContent.trim(); if (/^Current Year$/i.test(t)) a = x; else if (t.indexOf(cy) === 0 && x.classList.contains("mb-lgyr")) b2 = x; });
          if (a && b2 && (a.classList.contains("active") || b2.classList.contains("active"))) { a.classList.add("active"); b2.classList.add("active"); } })();
        /* a tap on a tile lights it in a lighter grey, the window closes by itself. Dami 12-13: or slide the thumb over the tiles: the one under it lights up softly, letting go picks it */
        function go(b) { if (!b || b.disabled || done) return; done = true; opts.forEach(function (x) { x.classList.toggle("active", x === b); x.classList.remove("mb-hl"); }); b.classList.add("mb-tap"); var src = b._src;
          if (!src.isConnected) src = [].filter.call(document.querySelectorAll(".fg-tf-menu button, .fg-yr-menu button"), function (x) { return x.outerHTML === b._html; })[0];
          if (navigator.vibrate) try { navigator.vibrate(6); } catch (er) {} setTimeout(function () { BS.close(); if (src) src.click(); }, 190); }
        var sw = null; function under(x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest && el.closest(".mb-lgo"); return t && w.contains(t) && !t.disabled ? t : null; }
        function lit(t) { if (sw.t === t) return; if (sw.t) sw.t.classList.remove("mb-hl"); sw.t = t; if (t) { t.classList.add("mb-hl"); if (sw.moved && navigator.vibrate) try { navigator.vibrate(4); } catch (er) {} } }
        w.addEventListener("pointerdown", function (e) { if (e.button > 0 || done) return; sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: null, moved: false }; try { w.setPointerCapture(e.pointerId); } catch (er) {} lit(under(e.clientX, e.clientY)); });
        w.addEventListener("pointermove", function (e) { if (!sw || e.pointerId !== sw.id) return; if (Math.abs(e.clientX - sw.x) + Math.abs(e.clientY - sw.y) > 6) sw.moved = true; lit(under(e.clientX, e.clientY)); });
        w.addEventListener("pointerup", function (e) { if (!sw || e.pointerId !== sw.id) return; var t = sw.t; sw = null; go(t); });
        w.addEventListener("pointercancel", function () { if (!sw) return; if (sw.t) sw.t.classList.remove("mb-hl"); sw = null; });
        w.addEventListener("click", function (e) { e.preventDefault(); }); /* picked on the finger's lift already */
        BS.open(w, { home: park, cls: "mb-bs-lgp", max: 0.88, onClose: function () { setTimeout(function () { if (!BS.is(w)) w.remove(); }, 600); } });
        requestAnimationFrame(function () { var a = opts.filter(function (b) { return b.classList.contains("active"); })[0]; if (a) { var r = a.getBoundingClientRect(), sr = BS.slot.getBoundingClientRect(); if (r.bottom > sr.bottom - 10) BS.slot.scrollTop += r.bottom - sr.bottom + 40; } });
        return true; }
      document.addEventListener("click", function (e) { if (!H.classList.contains("mob")) return; var bt = e.target.closest && e.target.closest(".fg-yr-btn"); if (!bt) return; var pk = bt.parentNode; if (!pk || !pk.classList.contains("fg-yr-pick")) return;
        if (document.body.classList.contains("tt-on")) return; e.preventDefault(); e.stopImmediatePropagation(); bt.classList.remove("mb-hov"); pk.classList.remove("mb-hov"); if (bt.blur) bt.blur(); open(pk); }, true);
    })();

    /* ---- Dami 12-13: a picker standing on the newest year says "Current Year" (that is what it is, and it moves on by itself each new year) ---- */
    (function () { var raf = 0; function fix() { raf = 0; var cy = String(new Date().getFullYear());
        $$(".fg-yr-pick > .fg-yr-btn").forEach(function (bt) { var m = bt.parentNode.querySelector(".fg-tf-menu, .fg-yr-menu"); if (!m) return; var has = [].some.call(m.querySelectorAll("button"), function (x) { return /^\s*Current Year\s*$/.test(x.textContent); }); if (!has) return;
          var t = bt.textContent.replace(/\s*▾\s*$/, "").trim(); if (t.indexOf(cy) === 0 && t !== "Current Year") bt.textContent = "Current Year ▾"; }); }
      new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(fix); }).observe(document.body, { childList: true, subtree: true }); fix(); })();

    /* ---- Dami 12-13: the Past Years filter (Bull / Bear / Bridge / All, Fear & Greed and BTC|ETH Ratio): slide between them with the lens, let go = that one ---- */
    (function () { var raf = 0; function arm() { raf = 0; $$(".fg-annual-head .fg-timeframes").forEach(function (row) { if (row._lg || !row.querySelector("button")) return; row.classList.add("mb-pyf");
          row._lg = mbLens({ host: row, el: row, view: row, axis: "x", cls: "mb-lg-sq", radius: 8, items: function () { return $$("button", row); }, cur: function () { return $("button.active", row); },
            size: function (t) { t.w += 2; t.h += 2; }, pick: function (b) { if (!b.classList.contains("active")) b.click(); } }); row._lg.kick(); }); }
      new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(arm); }).observe(document.body, { childList: true, subtree: true }); arm(); })();

    /* ---- Dami 12-13: what opens below (a year in Past Years, a year of the BTC|ETH Ratio, Look for Individual Events...) slides open and closed, slow at the start, faster, slow at the end; never a jump ---- */
    function mbGrow(el, h0, ghost) { if (!el || !el.isConnected) return; var h1 = el.offsetHeight; if (Math.abs(h1 - h0) < 2) return; clearTimeout(el._mbG); if (el._mbGh) el._mbGh.remove();
      var bs = el.style.boxSizing, ov = el.style.overflow; if (ghost && h1 < h0) { var g = document.createElement("div"); g.className = "mb-ghost"; g.appendChild(ghost); el.appendChild(g); el._mbGh = g; }
      el.style.boxSizing = "border-box"; el.style.overflow = "hidden"; el.style.transition = "none"; el.style.height = h0 + "px"; void el.offsetHeight;
      el.style.transition = "height .42s cubic-bezier(.45,0,.25,1)"; el.style.height = h1 + "px"; if (h1 > h0) el.classList.add("mb-grow-in");
      el._mbG = setTimeout(function () { el.style.transition = ""; el.style.height = ""; el.style.overflow = ov; el.style.boxSizing = bs; el.classList.remove("mb-grow-in"); if (el._mbGh) { el._mbGh.remove(); el._mbGh = null; } }, 450); }
    /* ---- Dami 12-18: nothing pops in anymore. Every block, card, list row or window that newly appears (Show Block Data, Usage Tips, a day's events,
       export windows, picker rows...) glides in: in the page it opens up from 0 height while fading in (what is below slides down), floating windows fade and rise.
       Re-renders are not new: a node whose kind (tag + classes without state words) left within 0.8 s is the same thing drawn again; a node moved by the page is skipped.
       If a block is drawn again while it is still opening, the new one carries on where the old one was, so data arriving never cuts the glide. ---- */
    (function () { if (!window.MutationObserver || !Element.prototype.animate) return; var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduce) return;
      var GONE = new WeakSet(), LEFT = {}, live = false, DUR = 420, EASE = "cubic-bezier(.22,1,.36,1)", T0 = performance.now();
      var STATE = /^(on|off|sel|active|open|opened|dim|hit|past|today|current|expanded|collapsed|upcoming|fut|l\d|ed|show|shown|hide|cur|done|busy|load|loading|err|up|down|pos|neg|fl|flat|bull|bear|bridge|first|last|empty|full|ok|wait|new|man|disabled|picking|side|atlas)$|^(mb-|is-|ph-|has-)/;
      var SKIP = "canvas, svg, iframe, video, script, style, link, br, option, #cs-chart, .mb-tp, #mb-park, .mb-ghost, .html2canvas-container, #mb-pgd, #mb-bar, #mb-dots, #gate, .mb-tpov, .mb-stkov, #mb-toast, #mb-xtoast, .mb-hdot, .tok-shot, .snx, .pf-sh-img *";
      function sig(n) { var c = typeof n.className === "string" ? n.className.trim().split(/\s+/).filter(function (k) { return k && !STATE.test(k); }).sort().join(".") : ""; return n.tagName + (n.id ? "#" + n.id : "") + "." + c; }
      function running(el) { for (var a = el; a && a !== document.body; a = a.parentElement) { var an = a.getAnimations ? a.getAnimations() : []; for (var i = 0; i < an.length; i++) if (an[i].playState === "running") return true; } return false; }
      function pop(el, from) { var r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 24 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
        var cs = getComputedStyle(el); if (cs.visibility === "hidden" || /^(inline|contents|table-row|table-cell)$/.test(cs.display) || +cs.opacity === 0) return; if (!from && running(el)) return;
        var fixed = /fixed|absolute|sticky/.test(cs.position), par = el.parentElement, pcs = par && getComputedStyle(par), row = pcs && ((/flex/.test(pcs.display) && !/column/.test(pcs.flexDirection)) || /grid/.test(pcs.display) && pcs.gridTemplateColumns.split(" ").length > 1);
        var k0, k1; if (fixed || row || r.height > innerHeight * 2.5) { k0 = { opacity: 0, translate: fixed ? "0 14px" : "0 6px", scale: fixed ? ".97" : ".985" }; k1 = { opacity: 1, translate: "0 0", scale: "1" }; }
        else { var P = ["height", "paddingTop", "paddingBottom", "marginTop", "marginBottom", "borderTopWidth", "borderBottomWidth"]; k0 = { opacity: 0, overflow: "hidden" }; k1 = { opacity: 1, overflow: "hidden" }; P.forEach(function (q) { k0[q] = "0px"; k1[q] = cs[q]; }); }
        var dur = fixed ? 300 : DUR, a = el.animate([k0, k1], { duration: dur, easing: EASE }); if (from) try { a.currentTime = Math.min(dur - 1, from); } catch (e) {}
        el._mbPopA = a; el._mbPopT = performance.now() - (from || 0); a.onfinish = a.oncancel = function () { if (el._mbPopA === a) el._mbPopA = null; }; }
      function skip(n) { return n.nodeType !== 1 || (n.matches && n.matches(SKIP)) || (n.closest && n.closest(SKIP)); }
      new MutationObserver(function (ms) { if (!live) return; var now = performance.now(), rem = {}, cand = [];
        ms.forEach(function (m) { if (m.type === "childList") m.removedNodes.forEach(function (n) { if (n.nodeType !== 1) return; GONE.add(n); var mark = function (x) { var k = sig(x); LEFT[k] = now; if (x._mbPopA && x._mbPopA.playState === "running") rem[k] = now - x._mbPopT; };
          mark(n); if (n.children.length < 400) [].forEach.call(n.querySelectorAll("*"), mark); }); });
        ms.forEach(function (m) { if (m.type === "childList") m.addedNodes.forEach(function (n) { cand.push(n); }); else if (m.attributeName === "hidden" && !m.target.hidden && m.oldValue !== null) cand.push(m.target); });
        var seen = new Set(); cand.forEach(function walk(n, top) { if (n.nodeType !== 1 || seen.has(n) || !n.isConnected || skip(n)) return; seen.add(n); if (GONE.has(n) && top !== false) return; /* moved, not new */
          var k = sig(n); if (k in rem) { pop(n, rem[k]); return; } if (now - (LEFT[k] || -1e9) < 800) { if (n.children.length < 60) [].forEach.call(n.children, function (c) { walk(c, false); }); return; }
          for (var a = n.parentElement; a; a = a.parentElement) if (seen.has(a) && a._mbPopA) return; pop(n); }); }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ["hidden"] });
      setTimeout(function () { live = true; }, 1500); /* the first build of the page comes up as it is */
      setInterval(function () { var t = performance.now(); for (var k in LEFT) if (t - LEFT[k] > 5000) delete LEFT[k]; }, 5000); })();
    (function () { var IT = [[".fg-py-head[data-fgy]", ".fg-py", "data-fgy", true], [".rt-pyc[data-rt-year]", ".rt-pyc", "data-rt-year", false], [".roadmap-fold[data-rm]", null, "data-rm", true]];
      document.addEventListener("click", function (e) { if (!e.target.closest) return; for (var k = 0; k < IT.length; k++) { var q = IT[k], hit = e.target.closest(q[0]); if (!hit) continue;
          var item = q[1] ? hit.closest(q[1]) : hit.parentNode; if (!item) return; var key = hit.getAttribute(q[2]), h0 = item.offsetHeight, old = item.cloneNode(true), kids = [].map.call(item.children, function (c) { return c.className; });
          setTimeout(function () { requestAnimationFrame(function () { var h2 = null; [].some.call(document.querySelectorAll(q[0]), function (x) { if (x.getAttribute(q[2]) === key && x.offsetParent) { h2 = x; return true; } return false; }); if (!h2) return;
            var it2 = q[1] ? h2.closest(q[1]) : h2.parentNode, gh = document.createElement("div"); [].forEach.call(old.children, function (c, i) { if (!it2.querySelector(":scope > ." + String(c.className).trim().split(/\s+/)[0])) gh.appendChild(c.cloneNode(true)); }); /* what was open and is gone: shown while it closes */
            mbGrow(it2, h0, gh.childNodes.length ? gh : null); }); }, 0); return; } }, true); })();
    /* ---- Dami 12-12: while "Loading chart…" shows, the coin card keeps the height of the loaded card, so nothing under or above it moves ---- */
    (function () { var pc = document.getElementById("pinned-container"); if (!pc) return; var busy = false, KEY = "coinatlas-mb-cardh", sz = function () { return innerWidth + "x" + innerHeight; }, mem = {}; try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} var rec = mem[sz()] || 0; /* remembered per screen size, so even the very first load keeps it */
      function fix() { if (busy) return; busy = true; try { var card = pc.querySelector(".pinned-card"); if (!card) return; var em = card.querySelector(":scope > .empty");
          if (!em) { if (card.querySelector(":scope > .chart-hit-area")) { var h = card.offsetHeight; if (h > 120 && h !== rec) { rec = h; mem[sz()] = h; try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} } } return; }
          if (!rec || em._mbFix === rec) return; em.style.height = ""; var d = rec - card.offsetHeight; em.style.height = Math.max(120, em.offsetHeight + d) + "px"; em._mbFix = rec; } finally { busy = false; } }
      new MutationObserver(function () { requestAnimationFrame(fix); }).observe(pc, { childList: true, subtree: true }); window.addEventListener("resize", function () { rec = mem[sz()] || 0; }); })();
    /* ---- the switches (Dami 12-12): the knob can be pushed left or right with the thumb; it swells into clear glass while it is held, and settles white where you let go ---- */
    (function () { var tg = null, KN = 16;
      function geo(t) { var w = t.clientWidth, k = t.querySelector("span"); return { min: 2, max: Math.max(2, w - (k ? k.offsetWidth : KN) - 2), k: k }; }
      window.addEventListener("pointerdown", function (e) { if (!H.classList.contains("mob") || e.button > 0) return; var t = e.target.closest && e.target.closest(".toggle"); if (!t || t.disabled) return; var g = geo(t); if (!g.k) return;
        var onNow = t.getAttribute("aria-checked") === "true"; tg = { t: t, g: g, id: e.pointerId, x0: e.clientX, p0: onNow ? g.max : g.min, on: onNow, moved: false, pos: onNow ? g.max : g.min }; t.classList.add("mb-tgd"); t.style.setProperty("--tp", onNow ? 1 : 0); try { t.setPointerCapture(e.pointerId); } catch (er) {} }, true);
      window.addEventListener("pointermove", function (e) { if (!tg || e.pointerId !== tg.id) return; var dx = e.clientX - tg.x0; if (!tg.moved && Math.abs(dx) < 4) return; tg.moved = true; e.stopPropagation(); if (e.cancelable) e.preventDefault();
        var g = tg.g, p = Math.max(g.min - 3, Math.min(g.max + 3, tg.p0 + dx)); tg.pos = p; g.k.style.transition = "none"; g.k.style.left = p + "px"; tg.t.style.setProperty("--tp", Math.max(0, Math.min(1, (p - g.min) / (g.max - g.min))).toFixed(3)); }, true);
      function end(e, cancel) { if (!tg || (e && e.pointerId !== tg.id)) return; var d = tg; tg = null; d.g.k.style.transition = ""; d.g.k.style.left = ""; d.t.classList.remove("mb-tgd"); d.t.style.removeProperty("--tp");
        if (!d.moved || cancel) return; e.stopPropagation(); var want = d.pos > (d.g.min + d.g.max) / 2; d.t._mbSw = Date.now() + 450; if (want !== d.on) d.t.click(); }
      window.addEventListener("pointerup", function (e) { end(e); }, true); window.addEventListener("pointercancel", function (e) { end(e, true); }, true);
      window.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest(".toggle"); if (t && e.isTrusted && t._mbSw && Date.now() < t._mbSw) { t._mbSw = 0; e.stopImmediatePropagation(); e.preventDefault(); } }, true); /* a slide already decided it */
    })();

    /* ---- the Portfolio Manager export in the Mobile Format (Dami 12-12): tall, 400 wide; head as everywhere (logo + CoinAtlas, under it the title centred);
       the same four numbers, assets, allocation and all-time chart as the tab, Uncensored / Light Censor / Full Censor as before ---- */
    pfDrawShare = function (cz, ser, logos, brand, noLogos) { /* on the phone always this format (the wide one stays the desktop's) */
      var C = { bg: pfCss("--bg"), pop: pfCss("--pop"), fg: pfCss("--fg"), mu: pfCss("--muted"), line: pfCss("--line"), up: pfCss("--up"), dn: pfCss("--down"), st: pfCss("--stable-blue") };
      var F = getComputedStyle(document.body).fontFamily || "sans-serif", rows = pfRows().sort(function (a, b) { return b.val - a.val; });
      var pcz = function (v) { return cz === 2 ? (v >= 0 ? "+" : "−") + "••.••%" : pct(v); };
      var M = "$•••••", W = 400, P = 16, IW = W - 2 * P, RH = 54, pie = pfPieSlices(rows), HEAD = 104;
      var hTop = 2 * 72 + 12, hRows = 30 + rows.length * RH, hPie = pie ? 46 + 190 + pie.sl.length * 26 - 4 : 0, hCh = ser ? 232 : 0;
      var H = HEAD + hTop + 16 + hRows + 16 + (hPie ? hPie + 16 : 0) + (hCh ? hCh + 16 : 0) + 40;
      var cv = document.createElement("canvas"), S = 3; cv.width = W * S; cv.height = H * S;
      var g = cv.getContext("2d"); g.scale(S, S);
      var font = function (w, sz) { g.font = w + " " + sz + "px " + F; }, txt = function (t, x, y, col, al) { g.fillStyle = col; g.textAlign = al || "left"; g.fillText(t, x, y); };
      var fit = function (t, w) { t = String(t); if (g.measureText(t).width <= w) return t; while (t.length > 1 && g.measureText(t + "…").width > w) t = t.slice(0, -1); return t + "…"; };
      var rr = function (x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
      var card = function (y, h) { rr(P, y, IW, h, 12); g.fillStyle = C.bg; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); };
      g.fillStyle = C.pop; g.fillRect(0, 0, W, H); g.textBaseline = "alphabetic";
      /* the head: logo + CoinAtlas, the title centred below, then the date */
      font("700", 21); var tw = g.measureText("CoinAtlas").width, x0 = (W - tw - 34) / 2; if (brand) g.drawImage(brand, x0, 22, 26, 26); txt("CoinAtlas", x0 + 34, 43, C.fg);
      font("600", 16); txt("Portfolio Manager", W / 2, 68, "rgba(232,226,218,.85)", "center");
      font("400", 11); txt(new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }) + (cz === 2 ? " · amounts, Average Prices and gains hidden" : cz ? " · amounts hidden" : ""), W / 2, 88, C.mu, "center");
      var y = HEAD;
      /* the four numbers, two by two */
      var total = 0, cost = 0, worth = 0, n = 0, st = 0, sn = 0;
      rows.forEach(function (r) { total += r.val; if (STABLECOINS.indexOf(String(r.c.symbol).toUpperCase()) > -1) { st += r.val; sn++; } var a = pfAvgOf(r.h.sym); if (a > 0) { cost += a * r.amt; worth += r.val; n++; } });
      var ok = cost > 0, gn = worth - cost, bw = (IW - 12) / 2;
      [["Total Balance", cz ? M : price(total), rows.length + " asset" + (rows.length === 1 ? "" : "s"), C.fg, C.mu],
       ["Stablecoins", sn ? (cz ? M : price(st)) : "–", sn ? (total > 0 ? (st / total * 100).toFixed(1) + "% · " : "") + sn + " coin" + (sn === 1 ? "" : "s") : "none held", C.st, C.mu],
       ["Average Cost", ok ? (cz ? M : price(cost)) : "–", ok ? n + " with a cost set" : "", C.fg, C.mu],
       ["Profit / Loss", ok ? pcz(gn / cost * 100) : "–", ok ? (cz ? "" : priceSigned(gn)) : "", ok ? (gn >= 0 ? C.up : C.dn) : C.fg, ok ? (gn >= 0 ? C.up : C.dn) : C.mu]].forEach(function (b, i) {
        var bx = P + (i % 2) * (bw + 12), by = y + Math.floor(i / 2) * 84; rr(bx, by, bw, 72, 12); g.fillStyle = C.bg; g.fill(); g.strokeStyle = C.line; g.stroke();
        font("600", 9.5); txt(b[0].toUpperCase(), bx + 12, by + 20, C.mu); font("700", 18); txt(fit(b[1], bw - 24), bx + 12, by + 45, b[3]); font("400", 10.5); txt(fit(b[2], bw - 24), bx + 12, by + 62, b[4]); });
      y += hTop + 16;
      /* the assets */
      card(y, hRows); font("600", 9.5); txt("ASSET", P + 12, y + 20, C.mu); txt("PRICE · AVERAGE COST", W - P - 12, y + 20, C.mu, "right"); var yr0 = y + 30;
      rows.forEach(function (r, i) { var ry = yr0 + i * RH, cyy = ry + RH / 2; if (i) { g.fillStyle = C.line; g.fillRect(P + 10, ry, IW - 20, 1); }
        var im = !noLogos && logos[r.h.sym]; g.save(); g.beginPath(); g.arc(P + 26, cyy, 13, 0, Math.PI * 2); g.closePath(); g.clip();
        if (im) g.drawImage(im, P + 13, cyy - 13, 26, 26); else { g.fillStyle = C.line; g.fillRect(P + 13, cyy - 13, 26, 26); font("700", 12); g.textBaseline = "middle"; txt(String(r.c.symbol[0] || "?").toUpperCase(), P + 26, cyy + 1, C.fg, "center"); g.textBaseline = "alphabetic"; }
        g.restore();
        var sy = String(r.c.symbol).toUpperCase(), lw = 186; font("600", 13); var nm = fit(r.c.name, lw - 40); txt(nm, P + 46, cyy - 3, C.fg); var nw = g.measureText(nm).width; font("400", 11); txt(fit(sy, lw - nw - 6), P + 51 + nw, cyy - 3, C.mu);
        font("400", 11); txt(fit((cz ? "•••" : pfAmt(r.amt)) + " · " + (cz ? M : price(r.val)), lw), P + 46, cyy + 14, C.mu);
        font("600", 13); txt(price(r.c.current_price), W - P - 12, cyy - 3, C.fg, "right"); var a = pfAvgOf(r.h.sym); font("400", 11);
        if (pfStable(r.h.sym)) txt("Stablecoin", W - P - 12, cyy + 14, C.st, "right");
        else if (a > 0) { var ch = (r.c.current_price - a) / a * 100; txt(fit((cz === 2 ? "$•••••" : price5(a)) + " · " + pcz(ch), 140), W - P - 12, cyy + 14, ch >= 0 ? C.up : C.dn, "right"); }
        else txt("–", W - P - 12, cyy + 14, C.mu, "right"); });
      y += hRows + 16;
      /* the allocation: the ring, the list under it */
      if (pie) { card(y, hPie); font("600", 9.5); txt("ALLOCATION", P + 12, y + 22, C.mu);
        var cx = W / 2, cyp = y + 46 + 88, R = 86, r0 = 56, a0 = -Math.PI / 2;
        pie.sl.forEach(function (x) { var a1 = a0 + x.p * Math.PI * 2; g.beginPath(); g.arc(cx, cyp, R, a0, a1); g.arc(cx, cyp, r0, a1, a0, true); g.closePath(); g.fillStyle = x.col; g.fill(); g.strokeStyle = C.bg; g.lineWidth = 2; g.stroke(); a0 = a1; });
        font("600", 9.5); txt("TOTAL", cx, cyp - 6, C.mu, "center"); font("700", 15); txt(cz ? M : price(pie.tot), cx, cyp + 14, C.fg, "center");
        var ly = y + 46 + 190; pie.sl.forEach(function (x, i) { var yy = ly + i * 26; rr(P + 14, yy - 10, 11, 11, 3); g.fillStyle = x.col; g.fill();
          font("600", 12); txt(fit(x.sym, 80), P + 32, yy, C.fg); font("400", 11); txt(fit(x.name, 110), P + 118, yy, C.mu);
          font("700", 12); txt((x.p * 100).toFixed(1) + "%", W - P - 96, yy, C.fg, "right"); font("400", 12); txt(cz ? M : price(x.val), W - P - 12, yy, C.mu, "right"); });
        y += hPie + 16; }
      /* the all-time chart */
      if (ser) { var v = ser.d.v, T = ser.d.times, i0 = 0; while (i0 < v.length - 1 && !(v[i0] > 0)) i0++; v = v.slice(i0); T = T.slice(i0);
        card(y, hCh); font("600", 9.5); txt("TOTAL BALANCE · ALL TIME", P + 12, y + 22, C.mu);
        var gnow = pfGainNow("TOTAL"), chg = gnow ? gnow.pct : 0;
        if (gnow) { font("700", 12); txt(pcz(chg) + (cz ? "" : " [" + priceSigned(gnow.abs) + "]"), W - P - 12, y + 22, chg >= 0 ? C.up : C.dn, "right"); }
        if (ser.missing) { font("400", 10); txt(ser.missing + " asset" + (ser.missing === 1 ? "" : "s") + " without price history left out", P + 12, y + 38, C.mu); }
        var X0 = P + (cz ? 12 : 58), X1 = W - P - 12, Y0 = y + 48, Y1 = y + hCh - 30, mn = Math.min.apply(null, v), mx = Math.max.apply(null, v); if (mx === mn) mx = mn + 1;
        var X = function (i) { return X0 + (X1 - X0) * i / Math.max(1, v.length - 1); }, Y = function (q) { return Y1 - (Y1 - Y0) * (q - mn) / (mx - mn); };
        font("400", 10); g.strokeStyle = C.line; g.lineWidth = 1;
        for (var k = 0; k <= 4; k++) { var q = mn + (mx - mn) * k / 4, yy = Y(q); g.beginPath(); g.moveTo(X0, yy); g.lineTo(X1, yy); g.stroke(); if (!cz) { g.textBaseline = "middle"; txt(q >= 1e6 ? "$" + (q / 1e6).toFixed(2) + "M" : q >= 1e4 ? "$" + (q / 1e3).toFixed(1) + "K" : price(q), X0 - 6, yy, C.mu, "right"); g.textBaseline = "alphabetic"; } }
        var col = chg >= 0 ? C.up : C.dn, gr = g.createLinearGradient(0, Y0, 0, Y1); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)");
        g.beginPath(); v.forEach(function (q, i) { if (i) g.lineTo(X(i), Y(q)); else g.moveTo(X(i), Y(q)); }); g.lineTo(X(v.length - 1), Y1); g.lineTo(X(0), Y1); g.closePath(); g.globalAlpha = 0.18; g.fillStyle = gr; g.fill(); g.globalAlpha = 1;
        g.beginPath(); v.forEach(function (q, i) { if (i) g.lineTo(X(i), Y(q)); else g.moveTo(X(i), Y(q)); }); g.strokeStyle = col; g.lineWidth = 1.8; g.lineJoin = "round"; g.stroke();
        var fy = new Date(T[0]).getUTCFullYear(), ly2 = new Date(T[T.length - 1]).getUTCFullYear(), stp = Math.max(1, Math.ceil((ly2 - fy + 1) / 4)); font("400", 10);
        for (var yr = fy + 1; yr <= ly2; yr += stp) { var t = Date.UTC(yr, 0, 1), ix = 0; while (ix < T.length - 1 && T[ix] < t) ix++; txt(String(yr), X(ix), Y1 + 18, C.mu, "center"); }
        y += hCh + 16; }
      font("400", 10); txt("Prices and amounts as of the moment of export.", W / 2, H - 18, C.mu, "center");
      return cv; };

    /* ---- Time Travel jump (Dami 12-10): calmer and slower. No clock: the date counts back in gold in the middle, then the tone spreads over the page
       as a slow, uneven golden blob that grows from the middle and bulges out a little here and there (never a perfect circle) ---- */
    var TTC = { gold: "224,176,79", sepia: "214,170,120", live: "236,236,232" };
    var ttEase = function (x) { return -(Math.cos(Math.PI * x) - 1) / 2; };
    function ttBlobPath(R, cx, cy, w, t) { /* a closed smooth blob: radius R times a few slow waves plus one bulge that breaks out */
      var n = 40, P = [];
      for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI, f = 1, da = Math.atan2(Math.sin(a - w.ba), Math.cos(a - w.ba));
        for (var k = 0; k < w.h.length; k++) f += w.h[k][1] * w.amp * Math.sin(w.h[k][0] * a + w.h[k][2] + t * w.h[k][3]);
        f += w.bb * w.amp * Math.exp(-da * da / 0.35);
        P.push([cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]); }
      var d = "M" + P[0][0].toFixed(1) + " " + P[0][1].toFixed(1);
      for (var j = 0; j < n; j++) { var p0 = P[(j - 1 + n) % n], p1 = P[j], p2 = P[(j + 1) % n], p3 = P[(j + 2) % n]; /* Catmull-Rom as cubic Béziers: no corners */
        d += "C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1); }
      return d + "Z";
    }
    function ttWaves() { var r = Math.random, h = [[2, .07], [3, .055], [4, .035], [5, .025]].map(function (q) { return [q[0], q[1], r() * 6.3, (r() - .5) * 1.6]; });
      return { h: h, ba: r() * 6.3, bb: .16 + r() * .08, amp: 1 }; }
    function ttReveal2(toPast, after) {
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, f = TT_FILT[ttTone()];
      if (reduce) { after(); return; }
      var W = innerWidth, Hh = innerHeight, cx = W / 2, cy = Hh / 2, col = TTC[toPast ? ttTone() : "live"], w = ttWaves();
      var veil = document.createElement("div"); veil.className = "tt-veil"; if (toPast) veil.style.webkitBackdropFilter = veil.style.backdropFilter = f; /* back to live the tone fades on the page itself, a second veil would double it */
      var NS = "http://www.w3.org/2000/svg", sv = document.createElementNS(NS, "svg"), lines = [[34, .06], [16, .13], [6, .26], [1.6, .85]].map(function (q) {
        var p = document.createElementNS(NS, "path"); p.setAttribute("fill", "none"); p.setAttribute("stroke", "rgba(" + col + "," + q[1] + ")"); p.setAttribute("stroke-width", q[0]); p.setAttribute("stroke-linejoin", "round"); sv.appendChild(p); return p; });
      var wash = document.createElementNS(NS, "path"); wash.setAttribute("fill", "rgba(" + TTC[ttTone()] + ",.085)"); wash.setAttribute("fill-rule", "evenodd"); sv.insertBefore(wash, sv.firstChild); if (toPast) lines.push(wash); /* back to live: the wash stays OUTSIDE the clear blob and fades with it */ /* a faint golden wash inside, so the page is seen turning gold */
      sv.setAttribute("class", "mb-tt-edge"); sv.setAttribute("viewBox", "0 0 " + W + " " + Hh);
      document.body.appendChild(veil); document.body.appendChild(sv);
      if (!toPast) { document.body.classList.add("mb-tt-leave"); after(); } /* back to live: the tone itself fades out (filter transition) while the clear blob grows (Dami 12-11: no hard cut to grey) */
      var minF = 1 - .07 - .055 - .035 - .025, maxR = (Math.hypot(W, Hh) / 2 + 60) / minF, dur = 2800, t0 = performance.now();
      (function step(now) {
        var x = Math.min(1, (now - t0) / dur), e = ttEase(x), R = Math.max(1, maxR * e), ts = (now - t0) / 1000;
        w.amp = 1 - .45 * e; /* uneven at first, calmer as it fills the screen */
        var d = ttBlobPath(R, cx, cy, w, ts), cp = toPast ? 'path("' + d + '")' : 'path(evenodd, "M-10 -10H' + (W + 10) + "V" + (Hh + 10) + "H-10Z" + d + '")';
        veil.style.webkitClipPath = veil.style.clipPath = cp;
        lines.forEach(function (p) { p.setAttribute("d", d); }); if (!toPast) wash.setAttribute("d", "M-10 -10H" + (W + 10) + "V" + (Hh + 10) + "H-10Z" + d);
        sv.style.opacity = String(x < .12 ? x / .12 : x > .7 ? Math.max(0, (1 - x) / .3) : 1);
        if (x < 1) { requestAnimationFrame(step); return; }
        if (toPast) after(); requestAnimationFrame(function () { veil.remove(); sv.remove(); }); setTimeout(function () { if (!document.body.classList.contains("tt-on")) document.body.classList.remove("mb-tt-leave"); }, 200);
      })(t0);
    }
    function ttWarp2(from, to, done) { /* the date in gold counts slowly to the day; then it stays a moment while the tone spreads under it, and fades */
      var ov = document.createElement("div"); ov.className = "tt-warp mb-ttw"; ov.innerHTML = '<div class="tt-warp-in"><div class="tt-warp-d"></div><div class="tt-warp-s">' + (to ? "Traveling back in time" : "Back to Live") + '</div></div>';
      document.body.appendChild(ov);
      var d = ov.querySelector(".tt-warp-d"), a = Date.parse(from + "T00:00:00Z"), b = Date.parse((to || new Date().toISOString().slice(0, 10)) + "T00:00:00Z");
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, days = Math.abs(b - a) / 864e5, dur = reduce ? 1 : Math.min(2600, 1500 + days * 60), t0 = performance.now();
      var fmt = function (t) { return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); };
      d.textContent = fmt(a); requestAnimationFrame(function () { ov.classList.add("on"); });
      (function step(now) {
        var x = Math.min(1, (now - t0) / dur), e = ttEase(x);
        d.textContent = fmt(Math.round((a + (b - a) * e) / 864e5) * 864e5);
        if (x < 1) { requestAnimationFrame(step); return; }
        ov.classList.add("land");
        setTimeout(function () { try { done(); } catch (err) { console.error(err); } /* whatever happens, the overlay always goes away */
          ov.classList.add("out"); setTimeout(function () { ov.remove(); }, 1200); }, reduce ? 0 : 380);
      })(t0);
    }
    ttWarp = ttWarp2; ttReveal = ttReveal2;

    /* ---- Time Travel: the clock in the bar opens it in the sheet; a picked day closes it, so the jump is seen ---- */
    var ttB = document.getElementById("tt-btn"), ttC = document.getElementById("tt-container");
    function ttSheet(on) { if (!ttB || !ttC) return; if (!on) { if (BS.is(ttC)) BS.close(); return; }
      if (!ttB.classList.contains("active")) ttB.click(); BS.open(ttC, { home: park, btn: $("#mb-ttb"), cls: "mb-bs-tt", max: 0.88, /* the exception: Time Travel opens to its whole calendar, nothing comes below it */ onClose: function () { if (ttB.classList.contains("active")) ttB.click(); } }); }
    $("#mb-ttb").onclick = function () { sheet(null); ttSheet(!BS.is(ttC)); };
    if (ttC) { park.appendChild(ttC); new MutationObserver(function () { if (BS.is(ttC)) { if (ttC.parentNode !== BS.slot) BS.slot.appendChild(ttC); } else if (ttC.parentNode !== park) park.appendChild(ttC); }).observe(col, { childList: true }); /* the desktop sorts its windows into the Landing Area: Time Travel stays in its sheet */
      ttC.addEventListener("click", function (e) { if (e.target.closest("[data-tt-go], [data-tt-live], .tt-cal-g button")) setTimeout(function () { ttSheet(false); }, 120); }); }
    /* Dami 12-18: the quick picks are only "today, one year ago" and "today, four years ago" (same calendar day, 29 Feb -> 28 Feb); a day that was not recorded stays greyed out */
    if (ttC) { var ttQ = function () { var q = ttC.querySelector(".tt-quick:not(.mb-ttq)"); if (!q) return; q.classList.add("mb-ttq");
        var n = new Date(), back = function (y) { var Y = n.getFullYear() - y, M = n.getMonth(), D = Math.min(n.getDate(), new Date(Y, M + 1, 0).getDate()); return Y + "-" + ("0" + (M + 1)).slice(-2) + "-" + ("0" + D).slice(-2); };
        q.innerHTML = [["1 Year Ago Today", back(1)], ["4 Years Ago Today", back(4)]].map(function (x) { var ok = snapDays && snapDays[x[1]]; return '<button type="button" class="gear" ' + (ok ? 'data-tt-go="' + x[1] + '"' : 'disabled title="Not recorded yet"') + '>' + x[0] + '</button>'; }).join(""); };
      new MutationObserver(ttQ).observe(ttC, { childList: true, subtree: true }); ttQ(); }

    /* ---- Calendar: the halvings the desktop list does not have yet (Bitcoin SV, Horizen, Bittensor), shown when the coin is in the Top 200 ---- */
    if (typeof CAL_HALV !== "undefined") { [{ sym: "BSV", d: "2028-04-15", blk: 1050000, from: "3.125", to: "1.5625", url: "https://www.asicminervalue.com/halving" },
        { sym: "ZEN", d: "2028-12-01", blk: 2520000, from: "3.125", to: "1.5625", url: "https://www.asicminervalue.com/halving" },
        { sym: "TAO", d: "2029-12-14", blk: null, from: null, to: null, url: "https://docs.taostats.io/docs/halving", note: "At 15.75 million TAO issued the emission halves from 0.5 to 0.25 TAO per block. The day is an estimate, about four years after the first halving in December 2025; recycled TAO can move it." }]
        .forEach(function (x) { if (!CAL_HALV.some(function (y) { return y.sym === x.sym; })) CAL_HALV.push(x); });
      CAL_HALV.sort(function (a, b) { return a.d < b.d ? -1 : 1; }); calMap = null;
      var calEv0 = calEv; calEv = function () { var m = calEv0.apply(this, arguments); CAL_HALV.forEach(function (x) { if (x.note) (m[x.d] || []).forEach(function (e) { if (e[0] === "halv" && e[5] && e[5].url === x.url) e[4] = x.note; }); }); return m; }; }

    /* ---- Calendar: "Look for Individual Events" (Dami 12-11). A button joined to the calendar card opens every coming event, with a search on top;
       since Dami 12-20 in the coin picker's bottom popup (pill, search bar, same rows), and a pick shows the day in the calendar.
       Order by weight: the Bitcoin Halving, the other halvings, then the red (Important) and the orange (Medium) events, each by date.
       Right side: the blue countdown while the event is 14 days away or less, else the date with the month written out (14 January 2027) ---- */
    if (typeof renderFOMC === "function" && typeof calEv === "function") (function () {
      var tick = 0, rows = [];
      var LIM = 14 * 864e5, longD = function (d) { return new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); };
      function all() { var m = calEv(), now = calNow(), out = [];
        Object.keys(m).forEach(function (d) { m[d].forEach(function (e) { var at = etAt(d, e[3]); if (at <= now) return;
          var btc = e[0] === "halv" && e[5] && e[5].c && String(e[5].c.symbol).toUpperCase() === "BTC";
          out.push({ d: d, e: e, at: at, w: btc ? 0 : e[0] === "halv" ? 1 : e[2] === 2 ? 2 : 3 }); }); });
        return out.sort(function (a, b) { return a.w - b.w || a.at - b.at; }); }
      var SEC = ["Halvings", "Halvings", "Important", "Medium"];
      function right(r, now) { var left = r.at - now; return left <= LIM ? '<b class="mb-cev-cd" data-at="' + r.at + '">' + calCd(left) + '</b>' : '<span class="mb-cev-dt">' + longD(r.d) + '</span>'; }
      function items() { var now = calNow(); rows = all();
        return rows.map(function (r, i) { var e = r.e, sym = e[5] && e[5].c ? String(e[5].c.symbol) : "";
          return { k: String(i), sec: SEC[r.w], text: e[1] + " " + sym + " " + e[4] + " " + longD(r.d) + " " + SEC[r.w],
            html: cpkRow(String(i), { logo: e[5] ? logoHtml(e[5].c).replace(' loading="lazy"', '') : '<i class="cal-dot l' + e[2] + '"></i>', b: esc(e[1]),
              i: e[5] ? 'Estimated date' : new Date(r.d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) + ' · ' + etTxt(e[3]), p: right(r, now) }) }; }); }
      function live() { return CPK.is("mb-cpk-ev"); }
      function upd() { if (!live()) { clearInterval(tick); tick = 0; return; } if (ttDay) return; var now = Date.now(), re = false, L = CPK.el;
        [].forEach.call(L.querySelectorAll(".mb-cev-cd"), function (b) { var l = +b.dataset.at - now; if (l <= 0) re = true; else b.textContent = calCd(l); });
        [].forEach.call(L.querySelectorAll(".mb-cev-dt"), function (s) { var r = rows[+s.closest("[data-mbcp]").dataset.mbcp]; if (r && r.at - now <= LIM) re = true; }); /* an event comes within 14 days: the date turns into a countdown */
        if (re) { var q = $("#mb-cpq", L); if (q) q.dispatchEvent(new Event("input")); } }
      function openEv() { CPK.open({ title: "Look for Individual Events", kind: "mb-cpk-ev", ph: "Search events", none: "No event found.", items: items,
          onPick: function (k) { var r = rows[+k]; if (!r) return; /* the event's day opens in the calendar, with its events under it */
            var y0 = col.scrollTop; calMonth = r.d.slice(0, 7); calSel = r.d; renderFOMC(); col.scrollTop = y0; /* the card is drawn anew: keep the page where it was, never a jump */
            var t = document.querySelector("#fomc-container .fomc-card .cal-grid"); if (t) glide(t.getBoundingClientRect().top + col.scrollTop - col.getBoundingClientRect().top - 70); } });
        clearInterval(tick); tick = setInterval(upd, 1000); }
      /* Dami 12-12: up to the calendar without a hitch at the start. Our own glide, started in the same frame as the tap: it moves at once and slows down at the end; a finger stops it */
      var gl = 0; function glideStop() { if (gl) cancelAnimationFrame(gl); gl = 0; } ["touchstart", "wheel", "pointerdown"].forEach(function (k) { col.addEventListener(k, glideStop, { passive: true }); });
      function glide(to) { glideStop(); to = Math.max(0, Math.min(to, col.scrollHeight - col.clientHeight)); var from = col.scrollTop, d = to - from; if (Math.abs(d) < 2) return;
        var dur = Math.min(1000, 380 + Math.sqrt(Math.abs(d)) * 6), t0 = null;
        gl = requestAnimationFrame(function f(ts) { if (t0 === null) t0 = ts - 16; var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3); col.scrollTop = from + d * e; gl = k < 1 ? requestAnimationFrame(f) : 0; }); }
      var rf0 = renderFOMC; renderFOMC = function () { var x = rf0.apply(this, arguments); var c = document.getElementById("fomc-container"), card = c && c.querySelector(".fomc-card");
        if (card && !c.hidden) card.insertAdjacentHTML("beforeend", '<button type="button" class="gear mb-cev-b">Look for Individual Events ' + IC.up + '</button>');
        return x; };
      document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".mb-cev-b")) openEv(); });
      if (fomcVisible) renderFOMC();
    })();

    /* ---- a phone has no hover: the desktop's hover looks come with a tap instead, and a mouse resting over the page shows nothing ---- */
    (function () { var walk = function (list, owner) { for (var i = list.length - 1; i >= 0; i--) { var r = list[i];
        if (r.cssRules && !r.selectorText) { try { walk(r.cssRules, r); } catch (e) {} continue; }
        if (r.selectorText && r.selectorText.indexOf(":hover") > -1) { var sel = r.selectorText.replace(/:hover/g, ".mb-hov"); try { owner.insertRule(sel + "{" + r.style.cssText + "}", i); owner.deleteRule(i + 1); } catch (e) {} } } };
      [].forEach.call(document.styleSheets, function (sh) { try { walk(sh.cssRules, sh); } catch (e) {} }); })();
    var hovEls = [];
    var hovPath = null;
    function hovOff() { hovEls.forEach(function (x) { x.classList.remove("mb-hov"); }); hovEls = []; hovPath = null; var a = document.activeElement; if (a && a.closest && a.closest(".fg-yr-pick")) a.blur(); }
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".fg-tf-menu button, .fg-yr-menu button, .fg-tf-menu [data-tf], .fg-yr-menu [data-y]")) setTimeout(hovOff, 0); }, true);
    document.addEventListener("pointerdown", function (e) { var bt = e.target.closest && e.target.closest(".fg-yr-btn"); if (bt && bt.classList.contains("mb-hov")) { hovOff(); e.preventDefault(); return; } hovEls.forEach(function (x) { x.classList.remove("mb-hov"); }); hovEls = []; hovPath = [];
      for (var n = e.target; n && n.nodeType === 1 && n !== document.body; n = n.parentNode) { n.classList.add("mb-hov"); hovEls.push(n); if (n.parentNode) hovPath.unshift([[].indexOf.call(n.parentNode.children, n), n.tagName]); } }, true);
    /* Dami 12-12: a tapped button (Details, gear buttons and the like) does not stay lit up until the next tap; only the menus that open on a tap keep their look */
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("button, .gear, [role=button]"); if (!b || b.closest(".fg-yr-pick, .settings, .csn-fw, .tx-fw")) return;
      setTimeout(function () { hovEls = hovEls.filter(function (x) { var btn = x.matches("button, .gear, [role=button]") && !x.closest(".fg-yr-pick, .settings"); if (btn) x.classList.remove("mb-hov"); return !btn; }); b.classList.remove("mb-hov"); if (document.activeElement === b) b.blur(); }, 0); });
    /* a tab that draws itself again keeps the look of the tapped spot (an open menu stays open) */
    var hovFix = 0; new MutationObserver(function () { if (hovFix || !hovEls.length || hovEls[0].isConnected) return; hovFix = requestAnimationFrame(function () { hovFix = 0; if (!hovPath || !hovEls.length || hovEls[0].isConnected) return;
      var n = document.body, chain = []; for (var k = 0; k < hovPath.length; k++) { n = n && n.children[hovPath[k][0]]; if (!n || n.tagName !== hovPath[k][1]) { n = null; break; } chain.unshift(n); }
      hovEls.forEach(function (x) { x.classList.remove("mb-hov"); }); hovEls = n ? chain : []; hovEls.forEach(function (x) { x.classList.add("mb-hov"); }); }); }).observe(document.body, { childList: true, subtree: true });
    ["mouseover", "mouseout", "mouseenter", "mouseleave", "mousemove"].forEach(function (t) { window.addEventListener(t, function (e) { if (e.isTrusted && !e.buttons) e.stopImmediatePropagation(); }, true); });

    /* ---- timeframe menus stay on the screen: moved sideways when they would run off it ---- */
    document.addEventListener("focusin", function (e) { var pk = e.target.closest && e.target.closest(".fg-yr-pick"); if (!pk) return; var m = pk.querySelector(".fg-tf-menu, .fg-yr-menu"); if (!m) return;
      m.style.transform = ""; requestAnimationFrame(function () { var r = m.getBoundingClientRect(); if (!r.width) return; var dx = r.left < 8 ? 8 - r.left : r.right > innerWidth - 8 ? innerWidth - 8 - r.right : 0; if (dx) m.style.transform = "translateX(" + dx + "px)"; }); });

    /* ---- a row of year buttons (TOTAL 200, Dominance, Staking) becomes one year picker: centred, as big as a year button, every year with its Bull / Bear / Bridge note ---- */
    function ypBuild() { $$(".snap-ym:not(.mb-ypd), .stk-yrs:not(.mb-ypd)").forEach(function (row) { var bs = $$("button", row), at = null;
      var ys = bs.map(function (b) { for (var k in b.dataset) if (/^\d{4}$/.test(b.dataset[k])) return [b, k, b.dataset[k]]; return null; }); if (!bs.length || ys.some(function (x) { return !x; })) return; /* only rows made of years (not Weeks / Days) */
      ys.sort(function (x, y) { return +y[2] - +x[2]; }); /* newest year on top, everywhere */ row.classList.add("mb-ypd"); var act = ys.filter(function (x) { return x[0].classList.contains("active"); })[0] || ys[0], attr = function (x) { return "data-" + x[1].replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); }) + '="' + x[2] + '"'; };
      var html = '<div class="fg-yr-wrap mb-yp"><div class="fg-yr-pick"><button type="button" class="fg-yr-btn">' + act[2] + ' · ' + cycleStage(+act[2]) + ' ▾</button><div class="fg-yr-menu">' + ys.map(function (x) { return '<button type="button" ' + attr(x) + (x === act ? ' class="active"' : '') + '>' + x[2] + ' · ' + stg(+x[2]) + '</button>'; }).join("") + '</div></div></div>'; /* Dami 12-18: written and drawn like the Assets Viewer picker ("2026 · Bear Year"; in the window the year big, its Bull / Bear / Bridge under it) */
      var host = row.classList.contains("stk-yrs") ? row.closest(".stk-ch-h") || row : row; host.insertAdjacentHTML("afterend", html); }); }
    new MutationObserver(ypBuild).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".mb-yp .fg-yr-btn"); if (b) b.focus(); else if (e.target.closest && e.target.closest(".mb-yp .fg-yr-menu button")) setTimeout(function () { var a = document.activeElement; if (a && a.blur) a.blur(); }, 0); }, true); /* a tap opens it, a pick closes it */

    /* ---- every Dot Matrix coin, also in the tabs (TOTAL 200, Dominance, Staking): the back with its ticker, a wiggle on a tap, a coinflip on a long press ---- */
    var back0 = txCoinBack, tex0 = txCoinTex, draw0 = txDrawCoin;
    txCoinBack = function (S, base, mark, T) { try { return coinBackTex({ base: base, mark: mark, tex: null }, String(S)); } catch (e) { return back0.apply(this, arguments); } };
    txCoinTex = function (im, S) { var t = tex0.apply(this, arguments); try { t.back = coinBackTex(t, String(S)); } catch (e) {} return t; };
    txDrawCoin = function (g, W, N, T0, ay, ax) { var cv = g && g.canvas, a = [].slice.call(arguments);
      if (cv && !cv._mbStage) { cv._mbc = 1; cv._mbA = a.slice(); var st = cv._mbs; if (st) a[4] = ay + mbOff(st, performance.now()); }
      return draw0.apply(this, a); };
    function mbOff(st, now) { var o = st.face * Math.PI;
      if (st.flip) { var p = Math.min(1, (now - st.flip.t0) / st.flip.dur), ez = 1 - Math.pow(1 - p, 3); o = st.flip.from + (st.flip.to - st.flip.from) * ez; if (p >= 1) st.flip = null; }
      if (st.jig) { var jt = (now - st.jig) / 650; if (jt >= 1) st.jig = 0; else o += Math.sin(jt * Math.PI * 5) * (1 - jt) * (1 - jt) * 0.22; }
      return o; }
    function mbRun(cv) { if (cv._mbRun) return; cv._mbRun = 1; (function f() { var st = cv._mbs, a = cv._mbA; if (!st || !a || !cv.isConnected) { cv._mbRun = 0; return; }
      var g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height); txDrawCoin.apply(null, a); var busy = st.flip || st.jig; cv.style.scale = st.flip ? (1 + Math.sin(Math.min(1, (performance.now() - st.flip.t0) / st.flip.dur) * Math.PI) * 0.18).toFixed(3) : "";
      if (busy) requestAnimationFrame(f); else { cv._mbRun = 0; cv.style.scale = ""; } })(); }
    function flipToast(tails, at, y) { var t = $("#mb-toast"); setTimeout(function () { t.style.top = y == null ? "" : y + "px"; t.innerHTML = '<div class="pf-title" style="margin:0">' + (tails ? "Tails" : "Heads") + '</div>'; t.classList.add("on"); if (navigator.vibrate) navigator.vibrate(30); setTimeout(function () { t.classList.remove("on"); }, 1900); }, at == null ? 1650 : at);
      try { var n = JSON.parse(localStorage.getItem("coinatlas-coinflips")) || { heads: 0, tails: 0 }; n[tails ? "tails" : "heads"]++; localStorage.setItem("coinatlas-coinflips", JSON.stringify(n)); } catch (e) {} }
    window.addEventListener("pointerdown", function (e) { if (e.target && e.target.closest && e.target.closest("#dom-container .dom-cv")) e.stopPropagation(); }, true); /* Dominance coins: no turning by finger, no flip; a tap only picks the dominance for the chart */
    var tc = null;
    document.addEventListener("pointerdown", function (e) { var cv = e.target; if (!cv || cv.tagName !== "CANVAS" || !cv._mbc || cv._mbStage) return;
      tc = { cv: cv, x: e.clientX, y: e.clientY, tm: setTimeout(function () { if (!tc || cv.closest("#dom-container")) return; /* no coinflips in the Dominance tab */ var st = cv._mbs || (cv._mbs = { face: 0 }); if (st.flip) return; var tails = Math.random() < 0.5, turns = 5 + Math.floor(Math.random() * 3);
        st.flip = { t0: performance.now(), dur: 1700, from: st.face * Math.PI, to: turns * 2 * Math.PI + (tails ? Math.PI : 0) }; st.face = tails ? 1 : 0; tc.done = 1; if (navigator.vibrate) navigator.vibrate([10, 40, 10, 40, 10]); mbRun(cv); flipToast(tails); }, 550) }; }, true);
    document.addEventListener("pointermove", function (e) { if (tc && Math.hypot(e.clientX - tc.x, e.clientY - tc.y) > 8) { clearTimeout(tc.tm); tc = null; } }, true);
    document.addEventListener("pointerup", function () { if (!tc) return; clearTimeout(tc.tm); var c = tc; tc = null; if (c.done) { c.cv._mbEat = Date.now(); return; } var st = c.cv._mbs || (c.cv._mbs = { face: 0 }); if (!st.flip) { st.jig = performance.now(); mbRun(c.cv); } }, true);
    document.addEventListener("click", function (e) { if (e.target && e.target._mbEat && Date.now() - e.target._mbEat < 400) { e.stopPropagation(); e.preventDefault(); } }, true);

    /* ---- Staking: the long note under an asset in one short line, so the asset fits on the screen ---- */
    new MutationObserver(function () { $$(".stake-note:not(.mb-short)").forEach(function (n) { n.classList.add("mb-short"); n.innerHTML = 'Real staking rate only, rates change daily. Not financial advice. Data: <a href="https://defillama.com/yields" target="_blank" rel="noopener noreferrer">DefiLlama</a> and the networks.'; }); })
      .observe(document.body, { childList: true, subtree: true });

    /* ---- stablecoins that hold a dollar: a flat line at $1 (a stablecoin of another currency, like EURC, keeps its own price) ---- */
    var NON_USD = /^(EURC|EUROC|EURS|EURT|EURE|EUROE|AEUR|EURI|EURCV|XSGD|GYEN|JPYC|TRYB|BRZ|BRLA|CADC|XCHF|ZCHF|IDRT|BIDR|MXNT|GBPT|XIDR|ZARP|NZDS|AUDD|XAUT|PAXG)$/;
    function usdStable(c) { var S = String(c && c.symbol || "").toUpperCase(); return STABLECOINS.indexOf(S) > -1 && !NON_USD.test(S) && !/(EUR|CHF|GBP|JPY|SGD|TRY|BRL|CAD|MXN|IDR|AUD|XAU)/.test(S); }

    /* ==== Dami 12-12: a slow finger scrolls too. A slow start is taken for a long press and the browser does not scroll; then the drag scrolls by hand
       (when the browser does scroll, it cancels the pointer and this stops) ==== */
    (function () { var v = null;
      function vsc(n) { var n0 = n; for (; n && n.nodeType === 1; n = n.parentNode) { if (n.scrollHeight > n.clientHeight + 2) { var oy = getComputedStyle(n).overflowY; if (oy === "auto" || oy === "scroll") return n; } if (n === document.body) break; } var se = document.scrollingElement; return se && (!H.classList.contains("mb-land") || (isWide() && n0.closest && n0.closest("main"))) && se.scrollHeight > se.clientHeight + 2 ? se : null; }
      document.addEventListener("pointerdown", function (e) { v = null; if (e.pointerType !== "touch" || e.target.closest("input, textarea, select, canvas, #cs-chart, #mb-bar, .mb-bs-top")) return; var sc = vsc(e.target); if (!sc) return;
        v = { id: e.pointerId, sc: sc, y: e.clientY, x: e.clientX, top: sc.scrollTop, on: false, ly: e.clientY, lt: performance.now(), vy: 0 }; }, true);
      document.addEventListener("pointermove", function (e) { if (!v || e.pointerId !== v.id) return; var dy = e.clientY - v.y, dx = e.clientX - v.x;
        if (!v.on) { if (Math.abs(dy) < 7 || Math.abs(dy) < Math.abs(dx) * 1.2 || (hs && hs.lock === "x")) return; v.on = true; v.y = e.clientY; v.top = v.sc.scrollTop; dy = 0; if (hs && !hs.lock) hs.lock = "y"; }
        v.sc.scrollTop = v.top - dy; var now = performance.now(); v.vy = (e.clientY - v.ly) / Math.max(1, now - v.lt); v.ly = e.clientY; v.lt = now; });
      document.addEventListener("pointercancel", function (e) { if (v && e.pointerId === v.id) v = null; }); /* the browser scrolls by itself: nothing to do */
      document.addEventListener("pointerup", function (e) { if (!v || e.pointerId !== v.id) return; var g = v; v = null; if (!g.on) return; var sp = g.vy * 16; (function glide() { if (Math.abs(sp) < 0.4) return; g.sc.scrollTop -= sp; sp *= 0.94; requestAnimationFrame(glide); })(); });
    })();
    /* ==== a mouse in the phone frame works like a finger: pressed and moved sideways, a row that scrolls sideways (the blocks of the Bitcoin Network, timeframes, tags) moves along, and glides on; a press without moving is a tap ==== */
    (function () { var d = null;
      function scroller(n) { for (; n && n !== document.body && n.nodeType === 1; n = n.parentNode) { if (n.scrollWidth > n.clientWidth + 2) { var ox = getComputedStyle(n).overflowX; if (ox === "auto" || ox === "scroll") return n; } } return null; }
      document.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("input, textarea, #cs-chart, canvas, .mb-lgz")) return; var sc = scroller(e.target); if (!sc) return;
        d = { sc: sc, x: e.clientX, y: e.clientY, l: sc.scrollLeft, moved: false, v: 0, lx: e.clientX, lt: performance.now() }; }, true);
      window.addEventListener("pointermove", function (e) { if (!d) return; if (!e.buttons) { d = null; return; } var dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - d.y)) { d.moved = true; d.sc.style.scrollBehavior = "auto"; d.sc.style.scrollSnapType = "none"; }
        if (!d.moved) return; e.preventDefault(); d.sc.scrollLeft = d.l - dx; var now = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, now - d.lt); d.lx = e.clientX; d.lt = now; }, true);
      window.addEventListener("pointerup", function () { if (!d) return; var g = d; d = null; if (!g.moved) return; var sw = Date.now(); document.addEventListener("click", function eat(ev) { if (Date.now() - sw < 300) { ev.stopPropagation(); ev.preventDefault(); } document.removeEventListener("click", eat, true); }, true);
        var v = g.v * 16; (function glide() { if (Math.abs(v) < 0.4) { g.sc.style.scrollSnapType = ""; return; } g.sc.scrollLeft -= v; v *= 0.93; requestAnimationFrame(glide); })(); }, true);
    })();

    /* ==== Portfolio Manager, Manual Wallet: there is no list on the left on a phone, so a window with every coin (search on top, Confirm Selection at the bottom), then one for the amounts ==== */
    (function () { var pb = document.getElementById("portfolio-container"); if (!pb) return; var sel = [], q = "", autoW = null;
      document.body.insertAdjacentHTML("beforeend", '<div class="mb-pfw" id="mb-pfpick" hidden><div class="mb-pfw-box"><div class="mb-pfw-h"><b id="mb-pfpick-t">Add Coins</b><button type="button" class="gear mb-ib" data-pfw="x" aria-label="Close">' + IC.x + '</button></div>' +
        '<div class="mb-pfw-s search"><input type="search" id="mb-pfq" placeholder="Search a coin" autocomplete="off" spellcheck="false"></div><div class="mb-pfw-l" id="mb-pfl"></div>' +
        '<div class="mb-pfw-f"><button type="button" class="mb-pfw-go" data-pfw="ok">Confirm Selection</button></div></div></div>' +
        '<div class="mb-pfw" id="mb-pfamt" hidden><div class="mb-pfw-box"><div class="mb-pfw-h"><b>Amounts</b><button type="button" class="gear mb-ib" data-pfw="x" aria-label="Close">' + IC.x + '</button></div><div class="mb-pfw-l" id="mb-pfal"></div>' +
        '<div class="mb-pfw-f"><button type="button" class="mb-pfw-go" data-pfw="save">Save</button></div></div></div>');
      var pick = $("#mb-pfpick"), amt = $("#mb-pfamt");
      if (typeof pfScrollShow === "function") pfScrollShow = function (el, room) { var c = el && el.closest(".pinned-col"); if (!c) return; room = room == null ? 24 : room; var r = el.getBoundingClientRect(), cr = c.getBoundingClientRect(), top = cr.top + 70, dy = 0;
        if (r.height > cr.bottom - room - top || r.top < top) dy = r.top - top; else if (r.bottom > cr.bottom - room) dy = r.bottom - cr.bottom + room; if (dy) c.scrollBy({ top: dy, behavior: "smooth" }); }; /* the tab scrolls, not the page: the Total Balance chart and the Allocation come into view */
      $("#mb-pfq").addEventListener("keydown", function (e) { if (e.key !== "Enter") return; e.preventDefault(); var b = $("#mb-pfl [data-pfs]"); if (!b || !q.trim()) return;
        var S = b.dataset.pfs; if (sel.indexOf(S) < 0) sel.push(S); q = ""; this.value = ""; list(); $("#mb-pfl").scrollTop = 0; }); /* Enter: the top match is picked, the search is empty again for the next coin */
      function list() { var t = q.trim().toLowerCase(), l = coins.slice(0, 200).filter(function (c) { return !t || String(c.symbol).toLowerCase().indexOf(t) === 0 || String(c.name).toLowerCase().indexOf(t) > -1; });
        $("#mb-pfl").innerHTML = l.length ? l.map(function (c) { var S = String(c.symbol).toUpperCase(), on = sel.indexOf(S) > -1;
          return '<button type="button" class="mb-pfc' + (on ? ' on' : '') + '" data-pfs="' + esc(S) + '">' + logoHtml(c) + '<span><b>' + esc(c.name) + '</b><i>' + esc(S) + '</i></span><em>' + (on ? '✓' : '+') + '</em></button>'; }).join("") : '<div class="pf-msg">No coin found.</div>';
        $("[data-pfw='ok']", pick).textContent = sel.length ? "Confirm Selection (" + sel.length + ")" : "Confirm Selection"; }
      function openPick() { if (!pfManEd()) return; sel = (pfEditW.holdings || []).map(function (h) { return String(h.sym).toUpperCase(); }); q = ""; $("#mb-pfq").value = ""; $("#mb-pfpick-t").textContent = "Add Coins to " + pfWName(pfEditW); list(); pick.hidden = false; $("#mb-pfl").scrollTop = 0; }
      function openAmt(syms) { var k = pfKey(), m = pfAvg[k] || {};
        $("#mb-pfal").innerHTML = syms.map(function (S) { var c = coins.filter(function (x) { return String(x.symbol).toUpperCase() === S; })[0] || { symbol: S, name: S }, h = pfHolding(S), st = pfStable(S);
          return '<div class="mb-pfa" data-pfa="' + esc(S) + '"><div class="mb-pfa-h">' + logoHtml(c) + '<b>' + esc(c.name) + '</b><i>' + esc(S) + '</i></div><div class="mb-pfa-in"><label>Amount<input inputmode="decimal" data-a="amt" placeholder="0" value="' + (h && h.amount > 0 ? h.amount : '') + '"></label>' +
            (st ? '<label class="off">Avg. Entry<input disabled placeholder="Stablecoin"></label>' : '<label>Avg. Entry $<input inputmode="decimal" data-a="avg" placeholder="0.00" value="' + (m[S] > 0 ? m[S] : '') + '"></label>') + '</div><div class="mb-pfa-pl"></div></div>'; }).join("") || '<div class="pf-msg">No coins picked.</div>';
        $$(".mb-pfa", amt).forEach(pfaPL); amt.hidden = false; }
      function pfaPL(r) { /* Dami 12-12: the profit right under the boxes while typing, so a missing zero shows at once ("-99 %?") */
        var S = r.dataset.pfa, c = coins.filter(function (x) { return String(x.symbol).toUpperCase() === S; })[0], px = c && +c.current_price, el = $(".mb-pfa-pl", r); if (!el) return;
        var n = pfParse($("[data-a='amt']", r).value), vi = $("[data-a='avg']", r), a = vi ? pfParse(vi.value) : NaN; if (!(px > 0) || !(n > 0)) { el.innerHTML = ""; return; }
        var val = n * px; if (pfStable(S) || !(a > 0)) { el.innerHTML = '<span>Worth now</span><b>' + price(val) + '</b>'; return; }
        var cost = n * a, d = val - cost, pc = d / cost * 100, col = d >= 0 ? "var(--up)" : "var(--down)", sg = d >= 0 ? "+" : "−";
        el.innerHTML = '<span>Worth now</span><b>' + price(val) + '</b><span>Profit</span><b style="color:' + col + '">' + sg + Math.abs(pc).toFixed(Math.abs(pc) < 10 ? 2 : 1) + '% [' + sg + price(Math.abs(d)) + ']</b>'; }
      amt.addEventListener("input", function (e) { var r = e.target.closest && e.target.closest(".mb-pfa"); if (r) pfaPL(r); });
      document.addEventListener("click", function (e) { var t = e.target;
        var c = t.closest("[data-pfs]"); if (c && pick.contains(c)) { var S = c.dataset.pfs, i = sel.indexOf(S); if (i > -1) sel.splice(i, 1); else sel.push(S); var y = $("#mb-pfl").scrollTop; list(); $("#mb-pfl").scrollTop = y; return; }
        var w = t.closest("[data-pfw]"); if (w) { var a = w.dataset.pfw;
          if (a === "x") { pick.hidden = amt.hidden = true; return; }
          if (a === "ok" && pfManEd()) { var hs = pfEditW.holdings || (pfEditW.holdings = []); sel.forEach(function (S) { if (!pfHolding(S)) hs.push({ sym: S, amount: 0, chains: [] }); });
            pfEditW.holdings = hs.filter(function (h) { return sel.indexOf(String(h.sym).toUpperCase()) > -1; }); pfSaveManual(); pfWlRender(); pfRenderBody(); pfRenderLock(true); pick.hidden = true; openAmt(sel.slice()); return; }
          if (a === "save") { var k = pfKey(), m = pfAvg[k] || (pfAvg[k] = {}); $$(".mb-pfa", amt).forEach(function (r) { var S = r.dataset.pfa, h = pfHolding(S), ai = $("[data-a='amt']", r), vi = $("[data-a='avg']", r);
              var n = pfParse(ai.value); if (h && isFinite(n) && n >= 0) h.amount = n; if (vi) { var v = pfParse(vi.value); if (isFinite(v) && v > 0) m[S] = v; else if (!vi.value.trim()) delete m[S]; } });
            pfSaveAvg(); if (pfManEd()) { pfSaveManual(); pfWlRender(); } pfRenderBody(); pfRenderLock(true); if (pinnedCoins.length) renderPinned(); amt.hidden = true; return; } }
        if (t.closest(".mb-pfadd")) { openPick(); return; }
        if (t.closest(".mb-pfamtb")) { if (pfManEd()) openAmt((pfEditW.holdings || []).map(function (h) { return String(h.sym).toUpperCase(); })); return; } });
      $("#mb-pfq").addEventListener("input", function (e) { q = e.target.value; list(); });
      /* in the window of the Portfolio Manager: the buttons in place of "click a coin in the list on the left" */
      new MutationObserver(function () { $$(".pf-foot", pb).forEach(function (n) { if (!/Hover an asset/.test(n.textContent)) return; n.innerHTML = n.innerHTML.replace(/(<br>)?Hover an asset[^<]*/, ""); if (!n.textContent.trim()) n.style.display = "none"; }); /* no hover on a phone: that hint goes */
        var med = false; try { med = pfManEd(); } catch (er) {} if (!med) { autoW = null; return; }
        var bar = $(".pf-bar", pb); if (bar && !$(".mb-pfadd", pb)) bar.insertAdjacentHTML("afterend", '<div class="mb-pfbtns"><button type="button" class="gear mb-pfadd">+ Add Coins</button>' + ((pfEditW.holdings || []).length ? '<button type="button" class="gear mb-pfamtb">Amounts &amp; Avg. Entry</button>' : '') + '</div>');
        $$(".pf-msg, .pf-foot", pb).forEach(function (n) { if (/list on the left/.test(n.textContent)) n.textContent = /empty|Click a coin/.test(n.textContent) ? "Press Add Coins to pick the coins of " + pfWName(pfEditW) + "." : "Edit mode: Add Coins picks the coins, Amounts & Avg. Entry sets them. Press Done when finished."; });
        if (autoW !== pfEditW) { autoW = pfEditW; if (!(pfEditW.holdings || []).length) setTimeout(openPick, 250); } /* a new, empty Manual Wallet: the coins to pick at once */ })
        .observe(pb, { childList: true, subtree: true });
    })();

    /* ==== Charts on the phone ==== */
    (function () { var cs = document.getElementById("chart-screen"), pick = document.getElementById("cs-pick"); if (!cs || !pick) return;
      /* the drawing tools on a phone: no Cursor (a held finger is always the crosshair); Long and Short Position after the Date and Price Range */
      if (typeof CH_TOOLS !== "undefined" && window.klinecharts) (function () {
        for (var i = CH_TOOLS.length - 1; i >= 0; i--) if (CH_TOOLS[i] && CH_TOOLS[i][0] === "cursor") CH_TOOLS.splice(i, 1);
        var at = 0; CH_TOOLS.forEach(function (t, k) { if (t && t[0] === "caRange") at = k + 1; });
        CH_TOOLS.splice(at, 0, ["caLong", "Long position"], ["caShort", "Short position"]);
        CH_ICON.caLong = '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 14h16"/><path d="M9 9.5l3-3 3 3M12 6.5v5"/>';
        CH_ICON.caShort = '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 10h16"/><path d="M9 14.5l3 3 3-3M12 12.5v5"/>';
        ["caLong", "caShort"].forEach(function (n) {
          CH_TDEF[n] = { color: "#089981", down: "#F23645", fillOn: true, fillOp: 20, label: true, size: 12 };
          CH_FORM[n] = [["sec", "Colours"], ["col", "color", "Take Profit"], ["col", "down", "Stop Loss"], ["fill", false], ["sec", "Labels"], ["chk", "label", "Show the labels"], ["sel", "size", "Font size", [10, 11, 12, 13, 14, 16]], ["sec", "Coordinates"], ["pc", 0, "Entry"]]; });
        CH_TNAME.caLong = "Long position"; CH_TNAME.caShort = "Short position";
        var LS = /^ca(Long|Short)$/, GREY = "#787B86";
        /* points: 0 entry (left edge), 1 take profit, 2 stop loss (both on the left edge), 3 the right edge on the entry line */
        function pct(v, E) { var d = E ? (v - E) / E * 100 : 0; return (d >= 0 ? "+" : "") + d.toFixed(2) + "%"; }
        function tag(x, y, t, bg, base, sz, W) { var w = chMeasure(t, sz) + 14; if (W > w) x = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, x)); /* the label stays on the chart when the box runs past its edge */
          return { type: "text", ignoreEvent: true, attrs: { x: x, y: y, text: t, align: "center", baseline: base },
          styles: { style: "fill", color: "#FFFFFF", size: sz, family: CH_FF, weight: 600, backgroundColor: bg, borderColor: bg, borderSize: 1, borderStyle: "solid", borderRadius: 3, paddingLeft: 6, paddingRight: 6, paddingTop: 3, paddingBottom: 3 } }; }
        function rr(P) { var r = Math.abs(P[0].value - P[2].value); return r ? Math.abs(P[1].value - P[0].value) / r : 0; }
        ["caLong", "caShort"].forEach(function (n) {
          klinecharts.registerOverlay({ name: n, totalStep: 2, needDefaultPointFigure: true, needDefaultXAxisFigure: true, needDefaultYAxisFigure: true,
            createPointFigures: function (e) {
              var c = e.coordinates, P = e.overlay.points, o = e.overlay.extendData || CH_TDEF[n]; if (c.length < 4) return [];
              chSquares[e.overlay.id] = [c[0]]; /* Dami 12-18: the left entry point is a square (it only makes the box wider or narrower) */
              var x0 = Math.min(c[0].x, c[3].x), x1 = Math.max(c[0].x, c[3].x), mx = (x0 + x1) / 2, yE = c[0].y, yT = c[1].y, yS = c[2].y, op = o.fillOn ? o.fillOp / 100 : 0;
              var box = function (y, col) { return { type: "polygon", attrs: { coordinates: [{ x: x0, y: yE }, { x: x1, y: yE }, { x: x1, y: y }, { x: x0, y: y }] }, styles: { style: "fill", color: chRgba(col, op) } }; };
              var f = [box(yT, o.color), box(yS, o.down), { type: "line", attrs: { coordinates: [{ x: x0, y: yE }, { x: x1, y: yE }] }, styles: chLn(GREY, 1, "solid") }];
              if (o.label) { var sz = +o.size || 12, W = e.bounding.width, up = function (y) { return y <= yE; };
                f.push(tag(mx, yT + (up(yT) ? -4 : 4), "Take Profit " + chFmtP(P[1].value) + " (" + pct(P[1].value, P[0].value) + ")", o.color, up(yT) ? "bottom" : "top", sz, W),
                  tag(mx, yS + (up(yS) ? -4 : 4), "Stop Loss " + chFmtP(P[2].value) + " (" + pct(P[2].value, P[0].value) + ")", o.down, up(yS) ? "bottom" : "top", sz, W),
                  tag(mx, yE, "Entry " + chFmtP(P[0].value) + "  ·  RR " + rr(P).toFixed(2), GREY, "middle", sz, W)); }
              return f; },
            performEventPressedMove: function (e) { var P = e.points, i = e.performPointIndex; if (P.length < 4) return; if (i > 0) chSnapPt(e.performPoint);
              /* Dami 12-18: the square on the left of the entry line only makes the box wider or narrower (left, right); the dot on the right moves the entry (up, down) and the right edge (left, right) */
              if (i === 0) P[0].value = P[3].value; else if (i === 3) P[0].value = P[3].value;
              [1, 2].forEach(function (k) { P[k].timestamp = P[0].timestamp; P[k].dataIndex = P[0].dataIndex; }); }, /* take profit and stop loss move only up and down */
            performEventMoveForDrawing: function (e) { chSnapPt(e.performPoint); },
            createYAxisFigures: function (e) { var c = e.coordinates, P = e.overlay.points; if (c.length < 4 || !chIsSel(e)) return []; var o = e.overlay.extendData || {};
              return [chYTag(e, c[1].y, P[1].value, o.color), chYTag(e, c[0].y, P[0].value, GREY), chYTag(e, c[2].y, P[2].value, o.down)]; },
            createXAxisFigures: function (e) { var c = e.coordinates, P = e.overlay.points; if (c.length < 4 || !chIsSel(e)) return []; return [chXTag(e, c[0].x, P[0].timestamp, GREY), chXTag(e, c[3].x, P[3].timestamp, GREY)]; } }); });
        /* one tap places it: the entry where the finger lands, the stop a bit away, the target twice as far (RR 2), about half the chart wide */
        function expand(ov) { var P0 = ov.points[0]; if (!P0 || ov.points.length >= 4 || !chChart) return;
          try { var ts = chChart.getChartStore().getTimeScaleStore(), ax = chChart.getDrawPaneById("candle_pane").getAxisComponent(), m = chChart.getSize("candle_pane", "main"), E = P0.value;
            var i0 = P0.dataIndex != null ? P0.dataIndex : ts.timestampToDataIndex(P0.timestamp), t0 = P0.timestamp != null ? P0.timestamp : ts.dataIndexToTimestamp(i0);
            var d = Math.abs(E - ax.convertFromPixel(ax.convertToPixel(E) - m.height * 0.08)) || Math.abs(E) * 0.02 || 1, s = ov.name === "caShort" ? -1 : 1;
            var i1 = i0 + Math.max(5, Math.round(m.width * 0.5 / ts.getBarSpace().bar));
            ov.points = [{ timestamp: t0, dataIndex: i0, value: E }, { timestamp: t0, dataIndex: i0, value: E + s * 2 * d }, { timestamp: t0, dataIndex: i0, value: E - s * d }, { timestamp: ts.dataIndexToTimestamp(i1), dataIndex: i1, value: E }]; } catch (er) {} }
        var ov0 = chOv; chOv = function (r) { var id = ov0(r); if (!r && id && LS.test(chTool)) { var ov = chChart.getOverlayById(id); if (ov) { var de = ov.onDrawEnd; ov.onDrawEnd = function (e) { expand(e.overlay); return de ? de.call(this, e) : false; }; } } return id; };
        var ip0 = chInPts; chInPts = function (r, c) { var p = ip0(r, c); if (LS.test(r.n) && p.length >= 4) { p[1].timestamp = p[2].timestamp = p[0].timestamp; p[3].value = p[0].value; } return p; };
        try { chToolsHtml(); } catch (er) {}
      })();
      var TL = { caLong: "Long Position", caShort: "Short Position", caTrend: "Trend Line", caHLine: "Horizontal Line", caVLine: "Vertical Line", caRect: "Rectangle", caFib: "Fib Retracement", caRange: "Date & Price Range", caPrice: "Price Label", caText: "Text", mag: "Magnet", tbx: "Toolbox", lock: "Lock All", hide: "Hide All", trash: "Remove All" };
      var csBg = function () { return getComputedStyle(cs).backgroundColor; }, CTL = ["tbx", "lock", "hide", "trash"];
      /* ---- the Toolbox (Dami 12-18): one button instead of the magnet, in the drawing's upright bar on the left and in the Drawing Controls of the pen sheet.
         It opens a Bottom Popup with a small icon left and only the title right: Magnet, and Straight Lines (for the drawings that are a line between two points:
         while one end is placed or dragged it snaps so the line is perfectly level, or perfectly upright when it is steeper than 45 degrees). Each row is a switch, lit while on. ---- */
      var TBX = (function () { var KEY = "coinatlas-mobile-straight", str = false, cur = null; try { str = localStorage.getItem(KEY) === "1"; } catch (er) {}
        var LINE = { caTrend: 1, caFib: 1 }, MAG = '<path d="M6 3v8a6 6 0 0 0 12 0V3h-4v8a2 2 0 0 1-4 0V3z"/><path d="M6 7h4M14 7h4"/>',
          SQ = '<path d="M4 4v16h16z"/><path d="M8 11.5V16h4.5z"/><path d="M7 20v-2M10 20v-2.6M13 20v-2M16 20v-2.6"/>', /* a set square: the ruler you draw straight lines with */
          ICO = '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/><path d="M10 12v3h4v-3"/>';
        var box = document.createElement("div"); box.className = "pf-share-m"; box.id = "mb-tbx"; box.hidden = true; park.appendChild(box);
        function mag() { try { return !!chS.mag; } catch (er) { return false; } }
        function any() { return mag() || str; }
        function row(k, ico, t, on) { return '<button type="button" data-mbtb="' + k + '"' + (on ? ' class="on"' : '') + '>' + SV(ico, 1.7) + '<b>' + t + '</b></button>'; }
        function render() { box.innerHTML = '<div class="mb-pt mb-pt-s">Toolbox</div>' + row("mag", MAG, "Magnet", mag()) + (!cur || LINE[cur] ? row("str", SQ, "Straight Lines", str) : ""); }
        function sync() { Array.prototype.forEach.call(document.querySelectorAll("[data-mbtbx], .mb-dtile[data-mbdt=tbx]"), function (b) { b.classList.toggle("on", any()); }); if (!box.hidden) render(); }
        function open(n) { cur = n || null; render(); box.hidden = false; }
        box.addEventListener("click", function (e) { var b = e.target.closest("[data-mbtb]"); if (!b) return; e.stopPropagation();
          if (b.dataset.mbtb === "mag") { var src = tools && $('button[data-dt="mag"]', tools); if (src) src.click(); }
          else { str = !str; try { localStorage.setItem(KEY, str ? "1" : "0"); } catch (er) {} }
          setTimeout(sync, 0); });
        /* the snap: after the library has moved a point (and the magnet has put it on a candle), the end being moved takes the other end's price (level) or its candle (upright) */
        function snap(ov, i) { if (!str || !ov || !LINE[ov.name] || !chChart) return; var P = ov.points, j = i === 0 ? 1 : 0, a = P && P[i], b = P && P[j];
          if (!a || !b || a.value == null || b.value == null || P.length < 2) return;
          try { var c = chChart.convertToPixel([a, b], { paneId: "candle_pane" }); if (!c || c.length < 2) return;
            if (Math.abs(c[0].y - c[1].y) <= Math.abs(c[0].x - c[1].x)) a.value = b.value; else { a.timestamp = b.timestamp; a.dataIndex = b.dataIndex; } } catch (er) {} }
        try { var OC = klinecharts.getOverlayClass("caTrend"), OP = OC && Object.getPrototypeOf(OC.prototype);
          if (OP && OP.eventMoveForDrawing && !OP._mbStr) { OP._mbStr = 1; var md0 = OP.eventMoveForDrawing, pm0 = OP.eventPressedPointMove;
            OP.eventMoveForDrawing = function () { var r = md0.apply(this, arguments); snap(this, this.currentStep - 1); return r; };
            OP.eventPressedPointMove = function (t, i) { var r = pm0.apply(this, arguments); snap(this, i); return r; }; } } catch (er) {}
        return { open: open, any: any, sync: sync, ICO: ICO }; })();
      /* the timeframes at the bottom with the pen; the pen opens the drawing tools in the sheet */
      /* Dami 12-12: the bar at the bottom of a chart: search and watchlist as one field, the timeframe wheel, undo (and redo), the pen, the settings */
      cs.insertAdjacentHTML("beforeend", '<div id="mb-csb"><div class="mb-csq"></div><div id="mb-tfw" role="button" aria-label="Timeframe"><div class="mb-tfw-in"></div></div>' +
        '<button type="button" id="mb-cs-pen" class="mb-csi" aria-label="Drawing tools">' + SV('<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>', 1.8) + '</button>' +
        '<button type="button" id="mb-cs-redo" class="mb-csi" aria-label="Redo">' + SV('<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>', 1.8) + '</button>' +
        '<button type="button" id="mb-cs-undo" class="mb-csi" aria-label="Undo" disabled>' + SV('<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', 1.8) + '</button>' +
        '<button type="button" id="mb-cs-gear" class="mb-csi" aria-label="Chart settings">' + SV('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>', 1.6) + '</button></div>');
      var bar = $("#mb-csb"), pen = $("#mb-cs-pen"), tfs = document.getElementById("cs-tfs"), csq = $(".mb-csq", bar);
      ["cs-asset", "cs-wl"].forEach(function (id) { var el = document.getElementById(id); if (el) csq.appendChild(el); }); /* the search and the watchlist: one field at the bottom left */
      /* Dami 12-12: Undo floats in Copperglas at the chart's bottom left, Redo appears right of it; the bar keeps search, timeframe, pen and settings */
      ["mb-cs-undo", "mb-cs-redo"].forEach(function (id) { var el = document.getElementById(id); if (el) { el.className = "mb-glb mb-csur"; $(".cs-body", cs).appendChild(el); } });
      /* the source under every chart's name, never "Spot · USD": the name already says US dollar spot (a perpetual ends in .P) */
      function srcOf(x) { return x && x.ex === "Spot · USD" ? x.used || (x.via && x.via !== "auto" ? x.via : "Bitstamp") : null; }
      if (typeof chnTile === "function") { var ct0 = chnTile; chnTile = function (x) { var sv = srcOf(x); if (sv) { var y = Object.create(x); y.ex = sv; return ct0.call(this, y); } return ct0.apply(this, arguments); }; }
      if (typeof chnSide === "function") { var cns0 = chnSide; chnSide = function () { var r = cns0.apply(this, arguments), sd = document.getElementById("cs-side"); if (sd) $$(".csn-row[data-wl]", sd).forEach(function (rw) { var sm = $(".csn-rn small", rw), sv = sm && sm.textContent === "Spot · USD" && srcOf(chAssetById(rw.dataset.wl)); if (sv) sm.textContent = sv; }); return r; }; }
      $("#mb-cs-gear").onclick = function () { var g = document.getElementById("cs-gear"); if (g) g.click(); };
      var tools = document.getElementById("cs-tools"), FAV_KEY = "coinatlas-mobile-fav-tools", fav = []; try { fav = JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) {}
      /* the sheet's content: Favorites, Drawing Tools, Drawing Controls; every tile presses the desktop's own button */
      var dt = document.createElement("div"); dt.id = "mb-dt"; park.appendChild(dt);
      function tile(b) { var k = b.dataset.dt, s = $("svg", b); return '<button type="button" class="mb-dtile' + (b.classList.contains("on") ? " on" : "") + (fav.indexOf(k) > -1 ? " fav" : "") + '" data-mbdt="' + esc(k) + '">' + (s ? s.outerHTML : "") + '<span>' + esc(TL[k] || b.getAttribute("aria-label") || k) + '</span></button>'; }
      function dtRender() { if (!tools) return; var bs = $$("button[data-dt]", tools), by = {}; bs.forEach(function (b) { by[b.dataset.dt] = b; });
        var tb = document.createElement("button"); tb.dataset.dt = "tbx"; tb.innerHTML = SV(TBX.ICO, 1.7); if (TBX.any()) tb.className = "on"; by.tbx = tb; /* the Toolbox tile in place of the Magnet */ var fv = fav.filter(function (k) { return by[k]; });
        dt.innerHTML = '<div class="mb-pt">Drawings</div><div class="mb-dts">Favorites</div>' + (fv.length ? '<div class="mb-dtg">' + fv.map(function (k) { return tile(by[k]); }).join("") + '</div>' : '<div class="mb-dtn">Hold a tool to add it to your Favorites.</div>') +
          '<div class="mb-dts">Drawing Tools</div><div class="mb-dtg">' + bs.filter(function (b) { return CTL.indexOf(b.dataset.dt) < 0 && b.dataset.dt !== "mag"; }).map(tile).join("") + '</div>' +
          '<div class="mb-dts">Drawing Controls</div><div class="mb-dtg">' + CTL.filter(function (k) { return by[k]; }).map(function (k) { return tile(by[k]); }).join("") + '</div>';
        pen.classList.toggle("drawing", !!$("button.on[data-dt^='ca']", tools)); }
      if (tools) { dtRender(); new MutationObserver(dtRender).observe(tools, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }); }
      function penSheet(on) { if (!on) { if (BS.is(dt)) BS.close(); return; } BS.open(dt, { home: park, btn: pen, bg: csBg(), cls: "mb-bs-cs" }); }
      pen.onclick = function () { penSheet(!BS.is(dt)); };
      dt.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      /* Delete (Dami 12-13): locked drawings stay unless you say all; a bottom chooser with "Delete All Drawings" on top */
      var dq = document.createElement("div"); dq.className = "pf-share-m"; dq.id = "mb-delq"; dq.hidden = true; park.appendChild(dq);
      function delAsk() { var ids = Object.keys(chDrawRec); if (!ids.length) { penSheet(false); return; } var nl = ids.filter(function (id) { return !chDrawRec[id].l; }).length;
        setTimeout(function () { penSheet(false); }, SHUT); setTimeout(function () { dq.innerHTML = '<div class="mb-pt mb-pt-s">Delete Drawings</div><button type="button" data-mbdel="all"><b>Delete All Drawings</b><span>' + ids.length + (ids.length === 1 ? ' drawing' : ' drawings') + ', locked ones too</span></button>' +
          '<button type="button" data-mbdel="free"' + (nl ? '' : ' disabled') + '><b>Delete Unlocked Drawings</b><span>' + nl + ' unlocked · the locked ones stay</span></button>'; dq.hidden = false; }, SHUT + 380); }
      dq.addEventListener("click", function (e) { var b = e.target.closest("[data-mbdel]"); if (!b || b.disabled) return; setTimeout(function () { dq.hidden = true; }, SHUT); if (!chChart) return;
        if (b.dataset.mbdel === "all") chDrawClear(); else { chDrawBusy = true; Object.keys(chDrawRec).forEach(function (id) { if (!chDrawRec[id].l) { try { chChart.removeOverlay({ id: id }); } catch (er) {} delete chDrawRec[id]; } }); chDrawBusy = false; }
        try { chSel = null; chDbar.hidden = true; } catch (er) {} chDrawSave(); });
      dt.addEventListener("click", function (e) { var b = e.target.closest("[data-mbdt]"); if (!b) return; if (b._eat && Date.now() - b._eat < 600) return; var k = b.dataset.mbdt; if (k === "tbx") { setTimeout(function () { penSheet(false); }, SHUT); setTimeout(function () { TBX.open(null); }, SHUT + 380); return; } var src = tools && $('button[data-dt="' + k + '"]', tools); if (!src) return; if (k === "trash") { delAsk(); return; }
        src.click(); if (CTL.indexOf(k) < 0 || k === "trash") setTimeout(function () { penSheet(false); }, SHUT); });
      /* the watchlist: its button opens it in the sheet as tiles; a pick or a tap on the chart closes it */
      var side = document.getElementById("cs-side");
      document.addEventListener("click", function (e) { var b = e.target.closest("#cs-wl"); if (!b || !side) return; e.stopImmediatePropagation();
        if (BS.is(side)) { BS.close(); return; } if (side.hidden) { chnSideOn = true; try { chnSave(); } catch (er) {} } chnSide(); if (side.hidden) return;
        BS.open(side, { bg: csBg(), cls: "mb-bs-cs mb-bs-wl", btn: b }); }, true);
      if (side) side.addEventListener("click", function (e) { if (e.target.closest("[data-wl], [data-addwl]")) setTimeout(function () { if (BS.is(side)) BS.close(); }, SHUT); });
      /* the drawing settings and the chart settings (gear): the desktop shows and hides them, the sheet follows */
      [typeof chSet !== "undefined" && chSet, typeof chDset !== "undefined" && chDset].forEach(function (el) { if (!el) return;
        new MutationObserver(function () { if (!el.hidden && !BS.is(el)) BS.open(el, { bg: csBg(), cls: "mb-bs-cs mb-bs-set", onClose: function () { if (!el.hidden) el.hidden = true; } }); else if (el.hidden && BS.is(el)) BS.close(); })
          .observe(el, { attributes: true, attributeFilter: ["hidden"] }); });
      /* Dami 12-16: the scope switch (Only This Asset / All Assets) has one copper mark that glides to the side you pick; the settings are drawn anew on a pick, so the mark starts where the old one was */
      (function () { if (typeof chSet === "undefined" || !chSet) return; var from = null;
        function place() { var sc = $(".cs-scope", chSet); if (!sc) return; var on = $("button.on", sc); if (!on) return; var m = $(".mb-scm", sc);
          if (!m) { m = document.createElement("i"); m.className = "mb-scm"; sc.insertBefore(m, sc.firstChild); sc.classList.add("mb-scg"); }
          var to = { l: on.offsetLeft, t: on.offsetTop, w: on.offsetWidth, h: on.offsetHeight }; m.style.top = to.t + "px"; m.style.height = to.h + "px";
          if (from && from.w) { m.style.transition = "none"; m.style.left = from.l + "px"; m.style.width = from.w + "px"; void m.offsetWidth; m.style.transition = ""; }
          m.style.left = to.l + "px"; m.style.width = to.w + "px"; from = null; }
        chSet.addEventListener("click", function (e) { var b = e.target.closest("[data-scope]"); if (!b || b.disabled) return; var on = $(".cs-scope button.on", chSet); from = on ? { l: on.offsetLeft, w: on.offsetWidth } : null; }, true);
        new MutationObserver(function () { requestAnimationFrame(place); }).observe(chSet, { childList: true, attributes: true, attributeFilter: ["hidden"] }); })();
      /* the watchlist has its own button (a bookmark): right of the filter in the picker, and the same icon at the top on a chart, never lit there; the filter keeps only the kinds of chart, and a pick there closes it */
      var WL_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2-6.5 4.2v-16a1 1 0 0 1 1-1z"/></svg>'; /* a bookmark */
      var wlTop = document.getElementById("cs-wl"); if (wlTop) { wlTop.innerHTML = WL_ICON; wlTop.classList.add("mb-wli"); wlTop.setAttribute("aria-label", "Watchlist"); wlTop.title = "Watchlist"; }
      var PH_TXT = "Search everything: a coin, a stock and Gold", phCtx = null;
      function phFit(inp) { /* shrinks only the hint's letters until the whole sentence fits the field (13px at most, 9.5px at least) */
        var cs = getComputedStyle(inp), w = inp.offsetWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth) - 2; if (!(w > 0)) return;
        phCtx = phCtx || document.createElement("canvas").getContext("2d"); phCtx.font = cs.fontWeight + " 13px " + cs.fontFamily;
        var t = phCtx.measureText(inp.placeholder).width, fs = Math.max(9.5, Math.min(13, Math.floor(13 * w / t * 4) / 4));
        inp.style.setProperty("--mb-phfs", fs + "px"); }
      function wlBtn() { var fb = $(".csn-fbtn[data-fbtn]", pick); if (!fb) return; var b = $(".mb-wlb", pick);
        if (!b) { fb.insertAdjacentHTML("afterend", '<button type="button" class="csn-fbtn mb-wlb" aria-label="Watchlist" title="Watchlist">' + WL_ICON + '</button>'); b = $(".mb-wlb", pick); }
        var sq = $(".csn-search", pick); if (sq) { if (sq.placeholder !== PH_TXT) sq.placeholder = PH_TXT; if (!sq._mbph) { sq._mbph = 1; if (window.ResizeObserver) new ResizeObserver(function () { phFit(sq); }).observe(sq); } phFit(sq); } /* Dami 12-18: the whole hint fits, no cut-off "Gol" */
        var sw = $(".csn-sw", pick); if (sw && b.parentNode !== sw) sw.appendChild(b); /* Dami 12-12: the watchlist inside the search field, the filter on its own at the far right */
        b.classList.toggle("on", !!chnF.watch); b.setAttribute("aria-pressed", chnF.watch ? "true" : "false");
        var n = chnFOn() - (chnF.watch ? 1 : 0), i = $(".csn-fbtn:not(.mb-wlb) i", pick); if (i) i.textContent = n ? n : ""; fb.classList.toggle("on", !!n); } /* the filter's count without the watchlist */
      if (typeof chnRender === "function") { var cnr0 = chnRender; chnRender = function () { var r = cnr0.apply(this, arguments); wlBtn(); return r; }; }
      pick.addEventListener("click", function (e) {
        if (e.target.closest(".mb-wlb")) { e.stopPropagation(); chnF.watch = !chnF.watch; chnFSave(); var pp = $(".csn-fpop", pick); if (pp) pp.hidden = true; chnRender(); pick.scrollTop = 0; var rs = $(".csn-res", pick); if (rs) { rs.classList.remove("mb-swap"); void rs.offsetWidth; rs.classList.add("mb-swap"); } return; } /* Dami 12-13: the list changes softly, no jump cut */
        if (e.target.closest("[data-flt], [data-fall]")) setTimeout(function () { var pp = $(".csn-fpop", pick); if (pp) pp.hidden = true; }, 0); }, true);
      wlBtn();
      /* ---- hold a watchlist tile (in the sheet) or a chart tile (in the list) (Dami 12-12): its border fills in copper from the bottom, up both sides, meeting at the top;
         then a small window from the bottom: Remove from Watchlist, or Add to Watchlist (several watchlists: the window grows and lists them). The + on the tiles is gone on the phone ---- */
      (function () { var CU = "#c9a45c", HOLD = 560, WAIT = 140, lp = null, lit = null, eatAt = 0;
        document.body.insertAdjacentHTML("beforeend", '<div id="mb-wlm"><div class="mb-wlm-in"><div class="mb-bs-top"><i class="mb-bs-pill"></i></div><div class="mb-wlm-c"></div></div></div>');
        var wm = $("#mb-wlm"), box = $(".mb-wlm-in", wm), ct = $(".mb-wlm-c", wm), wid = null;
        /* Dami 12-16: no lens here any more (it lit above the button): the options press like every other button of the Charts tab (mbTap) */
        function rim(el) { var w = el.offsetWidth, h = el.offsetHeight, r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2), i = 0.75, m = w / 2;
          var L = "M" + m + " " + (h - i) + "H" + (r + i) + "A" + (r - i) + " " + (r - i) + " 0 0 1 " + i + " " + (h - r) + "V" + r + "A" + (r - i) + " " + (r - i) + " 0 0 1 " + (r + i) + " " + i + "H" + m;
          var R = "M" + m + " " + (h - i) + "H" + (w - r - i) + "A" + (r - i) + " " + (r - i) + " 0 0 0 " + (w - i) + " " + (h - r) + "V" + r + "A" + (r - i) + " " + (r - i) + " 0 0 0 " + (w - r - i) + " " + i + "H" + m;
          var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "mb-rim"); s.setAttribute("viewBox", "0 0 " + w + " " + h); s.setAttribute("width", w); s.setAttribute("height", h);
          s.innerHTML = [L, R].map(function (d) { return '<path d="' + d + '" pathLength="1" fill="none" style="stroke:var(--mbcu,' + CU + ')" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>'; }).join("");
          s.style.left = -(parseFloat(getComputedStyle(el).borderLeftWidth) || 0) + "px"; s.style.top = -(parseFloat(getComputedStyle(el).borderTopWidth) || 0) + "px"; el.appendChild(s); return s; }
        function fill(s, on, ms) { [].forEach.call(s.querySelectorAll("path"), function (p) { p.style.transition = "stroke-dashoffset " + ms + "ms " + (on ? "cubic-bezier(.45,0,.35,1)" : "ease-out"); p.style.strokeDashoffset = on ? "0" : "1"; }); }
        function unlit(el) { var s = el && el.querySelector(".mb-rim"); if (!s) return; el.classList.remove("mb-lit"); s.style.opacity = "0"; setTimeout(function () { if (s.parentNode) s.remove(); }, 320); }
        function idOf(el) { return el.dataset.ch || el.dataset.wl; }
        function stop(fast) { if (!lp) return; var l = lp; lp = null; clearTimeout(l.t0); clearTimeout(l.t1);
          if (!fast && l.s && !l.done && performance.now() - l.t > 340) eatAt = Date.now(); /* Dami 12-16: let go just before the menu = no menu and no pick either (it used to pick the tool and light it) */ if (l.s && !l.done) { fill(l.s, false, fast ? 120 : 220); setTimeout(function () { if (l.s.parentNode && !l.el.classList.contains("mb-lit")) l.s.remove(); }, 260); } }
        document.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button !== 0) return; if (wm.classList.contains("on")) return;
          var el = e.target.closest("#cs-pick .csn-tile, #mb-bs .cs-side .csn-row, #mb-bs .mb-dtile"), bt = e.target.closest("button"); if (!el || (bt && bt !== el)) return; stop(true); /* Dami 12-12: a drawing tool held the same way, for the Favorites */
          var l = lp = { el: el, x: e.clientX, y: e.clientY, id: e.pointerId, t: performance.now() };
          l.t0 = setTimeout(function () { if (lp !== l) return; l.s = rim(el); void l.s.getBoundingClientRect(); fill(l.s, true, HOLD);
            l.t1 = setTimeout(function () { if (lp !== l) return; l.done = 1; lp = null; eatAt = Date.now(); el.classList.add("mb-lit"); if (navigator.vibrate) navigator.vibrate(12); menu(el); }, HOLD + 30); }, WAIT); }, true);
        document.addEventListener("pointermove", function (e) { if (lp && e.pointerId === lp.id && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 9) stop(true); }, true);
        ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function (e) { if (lp && e.pointerId === lp.id) stop(); }, true); });
        document.addEventListener("scroll", function () { if (lp) stop(true); }, true);
        document.addEventListener("contextmenu", function (e) { if (e.target.closest && e.target.closest("#cs-pick .csn-tile, #mb-bs .cs-side .csn-row, #mb-bs .mb-dtile")) e.preventDefault(); }, true);
        document.addEventListener("click", function (e) { if (Date.now() - eatAt < 650) { e.preventDefault(); e.stopImmediatePropagation(); } }, true); /* the finger lifting after a hold opens no chart and does not hit the new window */
        /* the window: as tall as what it shows; when it changes, it grows (or shrinks) to the new content with a soft overshoot */
        function show(html) { var h0 = box.offsetHeight; ct.innerHTML = html; if (!wm.classList.contains("on")) return; var h1 = box.offsetHeight; if (Math.abs(h1 - h0) < 2) return;
          box.style.transition = "none"; box.style.height = h0 + "px"; void box.offsetHeight; box.style.transition = "height .36s cubic-bezier(.22,1,.36,1)"; box.style.height = h1 + "px"; ct.classList.remove("mb-wlm-in2"); void ct.offsetWidth; ct.classList.add("mb-wlm-in2");
          clearTimeout(box._t); box._t = setTimeout(function () { box.style.height = ""; box.style.transition = ""; }, 520); }
        function inAny(id) { return chnGroups.some(function (g) { return g.ids.indexOf(id) > -1; }); }
        function name() { var x = chAssetById(wid); return esc(x ? x.label || x.id : wid); }
        function opt(k, t, sub, cls) { return '<button type="button" class="mb-wlm-o' + (cls || "") + '" ' + k + '><b>' + t + '</b><span>' + sub + '</span></button>'; }
        function main(fromSide) { var g = chnGroups.filter(function (x) { return x.ids.indexOf(wid) > -1; })[0]; /* Dami 12-12: an asset sits in one watchlist only */
          return g ? opt('data-wlm="rm"', "Remove from Watchlist", name() + (chnGroups.length > 1 ? " · " + esc(g.n) : "")) : fromSide ? '' : opt('data-wlm="add"', "Add to Watchlist", name()); }
        function lists() { return chnGroups.map(function (g, gi) { var on = g.ids.indexOf(wid) > -1;
            return opt('data-wlg="' + gi + '"', esc(g.n), g.ids.length + " asset" + (g.ids.length === 1 ? "" : "s") + (on ? " · " + name() + " is in it" : ""), on ? " on" : ""); }).join(""); }
        function menu(el) { box.style.background = csBg(); if (el.classList.contains("mb-dtile")) { var fk = el.dataset.mbdt; wm._el = el; wm._fav = fk; wid = null; var fon = fav.indexOf(fk) > -1; show(ttl(esc(TL[fk] || fk)) + opt('data-wlm="fav"', fon ? "Remove from Favorites" : "Add to Favorites", fon ? "Takes it out of your Favorites" : "Puts it on top of the Drawings")); up(); return; }
          wm._fav = null; wid = idOf(el); wm._el = el; wm._side = !!el.closest(".cs-side"); show(ttl(name()) + main(wm._side)); up(); }
        function ttl(t) { return '<div class="mb-pt mb-pt-s">' + t + '</div>'; }
        /* Dami 12-16: it rises and sinks like the Bottom Popup Window, no pop */
        function up() { box.style.height = ""; clearTimeout(wm._t); wm.classList.add("on"); void box.offsetHeight; wm.classList.add("in"); }
        function close() { if (!wm.classList.contains("on") || !wm.classList.contains("in")) return; wm.classList.remove("in"); unlit(wm._el); wm._el = null; clearTimeout(wm._t); wm._t = setTimeout(function () { wm.classList.remove("on"); }, 430); }
        var pl = $(".mb-bs-top", box), py = null; pl.addEventListener("pointerdown", function (e) { py = e.clientY; e.preventDefault(); try { pl.setPointerCapture(e.pointerId); } catch (er) {} });
        pl.addEventListener("pointermove", function (e) { if (py == null) return; box.style.transition = "none"; box.style.transform = "translateY(" + Math.max(0, e.clientY - py) + "px)"; });
        ["pointerup", "pointercancel"].forEach(function (t) { pl.addEventListener(t, function (e) { if (py == null) return; var d = e.clientY - py; py = null; box.style.transition = ""; box.style.transform = ""; if (d > 40 || Math.abs(d) < 6) close(); }); });
        function save() { chnGSave(); chnRender(); chnSide(); }
        /* FLIP: where every tile, row and heading stands before a change, and after it; each then glides from the old place to the new one */
        function flipEls() { var m = {}, n = {}; $$("#cs-pick .csn-tile[data-ch], #cs-pick .csn-gh, #cs-pick .csn-h2, #mb-bs .cs-side .csn-row[data-wl], #mb-bs .cs-side .csn-sg, #mb-bs .cs-side .csn-add, #cs-pick [data-gnew]").forEach(function (el) {
            var k = (el.closest("#cs-pick") ? "p|" : "s|") + (el.dataset.ch || el.dataset.wl || el.className + ":" + el.textContent.trim().slice(0, 40)); n[k] = (n[k] || 0) + 1; m[k + "#" + n[k]] = el; }); return m; }
        function flip(change) { var A = flipEls(), R = {}; Object.keys(A).forEach(function (k) { R[k] = A[k].getBoundingClientRect(); }); change(); var B = flipEls();
          Object.keys(B).forEach(function (k) { var el = B[k], r0 = R[k]; if (!r0 || !el.animate) return; var r1 = el.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
            el.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" }); }); }
        wm.addEventListener("click", function (e) { var b = e.target.closest("[data-wlm], [data-wlg]"); if (!b) { if (e.target === wm) close(); return; }
          if (b.dataset.wlg != null) { var g = chnGroups[+b.dataset.wlg]; if (!g) return; var i = g.ids.indexOf(wid); if (i < 0) { chnGroups.forEach(function (o) { var j = o.ids.indexOf(wid); if (j > -1) o.ids.splice(j, 1); }); g.ids.push(wid); save(); } setTimeout(close, SHUT); return; }
          var k = b.dataset.wlm;
          if (k === "fav") { var fk = wm._fav, fi = fav.indexOf(fk); setTimeout(close, SHUT); if (!fk) return; /* Dami 12-16: the tile glides into the Favorites, or fades out of them */
            setTimeout(function () { var ft = $('.mb-dtile[data-mbdt="' + fk + '"]', dt), fg = $(".mb-dtg", dt), inFav = ft && fg && ft.parentNode === fg;
              var put = function () { var j = fav.indexOf(fk); if (fi > -1) { if (j > -1) fav.splice(j, 1); } else if (j < 0) fav.push(fk); try { localStorage.setItem(FAV_KEY, JSON.stringify(fav)); } catch (er) {} dtRender();
                if (fi < 0) { var nt = $('.mb-dtile[data-mbdt="' + fk + '"]', dt); if (nt) nt.classList.add("mb-fin"); } };
              if (fi > -1 && inFav && ft.animate) ft.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.8)" }], { duration: 260, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }).onfinish = put; else put(); }, SHUT + 300); return; }
          if (k === "rm") { var rid = wid, rel = wm._el, gone = rel && (rel.closest(".cs-side") || chnF.watch); setTimeout(close, SHUT); /* Dami 12-13: the tile fades away, the others slide to their new places (no teleport) */
            var doIt = function () { flip(function () { chnGroups.forEach(function (o) { var j = o.ids.indexOf(rid); if (j > -1) o.ids.splice(j, 1); }); save(); }); };
            if (gone && rel.animate) { var an = rel.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.82)" }], { duration: 260, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }); an.onfinish = doIt; } else doIt(); return; }
          if (k === "add") { var free = chnGroups.filter(function (g) { return g.ids.indexOf(wid) < 0; }); if (chnGroups.length > 1) { setTimeout(function () { show(ttl("Choose a Watchlist") + lists()); }, SHUT); return; } if (free[0]) { free[0].ids.push(wid); save(); } setTimeout(close, SHUT); } });
        (function () { var seen = {}, ch = false; chnGroups.forEach(function (g) { g.ids = g.ids.filter(function (id) { if (seen[id]) { ch = true; return false; } return (seen[id] = 1); }); }); if (ch) { try { chnGSave(); } catch (er) {} } })(); /* an asset that was in several watchlists stays only in the first */
      })();
      /* chart or picker: the bar shows what fits */
      function mode() { var on = !cs.hidden && (pick.hidden || getComputedStyle(pick).display === "none"); if (!on && tp) tpOff(); /* the chart closed or the list opened: the crosshair is put away */ H.classList.toggle("mb-csc", on); if (!on && BS.is(dt)) BS.close(true); if (cs.hidden && BS.cls("mb-bs-cs")) BS.close(true);
        var sb = $(".csn-bar", pick); if (sb && !sb._mb) { sb._mb = 1; sb.style.background = csBg(); } }
      new MutationObserver(mode).observe(cs, { attributes: true, attributeFilter: ["hidden", "class"] }); new MutationObserver(mode).observe(pick, { attributes: true, attributeFilter: ["hidden", "style", "class"], childList: true }); mode();
      /* the legend at the top left: Open, High, Low, Close; the time stands in the crosshair already */
      var st0 = chStyles; chStyles = function () { var st = st0.apply(this, arguments), tp = st && st.candle && st.candle.tooltip, cu = tp && tp.custom, cut = function (l) { return (l || []).filter(function (x) { return x.title !== "time" && x.title !== "volume"; }); };
        if (tp && cu) tp.custom = typeof cu === "function" ? function () { return cut(cu.apply(this, arguments)); } : cut(cu); return st; };
      try { if (chChart && chAsset) chApply(); } catch (er) {}

      var area = document.getElementById("cs-chart"), drawing = function () { return tools && $("button.on[data-dt^='ca']", tools); };
      /* where a finger lands: the price scale (right), the date row (bottom) or the chart itself; in the chart's own pixels */
      function zone(x, y) { if (!chChart) return null; try { var r = area.getBoundingClientRect(), px = x - r.left, py = y - r.top, m = chChart.getSize("candle_pane", "main"), ya = chChart.getSize("candle_pane", "yAxis"), xa = chChart.getSize("x_axis_pane");
          if (ya && ya.width && px >= ya.left && py >= ya.top && py <= ya.top + ya.height) return { z: "y", m: m, r: r };
          if (xa && xa.height && py >= xa.top && px < (ya ? ya.left : r.width)) return { z: "x", m: m, r: r };
          if (m && px >= m.left && px <= m.left + m.width && py >= m.top && py <= m.top + m.height) return { z: "m", m: m, r: r }; } catch (e) {} return null; }
      /* a mouse event the chart reads as a real one, inside the chart's area */
      function fire(type, x, y, z, btns) { var r = z.r, cx = Math.max(r.left + z.m.left + 1, Math.min(r.left + z.m.left + z.m.width - 1, x)), cy = Math.max(r.top + z.m.top + 1, Math.min(r.top + z.m.top + z.m.height - 1, y)), t = document.elementFromPoint(cx, cy);
        if (!t || !area.contains(t)) t = $("canvas", area) || area;
        if (type === "mousemove" && !z.in) { z.in = 1; for (var q = t; q && q !== area.parentNode; q = q.parentNode) q.dispatchEvent(new MouseEvent("mouseenter", { clientX: cx, clientY: cy, view: window })); } /* the chart listens to moves only after the mouse entered it, which a finger never does */
        t.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window, clientX: cx, clientY: cy, screenX: cx, screenY: cy, button: 0, buttons: btns || 0 })); }
      /* a press on the price scale, the date row, or with a drawing tool: handled here from start to end, so the chart's own handling (which stops at the scale's edge) stays out */
      var pg = null, yTap = 0;
      area.addEventListener("pointerdown", function (e) { if (pg || (e.pointerType === "mouse" && e.button !== 0)) return; var z = zone(e.clientX, e.clientY); if (!z) return;
        var drw = z.z === "m" && drawing(); if (z.z === "m" && !drw && !tp) return;
        if (z.z === "m" && !drw) { tpStart(e, z, false); return; } /* the crosshair is out: the chart is a trackpad (Dami 12-16) */
        if (drw && tp) tpOff();
        pg = { z: z, kind: drw ? "d" : z.z, id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, moved: false }; try { area.setPointerCapture(e.pointerId); } catch (er) {}
        if (pg.kind === "y") { try { var ax = chChart.getDrawPaneById("candle_pane").getAxisComponent(), r0 = ax.getRange(); pg.ax = ax; pg.r0 = r0 ? Object.assign({}, r0) : null; } catch (er) { pg.r0 = null; } }
        if (pg.kind === "x") { try { var dl = chChart.getDataList(), lx = chChart.convertToPixel({ dataIndex: dl.length - 1 }, { paneId: "candle_pane" }).x; pg.ax0 = Math.max(1, Math.min(z.m.width - 1, lx)); } catch (er) { pg.ax0 = z.m.width - 1; } } /* the newest bar (or the edge, when it is off screen) stays where it is */
        if (pg.kind === "d") { fire("mousemove", e.clientX, e.clientY, z); fire("mousedown", e.clientX, e.clientY, z, 1); fire("mouseup", e.clientX, e.clientY, z); } /* the first point where the finger lands */
      }, true);
      area.addEventListener("pointermove", function (e) { if (!pg || e.pointerId !== pg.id) return; e.preventDefault(); if (Math.hypot(e.clientX - pg.x0, e.clientY - pg.y0) > 6) pg.moved = true;
        if (pg.kind === "t") { tpMove(e); return; }
        if (pg.kind === "d") { fire("mousemove", e.clientX, e.clientY, pg.z); return; } /* the drawing follows the finger: the box or line is seen while it is sized */
        if (pg.kind === "x") { var d = e.clientX - pg.lx; pg.lx = e.clientX; if (d) try { chChart.getChartStore().getTimeScaleStore().zoom(-d * 0.037, { x: pg.ax0, y: 0 }); } catch (er) {} return; } /* the bars only get wider or narrower, at the same speed wherever the finger started; the newest bar stays where it is */
        if (pg.kind === "y" && pg.r0 && pg.ax) { var r0 = pg.r0, S = Math.exp((e.clientY - pg.y0) * 0.0045), I = r0.range * S, w = (I - r0.range) / 2, f = r0.from - w, t = r0.to + w, a = pg.ax;
          try { a.setRange({ from: f, to: t, range: I, realFrom: a.convertToRealValue(f), realTo: a.convertToRealValue(t), realRange: a.convertToRealValue(t) - a.convertToRealValue(f) }); chChart.adjustPaneViewport(false, true, true, true); } catch (er) {} } }, true); /* the scale keeps following when the thumb leaves it */
      function pgEnd(e) { if (!pg || (e.pointerId != null && e.pointerId !== pg.id)) return; var s = pg; pg = null; pgUntil = e.pointerType === "mouse" ? 0 : Date.now() + 350; /* after a finger: the mouse events the phone sends after it are held back; a mouse sends none */
        if (s.kind === "t") { clearTimeout(s.tm); if (e.type === "pointerup" && !s.moved && !s.held && Date.now() - s.t0 < 420) tpOff(); return; } /* one tap: the crosshair goes away */
        if (s.kind === "d" && s.moved && e.type === "pointerup" && drawing()) { fire("mousemove", e.clientX, e.clientY, s.z); fire("mousedown", e.clientX, e.clientY, s.z, 1); fire("mouseup", e.clientX, e.clientY, s.z); } /* let go: the second point */
        if (s.kind === "d" && !drawing()) setTimeout(function () { cross(null); }, 30); /* drawn: no crosshair left on the chart */
        if (s.kind === "y" && !s.moved && e.type === "pointerup") { if (Date.now() - yTap < 350 && s.ax) { try { s.ax.setAutoCalcTickFlag(true); chChart.adjustPaneViewport(false, true, true, true); } catch (er) {} yTap = 0; } else yTap = Date.now(); } } /* two taps on the price scale: it fits the candles again */
      area.addEventListener("pointerup", pgEnd, true); area.addEventListener("pointercancel", pgEnd, true);
      var pgUntil = 0; /* meanwhile the chart's own touch and mouse handling gets nothing; synthetic events pass */
      ["touchstart", "touchmove", "touchend", "mousedown", "mousemove", "mouseup", "click", "dblclick", "mouseover", "mouseout", "mouseenter", "mouseleave"].forEach(function (t) { window.addEventListener(t, function (e) { if (!e.isTrusted) return;
        if (!pg && tp && /^mouse(move|over|out|enter|leave)$/.test(t) && e.target.closest && e.target.closest("#cs-chart")) { e.stopImmediatePropagation(); return; } /* the crosshair stays where it was left: a mouse passing over the chart does not move it */
        if (pg && pg.nat && (t === "touchend" || t === "mouseup")) return; /* held on the chart: the chart saw the press, so it sees the release too (or it waits for that finger forever) */
        if (!pg && (Date.now() > pgUntil || t.indexOf("touch") === 0)) return; /* a new touch goes through at once: only the mouse events a phone sends after a touch are held back */ if (e.target.closest && !e.target.closest("#cs-chart")) return;
        e.stopImmediatePropagation(); if (e.cancelable && t !== "mousemove") e.preventDefault(); }, { capture: true, passive: false }); });

      /* the finger (or a mouse in the phone): moved at once = the chart moves; held still = the crosshair, with the time below and the price on the right, until you let go */
      var hold = null, crossOn = false;
      function cross(x, y) { var on = x != null; if (on !== crossOn) { crossOn = on; if (typeof legendTop === "function") legendTop(); } try { var r = area.getBoundingClientRect(); chChart.executeAction("onCrosshairChange", !on ? { x: -1e5, y: -1e5 } : { x: x - r.left, y: y - r.top }); } catch (er) {} }
      /* Dami 12-16: the crosshair as on a laptop's trackpad. Held still: it comes out under the finger. Let go: it stays, with Open, High, Low, Close at the top left.
         Any finger on the chart then moves it by as much as the finger moves (it never jumps to the finger), the chart stands still. One tap: it goes away. Held still again: it comes back under the finger */
      var tp = null; /* where the crosshair stands (page pixels), while it is out */
      function tpBox() { try { var r = area.getBoundingClientRect(), m = chChart.getSize("candle_pane", "main"); return { l: r.left + m.left + 1, r: r.left + m.left + m.width - 1, t: r.top + m.top + 1, b: r.top + m.top + m.height - 1 }; } catch (er) { return null; } }
      function tpSet(x, y) { var b = tpBox(); if (b) { x = Math.max(b.l, Math.min(b.r, x)); y = Math.max(b.t, Math.min(b.b, y)); } tp = { x: x, y: y }; cross(x, y); }
      function tpOff() { tp = null; cross(null); }
      function tpStart(e, z, nat) { var p = pg = { z: z, kind: "t", id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, t0: Date.now(), moved: false, held: nat, nat: nat }; try { area.setPointerCapture(e.pointerId); } catch (er) {}
        if (!nat) p.tm = setTimeout(function () { if (pg !== p || p.moved) return; p.held = true; tpSet(p.lx, p.ly); if (navigator.vibrate) navigator.vibrate(10); }, 420); } /* held still with the crosshair out: it comes to the finger */
      function tpMove(e) { var p = pg; if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 5) { p.moved = true; clearTimeout(p.tm); } if (!p.moved && !p.held) return; /* a tap may wobble a little */ var dx = e.clientX - p.lx, dy = e.clientY - p.ly; p.lx = e.clientX; p.ly = e.clientY;
        if (tp && (dx || dy)) tpSet(tp.x + dx, tp.y + dy); }
      /* the chart's own crosshair for a finger stays out of it: no crosshair on a long press or a tap of its own (here, a held finger is the crosshair, a tap takes it away) */
      function tchPatch() { var ce = chChart && chChart._chartEvent; if (!ce || ce._mbTp) return; ce._mbTp = 1;
        ce.longTapEvent = function () { return false; }; var tap0 = ce.tapEvent; if (tap0) ce.tapEvent = function () { this._touchCancelCrosshair = true; this._touchCoordinate = null; return tap0.apply(this, arguments); }; }
      tchPatch();
      area.addEventListener("pointerdown", function (e) { if (pg || tp || (e.pointerType === "mouse" && e.button !== 0) || !e.isTrusted || drawing()) return; /* drawing: the press belongs to the drawing */ tchPatch(); var z = zone(e.clientX, e.clientY); if (!z || z.z !== "m") return;
        var h = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }, mv = function (ev) { if (ev.pointerId === h.id && Math.hypot(ev.clientX - h.x, ev.clientY - h.y) > 5) { h.moved = true; done(); } }, done = function () { clearTimeout(h.tm); area.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", up, true); }, up = function (ev) { if (ev.pointerId === h.id) done(); };
        area.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", up, true);
        h.tm = setTimeout(function () { done(); if (h.moved || drag || pg || drawing()) return; /* held on a drawing: it is about to be moved, no crosshair (it swallowed the moves and the line stood still, Dami 12-16) */
          tpStart({ pointerId: h.id, clientX: h.x, clientY: h.y }, z, true); tpSet(h.x, h.y); if (navigator.vibrate) navigator.vibrate(10); }, 420); }, true);

      /* ==== Dami 12-12: the Chart Viewer reworked ==== */
      var SAT = (function () { var d = document.createElement("div"); d.style.cssText = "position:absolute;visibility:hidden;height:var(--sat)"; document.body.appendChild(d); var h = d.offsetHeight; d.remove(); return h; })();
      /* the X floats over the chart in glass, top left; it closes the charts (back to the tab). The list keeps its settings in a second glass button */
      cs.insertAdjacentHTML("beforeend", '<button type="button" id="mb-csx" class="mb-glb" aria-label="Close">' + SV('<path d="M17.5 6.5l-11 11M6.5 6.5l11 11"/>', 2.1) + '</button>' +
        '<button type="button" id="mb-csg2" class="mb-glb" aria-label="Settings of the list">' + $("#mb-cs-gear").innerHTML + '</button>');
      function wig(b) { b.classList.remove("mb-wig"); void b.offsetWidth; b.classList.add("mb-wig"); clearTimeout(b._wt); b._wt = setTimeout(function () { b.classList.remove("mb-wig"); }, 700); }
      $$(".mb-glb", cs).forEach(function (b) { b.addEventListener("pointerdown", function () { wig(b); }); });
      $("#mb-csx").onclick = function () { wig(this); if (BS.on()) BS.close(true); var x = document.getElementById("cs-close"); if (x) x.click(); }; /* Dami 12-18: the X always leaves the charts at once, also from a chart (the list is one tap away via the search bar bottom left) */
      $("#mb-csg2").onclick = function () { var g = document.getElementById("cs-gear"); if (g) g.click(); };

      /* the timeframe on a timeframe change: the old candles keep their zoom until the new timeframe is there, then the new one comes in fitted (before, the old candles were refitted first) */
      function bgPatch() { if (!chChart || chChart._mbBg) return; try { var w = chChart.getDrawPaneById("candle_pane").getMainWidget(), v = w && w._overlayView; if (!v) return; chChart._mbBg = 1;
          var gc = v.getCompleteOverlays, dr = v._drawOverlay, di = v.drawImp, cand = function (ctx) { try { w.updateMainContent(ctx); } catch (er) {} };
          v.getCompleteOverlays = function (s, p) { var l = gc.call(this, s, p) || [], b = l.filter(isBg); this._mbC = b.length ? 1 : 0; return b.length ? b.concat(l.filter(function (o) { return !isBg(o); })) : l; };
          v._drawOverlay = function (ctx, o) { if (this._mbC && !isBg(o)) { this._mbC = 0; cand(ctx); } var a = [].slice.call(arguments); if (a.length > 13 && a[13]) a[12] = a[13]; return dr.apply(this, a); }; /* the handles only on the chosen drawing, never just because a mouse is over it (Dami 12-13) */
          v.drawImp = function (ctx) { this._mbC = 0; var r = di.apply(this, arguments); if (this._mbC) { this._mbC = 0; cand(ctx); } return r; }; } catch (er) {} }
      function isBg(o) { var r = o && chDrawRec[o.id]; return !!(r && r.bg); } /* a drawing sent to the background: drawn first, then the candles over it, then the other drawings */
      var shw0 = chShow; chShow = function () { var keep = null; try { if (chChart && chShown) keep = Object.assign({}, chChart.getDrawPaneById("candle_pane").getAxisComponent().getRange()); } catch (er) {}
        var r = shw0.apply(this, arguments); bgPatch(); hitPatch(); tchPatch(); legendTop(); if (tp) setTimeout(function () { if (tp) cross(tp.x, tp.y); }, 0); /* new candles: the crosshair stays where it was left */
        if (keep && keep.range) try { chChart.getDrawPaneById("candle_pane").getAxisComponent().setRange(keep); chChart.adjustPaneViewport(false, true, true, false); } catch (er) {}
        if (typeof undoUi === "function") undoUi(); return r; };

      /* the legend at the top left (Open, High, Low, Close): only while the crosshair is out; below the status bar */
      var st1 = chStyles; chStyles = function () { var st = st1.apply(this, arguments), tp = st && st.candle && st.candle.tooltip; if (tp) { tp.showRule = crossOn && !drag ? "follow_cross" : "none"; tp.offsetTop = lgTop(); tp.offsetLeft = 12; /* Dami 12-13: under the X */ } return st; };
      function lgTop() { try { var r = document.getElementById("mb-csx").getBoundingClientRect(), c = chEl.chart.getBoundingClientRect(); if (r.height) return Math.round(r.bottom - c.top + 8); } catch (er) {} return SAT + 56; }
      function legendTop() { try { var S = chChart && chChart.getStyles(), tp = S && S.candle && S.candle.tooltip; if (tp) { if (window.__mbLay) window.__mbLay(tp); tp.showRule = crossOn && !drag ? "follow_cross" : "none"; tp.offsetTop = lgTop(); tp.offsetLeft = 12; /* Dami 12-13: under the X */ } } catch (er) {} } /* set in place: setStyles would lay the whole chart out again, and a tap on a drawing made it twitch (Dami 12-12) */

      /* moving a drawing: no crosshair, no lines through the chart. No direction arrows or resize cursors (Dami 12-18: a phone has no mouse) */
      var drag = null, lastP = { x: 0, y: 0, t: "touch" };
      area.addEventListener("pointermove", function (e) { lastP = { x: e.clientX, y: e.clientY, t: e.pointerType }; }, true);
      area.addEventListener("pointerdown", function (e) { lastP = { x: e.clientX, y: e.clientY, t: e.pointerType }; }, true);
      function dragOn(ov) { if (drag) return; drag = { dir: null };
        try { var S = chChart.getStyles(); drag.cross = S.crosshair.show; S.crosshair.show = false; } catch (er) {} legendTop(); }
      function dragOff() { if (!drag) return; var d = drag; drag = null; try { chChart.getStyles().crosshair.show = d.cross !== false; } catch (er) {} legendTop(); }
      window.addEventListener("pointerup", function () { if (drag) setTimeout(dragOff, 0); }, true); window.addEventListener("pointercancel", function () { if (drag) dragOff(); }, true);
      function hook(id) { hitPatch(); var ov = id && chChart && chChart.getOverlayById(id); if (!ov || ov._mbh) return; ov._mbh = 1; var s0 = ov.onPressedMoveStart, m0 = ov.onPressedMoving, e0 = ov.onPressedMoveEnd;
        ov.onPressedMoveStart = function (e) { if (!this.lock) dragOn(this); return s0 ? s0.call(this, e) : false; };
        ov.onPressedMoving = function (e) { if (!this.lock) { if (!drag) dragOn(this); } return m0 ? m0.call(this, e) : false; };
        ov.onPressedMoveEnd = function (e) { dragOff(); return e0 ? e0.call(this, e) : false; }; }
      /* Dami 12-16: a line is only 2 px wide for the library; a finger or a mouse in the phone missed it by a hair and the chart slid sideways instead. Lines and handles now catch a press a few pixels around them */
      var hitMax = Infinity; /* the overlay view asks the figures first at 0 px, then at 3 px, then at the full reach: with drawings near each other the nearest one wins (Dami 12-16) */
      function hitPatch() { if (!chChart || chChart._mbHit) return; try { var v = chChart.getDrawPaneById("candle_pane").getMainWidget()._overlayView; if (!v || !v.dispatchEvent) return; chChart._mbHit = 1; var d0 = v.dispatchEvent;
          v.dispatchEvent = function (n, e, o) { var ch = this._children || []; try { for (var k = 0; k < 2; k++) { hitMax = k ? 3 : 0; for (var i = ch.length - 1; i > -1; i--) if (ch[i].dispatchEvent(n, e, o)) return true; } } finally { hitMax = Infinity; } return d0.apply(this, arguments); }; } catch (er) {} }
      (function () { function tol() { return Math.min(hitMax, lastP.t === "mouse" ? 6 : 11); }
        function seg(p, a, b) { var dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, k = l ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l)) : 0, x = a.x + k * dx - p.x, y = a.y + k * dy - p.y; return Math.sqrt(x * x + y * y); }
        function wrap(name, near) { var C = window.klinecharts && klinecharts.getFigureClass(name), P = C && C.prototype; if (!P || !P.checkEventOnImp || P._mbTol) return; P._mbTol = 1; var f0 = P.checkEventOnImp;
          P.checkEventOnImp = function (p, a, st) { if (f0.apply(this, arguments)) return true; try { return [].concat(a).some(function (x) { return x && near(p, x, tol()); }); } catch (er) { return false; } }; }
        wrap("line", function (p, x, t) { var c = x.coordinates || []; for (var i = 1; i < c.length; i++) if (seg(p, c[i - 1], c[i]) <= t) return true; return false; });
        wrap("circle", function (p, x, t) { return x.r != null && Math.hypot(p.x - x.x, p.y - x.y) <= x.r + t; }); })();
      var ov1 = chOv; chOv = function (r) { var id = ov1(r); hook(id); if (r && id && r.zl != null) try { chChart.overrideOverlay({ id: id, zLevel: r.zl }); } catch (er) {} return id; };

      /* the ⋯ at the right of a drawing's bar: Send to Foreground (in front of the candles) or Send to Background (behind the candles) */
      var zm = document.createElement("div"); zm.className = "pf-share-m"; zm.id = "mb-zm"; zm.hidden = true; park.appendChild(zm);
      var db0 = chDbarShow; chDbarShow = function () { var r = db0.apply(this, arguments);
        if (!chMulti.length && chDrawRec[chSel] && !chDbar.hidden && !$("[data-mbz]", chDbar)) { chDbar.insertAdjacentHTML("beforeend", '<button type="button" data-mbz="1" title="More" aria-label="More">' + SV('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>', 1.4) + '</button>');
          /* Dami 12-13: colours, width and style live in the Settings; the bar is Settings, Lock, Trash, Magnet, Dots */
          Array.prototype.forEach.call(chDbar.querySelectorAll("input[data-o], select[data-o]"), function (x) { x.remove(); });
          $("[data-mbz]", chDbar).insertAdjacentHTML("beforebegin", '<button type="button" data-mbtbx="1"' + (TBX.any() ? ' class="on"' : '') + ' title="Toolbox" aria-label="Toolbox">' + SV(TBX.ICO, 1.7) + '</button>'); }
        return r; };
      chDbar.addEventListener("click", function (e) { var m = e.target.closest("[data-mbtbx]"); if (!m) return; e.stopPropagation(); var r = chDrawRec[chSel]; TBX.open(r ? r.n : null); }, true);
      /* "No line" for boxes (Dami 12-13): an empty first choice of the line style; lines keep only their three styles */
      var ln0 = chLn; chLn = function (c, w, st) { var o = ln0.apply(this, arguments); if (st === "none") { o.color = "rgba(0,0,0,0)"; o.size = 0; } return o; };
      var ds0 = chDsetShow; chDsetShow = function () { var r0 = ds0.apply(this, arguments), rc = chDrawRec[chSel];
        if (rc && rc.o && /Rect|Range|Price|Long|Short|Circle|Ellipse|Tri|Poly|Box/.test(rc.n)) Array.prototype.forEach.call(chDset.querySelectorAll('select[data-o="style"]'), function (sl) {
          if (!sl.querySelector('option[value="none"]')) { sl.insertAdjacentHTML("afterbegin", '<option value="none">\u00a0</option>'); if (rc.o.style === "none") sl.value = "none"; } }); return r0; };
      chDbar.addEventListener("click", function (e) { if (!e.target.closest("[data-mbz]")) return; e.stopPropagation(); var r = chDrawRec[chSel]; if (!r) return; zm._id = chSel;
        zm.innerHTML = '<div class="mb-pt mb-pt-s">' + esc(CH_TNAME[r.n] || "Drawing") + '</div><button type="button" data-mbzm="layer"><b>Change Layer</b><span>In front of or behind the candles</span></button><button type="button" data-mbzm="vis"><b>Timeframe Visibility</b><span>On which timeframes this drawing shows</span></button>'; zm.hidden = false; }, true);
      function zmLayer(r) { zm.innerHTML = '<div class="mb-pt mb-pt-s">Change Layer</div><button type="button" data-mbzo="fg"' + (r.bg ? '' : ' class="on"') + '><b>Send to Foreground</b><span>In front of the candles and the other drawings</span></button>' +
          '<button type="button" data-mbzo="bg"' + (r.bg ? ' class="on"' : '') + '><b>Send to Background</b><span>Behind the candles</span></button>'; }
      /* Timeframe Visibility (Dami 12-13): per unit on/off and a range, like TradingView without ticks, seconds and ranges */
      var VU = [["m", "Minutes", 59], ["h", "Hours", 24], ["D", "Days", 366], ["W", "Weeks", 52], ["M", "Months", 12]];
      function tfParse(t) { var m = /^(\d+)([mhDWMY])$/.exec(t || ""); if (!m) return null; var n = +m[1], u = m[2]; if (u === "Y") { u = "M"; n *= 12; } return { n: n, u: u }; }
      function visOk(r, t) { var v = r && r.vis, q = tfParse(t); if (!v || !q || !v[q.u]) return true; var x = v[q.u], mx = VU.filter(function (k) { return k[0] === q.u; })[0][2]; if (!x.on) return false; return q.n >= x.lo && (x.hi >= mx || q.n <= x.hi); }
      function visAll() { if (!chChart) return; Object.keys(chDrawRec).forEach(function (id) { try { chChart.overrideOverlay({ id: id, visible: visOk(chDrawRec[id], chTf) }); } catch (er) {} }); }
      var ov9 = chOv; chOv = function (r) { var id = ov9.apply(this, arguments); if (id && r && r.vis && chChart) { try { chChart.overrideOverlay({ id: id, visible: visOk(r, chTf) }); } catch (er) {} } return id; };
      if (chEl.tfs) new MutationObserver(function () { setTimeout(visAll, 0); }).observe(chEl.tfs, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true });
      function zmVis(r) { var v = r.vis || {}; zm.innerHTML = '<div class="mb-pt mb-pt-s">Timeframe Visibility</div><div class="mb-vis">' + VU.map(function (k) { var x = v[k[0]] || { on: 1, lo: 1, hi: k[2] };
          return '<div class="mb-vr" data-u="' + k[0] + '"><label><input type="checkbox" data-von="1"' + (x.on ? ' checked' : '') + '><span>' + k[1] + '</span></label><b>' + x.lo + '</b><div class="mb-dr"><input type="range" data-vlo="1" min="1" max="' + k[2] + '" value="' + x.lo + '"><input type="range" data-vhi="1" min="1" max="' + k[2] + '" value="' + x.hi + '"></div><b>' + x.hi + '</b></div>'; }).join("") + '</div>'; }
      function visRead(r) { var v = {}; Array.prototype.forEach.call(zm.querySelectorAll(".mb-vr"), function (row) { var lo = $("[data-vlo]", row), hi = $("[data-vhi]", row), a = +lo.value, b = +hi.value;
          if (a > b) { if (document.activeElement === hi) a = b; else b = a; lo.value = a; hi.value = b; } var bs = row.querySelectorAll("b"); bs[0].textContent = a; bs[1].textContent = b;
          v[row.dataset.u] = { on: $("[data-von]", row).checked ? 1 : 0, lo: a, hi: b }; row.classList.toggle("off", !v[row.dataset.u].on); }); r.vis = v; }
      zm.addEventListener("click", function (e) { var b = e.target.closest("[data-mbzm]"); if (!b) return; e.stopPropagation(); var r = chDrawRec[zm._id]; if (!r) return; if (b.dataset.mbzm === "layer") zmLayer(r); else zmVis(r); }, true);
      zm.addEventListener("input", function (e) { if (!e.target.closest(".mb-vis")) return; var r = chDrawRec[zm._id]; if (!r) return; visRead(r); visAll(); try { chDrawSave(); } catch (er) {} });
      zm.addEventListener("change", function (e) { if (!e.target.closest(".mb-vis")) return; var r = chDrawRec[zm._id]; if (!r) return; visRead(r); visAll(); try { chDrawSave(); } catch (er) {} });
      zm.addEventListener("click", function (e) { var b = e.target.closest("[data-mbzo]"); if (!b) return; var id = zm._id, r = chDrawRec[id]; setTimeout(function () { zm.hidden = true; }, SHUT); if (!r || !chChart) return;
        var bg = b.dataset.mbzo === "bg", zs = Object.keys(chDrawRec).map(function (k) { return +chDrawRec[k].zl || 0; }); if (bg) r.bg = 1; else delete r.bg;
        r.zl = bg ? Math.min.apply(null, zs) - 1 : Math.max.apply(null, zs) + 1; try { chChart.overrideOverlay({ id: id, zLevel: r.zl }); } catch (er) {} chDrawSave(); try { chChart.resize(); } catch (er) {} });

      /* Undo, and Redo next to it only after an Undo, until the next change (Dami 12-12): every change of the drawings of this chart */
      var U = {}, R = {}, last = {}, ubusy = 0, ub = $("#mb-cs-undo"), rb = $("#mb-cs-redo");
      function ukey() { return chAsset ? chAsset.id : ""; } function unow() { return JSON.stringify(chDraw[ukey()] || []); }
      function undoUi() { var k = ukey(); ub.disabled = !(U[k] && U[k].length); var on = !!(R[k] && R[k].length); if (on !== rb.classList.contains("mb-shw")) rb.classList.toggle("mb-shw", on); }
      var sv0 = chDrawSave; chDrawSave = function () { var k = ukey(), prev = last[k], r = sv0.apply(this, arguments); if (!ubusy && k) { var n = unow(); if (prev != null && n !== prev) { (U[k] = U[k] || []).push(prev); if (U[k].length > 100) U[k].shift(); R[k] = []; } last[k] = n; } undoUi(); return r; };
      var ld0 = chDrawLoad; chDrawLoad = function () { var r = ld0.apply(this, arguments), k = ukey(); if (k && last[k] == null) last[k] = unow(); undoUi(); return r; };
      function ustep(from, to) { var k = ukey(); if (!k || !(from[k] && from[k].length) || !chChart) return; var s = from[k].pop(); (to[k] = to[k] || []).push(unow()); ubusy = 1;
        try { var l = JSON.parse(s); if (l.length) chDraw[k] = l; else delete chDraw[k]; try { localStorage.setItem(CH_DKEY, JSON.stringify(chDraw)); } catch (er) {} last[k] = s; chDrawLoad(); } finally { ubusy = 0; } undoUi(); if (navigator.vibrate) navigator.vibrate(8); }
      ub.onclick = function () { ustep(U, R); }; rb.onclick = function () { ustep(R, U); };

      /* the timeframe wheel: like the date wheels of a transaction, shorter up, longer down. Press and slide: the wheel opens above the bar and the glass band picks where you let go; a tap leaves it open */
      (function () { var tw = $("#mb-tfw"), twi = $(".mb-tfw-in", tw), IH = 40, ROWS = 7, drum = document.createElement("div"); drum.id = "mb-tfd";
        drum.innerHTML = '<div class="mb-tfd-w"><div class="mb-tfd-l"></div></div><div class="mb-lg lift mb-lg-sq mb-tfd-b"><i class="mb-lgi"></i></div>'; cs.appendChild(drum);
        var dl = $(".mb-tfd-l", drum), lens = $(".mb-tfd-b .mb-lgi", drum), st = null, off = 0, open = false, vel = 0, BAND = (ROWS - 1) / 2 * IH; /* Dami 12-12: the wheel goes round, after 1M comes 1m again and the other way */
        function N() { return Math.max(1, L().length); } function md(i) { var n = N(); return ((i % n) + n) % n; }
        function L() { return tfs ? $$("button[data-tf]", tfs) : []; }
        function cur() { var l = L(); for (var i = 0; i < l.length; i++) if (l[i].classList.contains("active")) return i; return 0; }
        function mini() { var l = L(), c = cur(); twi.innerHTML = [c - 1, c, c + 1].map(function (i, k) { var b = l[md(i)]; return '<span class="' + (k === 1 ? "on" : "") + (b && b.disabled ? " off" : "") + '">' + (b ? b.dataset.tf : "&nbsp;") + '</span>'; }).join(""); }
        function fill() { var l = L(), h = ""; for (var c = -1; c <= 1; c++) h += l.map(function (b, i) { return '<div class="mb-tfd-i' + (b.disabled ? " off" : "") + (b.classList.contains("active") ? " cur" : "") + '" data-i="' + (c * l.length + i) + '"><span>' + b.dataset.tf + '</span></div>'; }).join(""); dl.innerHTML = h; } /* three rounds of the timeframes: the middle one is shown, the wheel jumps a round back unseen */
        function wrap() { var R = N() * IH; while (off > R - IH * 0.5) { off -= R; if (st) st.o0 -= R; } while (off < -IH * 0.5) { off += R; if (st) st.o0 += R; } }
        function pos(o, anim) { off = o; if (!anim) wrap(); var R = N() * IH; dl.style.transition = anim ? "transform .48s cubic-bezier(.45,0,.25,1)" : "none"; dl.style.transform = "translateY(" + (BAND - off - R).toFixed(1) + "px)"; var n = Math.round(off / IH);
          $$(".mb-tfd-i", dl).forEach(function (it) { var i = +it.dataset.i, d = Math.abs(i * IH - off) / IH; it.classList.toggle("mb-lz", i === n); it.style.opacity = Math.max(0.16, 1 - d * 0.3).toFixed(2); }); }
        function near(o) { var l = L(), n = Math.round(o / IH); for (var d = 0; d < l.length; d++) { if (!l[md(n + d)].disabled) return n + d; if (!l[md(n - d)].disabled) return n - d; } return n; }
        function show() { if (open) return; open = true; fill(); var r = tw.getBoundingClientRect(), cr = cs.getBoundingClientRect(), W = 92; drum.style.left = Math.max(8, Math.min(cr.width - W - 8, r.left - cr.left + r.width / 2 - W / 2)) + "px";
          drum.style.bottom = (cr.bottom - r.top + 8) + "px"; pos(cur() * IH, false); drum.classList.remove("on"); void drum.offsetWidth; drum.classList.add("on"); tw.classList.add("on"); }
        function hide() { if (!open) return; open = false; drum.classList.remove("on"); tw.classList.remove("on"); }
        /* Dami 12-13: the wheel glides to its place (slow start, faster, slow end) and the timeframe only changes once it has rested half a second; a new touch in between carries on from where it is */
        var cmT = 0; function liveOff() { try { var m = getComputedStyle(dl).transform; if (m && m !== "none") return BAND - N() * IH - new DOMMatrix(m).m42; } catch (er) {} return off; }
        function pick(i) { clearTimeout(cmT); pos(i * IH, true); cmT = setTimeout(function () { var b = L()[md(i)]; if (b && !b.disabled && !b.classList.contains("active")) { b.click(); if (navigator.vibrate) navigator.vibrate(8); } hide(); }, 980); }
        function down(e, inDrum) { if (e.pointerType === "mouse" && e.button !== 0) return; e.preventDefault(); clearTimeout(cmT); if (open) pos(liveOff(), false); else if (inDrum) show(); st = { id: e.pointerId, y0: e.clientY, o0: off, lt: performance.now(), t0: performance.now(), ly: e.clientY, moved: false, inDrum: inDrum, it: inDrum && e.target.closest(".mb-tfd-i"), el: e.currentTarget };
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch (er) {} drum.classList.add("press"); }
        function move(e) { if (!st || e.pointerId !== st.id) return; var dy = e.clientY - st.y0; if (Math.abs(dy) > 5 && !st.moved) { st.moved = true; if (!open) { show(); st.o0 = off; } } if (!st.moved) return; var o = st.o0 - dy * (st.inDrum ? 1 : 1.25); var now = performance.now(); vel = (e.clientY - st.ly) / Math.max(1, now - st.lt); st.ly = e.clientY; st.lt = now; pos(o, false);
          var sq = Math.min(0.16, Math.abs(vel) * 0.09); lens.style.transform = "scale(" + (1 + sq * 0.5).toFixed(3) + "," + (1 - sq * 0.35 + sq).toFixed(3) + ")"; }
        function up(e) { if (!st || (e && e.pointerId !== st.id)) return; var s = st; st = null; drum.classList.remove("press"); lens.style.transform = "";
          if (s.moved) { pick(near(off - vel * 60)); return; } if (s.inDrum && s.it) { pick(near(+s.it.dataset.i * IH)); return; } if (!s.inDrum) { hide(); if (performance.now() - s.t0 < 600 && !BS.on()) tiles(); } } /* Dami 12-18: a tap on the wheel = the timeframes as tiles from below (a hold opens the editor) */
        function tiles() { if (tfSheet) return tfSheet(false); var l = L(); if (!l.length) return; mbTiles(l.map(function (b) { return { t: b.dataset.tf, on: b.classList.contains("active"), off: b.disabled }; }), { cols: 4, cls: "mb-bs-cs", bg: getComputedStyle(cs).backgroundColor, pick: function (i) { var b = L()[i]; if (b && !b.disabled && !b.classList.contains("active")) b.click(); } }); }
        tw.addEventListener("pointerdown", function (e) { var was = open; down(e, false); if (st) st.wasOpen = was; }); drum.addEventListener("pointerdown", function (e) { down(e, true); });
        [tw, drum].forEach(function (el) { el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); });
        drum.addEventListener("wheel", function (e) { e.preventDefault(); var n = near(off + (e.deltaY > 0 ? IH : -IH)); pos(n * IH, true); clearTimeout(drum._wt); drum._wt = setTimeout(function () { pick(n); }, 450); }, { passive: false });
        document.addEventListener("pointerdown", function (e) { if (open && !e.target.closest("#mb-tfd, #mb-tfw")) hide(); }, true);
        if (tfs) new MutationObserver(function () { mini(); if (open && !st) fill(), pos(off, false); }).observe(tfs, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "disabled"] });
        new MutationObserver(function () { if (cs.hidden || !H.classList.contains("mb-csc")) hide(); }).observe(H, { attributes: true, attributeFilter: ["class"] }); mini(); })();
      var tfSheet = null; /* ==== Edit Timeframe Wheel (Dami 12-13): hold the wheel; hold a timeframe to take it off; + adds own timeframes (5h, 2W, 3M, 2Y ...) built from smaller candles ==== */
      (function () { var STD = ["1m", "3m", "5m", "15m", "1h", "4h", "1D", "1W", "1M"], K = "coinatlas-mobile-tfw", W = { hide: [], add: [] };
        try { var w0 = JSON.parse(localStorage.getItem(K)); if (w0) W = { hide: w0.hide || [], add: w0.add || [], order: w0.order || null }; } catch (er) {}
        var UM = { m: 6e4, h: 36e5, D: 864e5, W: 6048e5, M: 2629746e3, Y: 31556952e3 };
        function prs(t) { var m = /^(\d+)([mhDWMY])$/.exec(t); return m ? { n: +m[1], u: m[2] } : null; }
        function dur(t) { var q = prs(t); return q ? q.n * UM[q.u] : 0; }
        function cust(t) { return STD.indexOf(t) < 0 && !!prs(t); }
        function base(t) { var q = prs(t); if (q.u === "m") return q.n % 15 ? q.n % 5 ? q.n % 3 ? "1m" : "3m" : "5m" : "15m"; if (q.u === "h") return q.n % 4 ? "1h" : "4h"; if (q.u === "D") return "1D"; if (q.u === "W") return "1W"; return "1M"; }
        function apply() { var l = STD.filter(function (t) { return W.hide.indexOf(t) < 0; }).concat(W.add.filter(cust)); l.sort(function (a, b) { return dur(a) - dur(b); }); if (W.order && W.order.length) { var o = W.order.filter(function (t) { return l.indexOf(t) > -1; }); l.forEach(function (t) { if (o.indexOf(t) > -1) return; var k = 0; while (k < o.length && dur(o[k]) <= dur(t)) k++; o.splice(k, 0, t); }); l = o; } /* Dami 12-21: own order, a new timeframe slides in by its length */
          CH_TF.length = 0; l.forEach(function (t) { CH_TF.push(t); }); W.add.filter(cust).forEach(function (t) { var q = prs(t), d = dur(t); CH_STEP[t] = d; if (q.u !== "M" && q.u !== "Y") CH_MS[t] = d;
            if ("DWMY".indexOf(q.u) > -1 && CH_DAY.indexOf(t) < 0) CH_DAY.push(t); });
          try { localStorage.setItem(K, JSON.stringify(W)); } catch (er) {} try { chTfs(); } catch (er) {} }
        var bk0 = chBucket; chBucket = function (tf, t) { if (!cust(tf)) return bk0.apply(this, arguments); var q = prs(tf), d = new Date(t);
          if (q.u === "M" || q.u === "Y") { var k = q.n * (q.u === "Y" ? 12 : 1), i = d.getUTCFullYear() * 12 + d.getUTCMonth(); i -= i % k; return Date.UTC(Math.floor(i / 12), i % 12, 1); }
          if (q.u === "W") { var wk = bk0("1W", t), M0 = Date.UTC(1970, 0, 5), P = q.n * 6048e5; return wk - ((wk - M0) % P + P) % P; }
          var P2 = q.n * UM[q.u]; return t - t % P2; };
        var lr0 = chLoadRaw; chLoadRaw = function (a, tf, end) { if (!cust(tf)) return lr0.apply(this, arguments); return lr0.call(this, a, base(tf), end).then(function (l) { return chMerge(l, tf, false); }); };
        apply();
        /* Dami 12-21: ONE timeframe sheet. A tap on the wheel = the timeframes as tiles (tap or slide picks) with a wide "Edit Timeframes" button under them.
           Edit mode: every tile gets a small minus top right (tap = gone), the last tile is a dashed + (own timeframes), hold a tile and move it to sort them. The wheel follows that order. */
        var tp = document.createElement("div"); tp.className = "mb-lgp mb-wtl mb-tfp"; park.appendChild(tp);
        var UN = [["m", "Minutes"], ["h", "Hours"], ["D", "Days"], ["W", "Weeks"], ["M", "Months"], ["Y", "Years"]], unit = "h", ed = false, view = "grid", fresh = null;
        function bg() { return getComputedStyle(cs).backgroundColor; }
        function dis(t) { var b = tfs && tfs.querySelector('button[data-tf="' + t + '"]'); return !!(b && b.disabled); }
        function grid() { return tp.querySelector(".mb-lgy"); } function tl() { return Array.prototype.slice.call(tp.querySelectorAll("[data-tfp]")); }
        function render() { tp.classList.toggle("ed", ed);
          if (view === "add") { tp.innerHTML = '<div class="mb-pt">Add Timeframe</div><div class="mb-tfar"><input type="number" min="1" max="999" step="1" inputmode="numeric" value="2" class="mb-tfan"><div class="mb-tfau">' +
            UN.map(function (u) { return '<button type="button" data-tfu="' + u[0] + '"' + (u[0] === unit ? ' class="on"' : '') + '>' + u[1] + '</button>'; }).join("") + '</div></div><div class="mb-tfpr"><button type="button" class="mb-tfpe mb-tfpk" data-tfback="1">Back</button><button type="button" class="mb-tfpe" data-tfok="1">Add</button></div>'; return; }
          tp.innerHTML = '<div class="mb-lgy">' + CH_TF.map(function (t) { var off = dis(t); return '<button type="button" class="mb-lgo mb-lgch' + (t === chTf ? " active" : "") + (off ? " mb-tfoff" : "") + (t === fresh ? " mb-tfnew" : "") + '" data-tfp="' + t + '"' + (off && !ed ? " disabled" : "") + '><span>' + t + '</span><em class="mb-tfx" aria-label="Remove ' + t + '"></em></button>'; }).join("") +
            '<button type="button" class="mb-lgo mb-lgch mb-tfplus" data-tfadd="1" aria-label="Add a timeframe"><span>+</span></button></div><button type="button" class="mb-tfpe" data-tfed="1">' + (ed ? "Done" : "Edit Timeframes") + '</button>'; fresh = null; }
        function sheet(e) { ed = !!e; view = "grid"; render(); if (!BS.is(tp)) BS.open(tp, { home: park, bg: bg(), cls: "mb-bs-lgp mb-bs-cs mb-bs-tfp", max: 0.88, onClose: function () { clearTimeout(hT); dr = null; } }); }
        tfSheet = sheet;
        /* the other tiles slide to their new places (FLIP) */
        function flip(fn, skip) { var l = tl().concat(tp.querySelector(".mb-tfplus") || []), p0 = l.map(function (b) { return [b.offsetLeft, b.offsetTop]; }); fn();
          l.forEach(function (b, i) { if (b === skip || !b.isConnected) return; var dx = p0[i][0] - b.offsetLeft, dy = p0[i][1] - b.offsetTop; if (!dx && !dy) return;
            b.style.transition = "none"; b.style.transform = "translate(" + dx + "px," + dy + "px)"; void b.offsetWidth; b.style.transition = "transform .32s cubic-bezier(.22,1,.36,1)"; b.style.transform = ""; }); }
        function order() { W.order = tl().map(function (b) { return b.dataset.tfp; }); apply(); }
        function remove(b) { if (CH_TF.length < 2) { b.classList.add("mb-tfno"); setTimeout(function () { b.classList.remove("mb-tfno"); }, 400); return; } var t = b.dataset.tfp; b.classList.add("gone"); if (navigator.vibrate) navigator.vibrate(10);
          setTimeout(function () { if (STD.indexOf(t) > -1) { if (W.hide.indexOf(t) < 0) W.hide.push(t); } else W.add = W.add.filter(function (x) { return x !== t; });
            if (W.order) W.order = W.order.filter(function (x) { return x !== t; }); var was = t === chTf; apply(); flip(function () { b.remove(); });
            if (was) { var l = L2().filter(function (x) { return !x.disabled; }); if (l.length) { l.sort(function (a, c) { return Math.abs(Math.log(dur(a.dataset.tf) / dur(t))) - Math.abs(Math.log(dur(c.dataset.tf) / dur(t))); }); l[0].click(); tl().forEach(function (x) { x.classList.toggle("active", x.dataset.tfp === chTf); }); } } }, 230); }
        function L2() { return tfs ? Array.prototype.slice.call(tfs.querySelectorAll("button[data-tf]")) : []; }
        /* pointer: outside edit mode a tap or a thumb slid over the tiles picks (like every tile sheet); in edit mode a hold lifts a tile and it follows the finger */
        var sw = null, dr = null, hT = 0;
        function under(x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest && el.closest("[data-tfp]"); return t && tp.contains(t) && !t.disabled ? t : null; }
        function lit(t) { if (sw.t === t) return; if (sw.t) sw.t.classList.remove("mb-hl"); sw.t = t; if (t && sw.moved && navigator.vibrate) try { navigator.vibrate(4); } catch (er) {} if (t) t.classList.add("mb-hl"); }
        tp.addEventListener("pointerdown", function (e) { if (e.button > 0 || view !== "grid") return; var b = e.target.closest("[data-tfp]");
          if (!ed) { if (!b) return; sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: null, moved: false }; try { tp.setPointerCapture(e.pointerId); } catch (er) {} lit(under(e.clientX, e.clientY)); return; }
          if (!b || e.target.closest(".mb-tfx")) return; clearTimeout(hT); var s = { id: e.pointerId, b: b, x: e.clientX, y: e.clientY, on: false }; dr = s; b.classList.add("mb-tfpr0");
          hT = setTimeout(function () { if (dr !== s) return; s.on = true; b.classList.remove("mb-tfpr0"); b.classList.add("lift"); var r = b.getBoundingClientRect(); s.gx = s.x - r.left; s.gy = s.y - r.top; try { tp.setPointerCapture(s.id); } catch (er) {} if (navigator.vibrate) navigator.vibrate(12); }, 320); });
        tp.addEventListener("pointermove", function (e) {
          if (sw && e.pointerId === sw.id) { if (Math.abs(e.clientX - sw.x) + Math.abs(e.clientY - sw.y) > 6) sw.moved = true; lit(under(e.clientX, e.clientY)); return; }
          if (!dr || e.pointerId !== dr.id) return; var b = dr.b; if (!dr.on) { if (Math.hypot(e.clientX - dr.x, e.clientY - dr.y) > 8) { clearTimeout(hT); b.classList.remove("mb-tfpr0"); dr = null; } return; } e.preventDefault();
          var g = grid(), gr = g.getBoundingClientRect(), px = e.clientX - gr.left, py = e.clientY - gr.top;
          var hit = tl().filter(function (t) { return t !== b && px >= t.offsetLeft && px <= t.offsetLeft + t.offsetWidth && py >= t.offsetTop && py <= t.offsetTop + t.offsetHeight; })[0];
          if (hit) { var l = tl(), after = l.indexOf(hit) > l.indexOf(b); flip(function () { if (after) hit.after(b); else hit.before(b); }, b); if (navigator.vibrate) navigator.vibrate(4); }
          b.style.transition = "none"; b.style.transform = "translate(" + (e.clientX - dr.gx - gr.left - b.offsetLeft) + "px," + (e.clientY - dr.gy - gr.top - b.offsetTop) + "px) scale(1.08)"; });
        function up(e) { if (sw && (!e || e.pointerId === sw.id)) { var t = sw.t, s0 = sw; sw = null; if (e && e.type === "pointercancel") { if (t) t.classList.remove("mb-hl"); return; }
            if (t) { tl().forEach(function (x) { x.classList.toggle("active", x === t); x.classList.remove("mb-hl"); }); t.classList.add("mb-tap"); if (navigator.vibrate) try { navigator.vibrate(6); } catch (er) {}
              setTimeout(function () { BS.close(); var b = tfs && tfs.querySelector('button[data-tf="' + t.dataset.tfp + '"]'); if (b && !b.disabled && !b.classList.contains("active")) b.click(); }, SHUT); } return; }
          if (!dr || (e && e.pointerId !== dr.id)) return; clearTimeout(hT); var d = dr; dr = null; d.b.classList.remove("mb-tfpr0"); if (!d.on) return;
          d.b.classList.remove("lift"); d.b.style.transition = "transform .3s cubic-bezier(.22,1,.36,1)"; d.b.style.transform = ""; d.b._moved = Date.now(); order(); }
        tp.addEventListener("pointerup", up); tp.addEventListener("pointercancel", up);
        tp.addEventListener("contextmenu", function (e) { if (ed) e.preventDefault(); });
        tp.addEventListener("click", function (e) { e.preventDefault(); var t = e.target;
          if (t.closest("[data-tfed]")) { ed = !ed; render(); return; }
          if (ed && t.closest(".mb-tfx")) { var b = t.closest("[data-tfp]"); if (b && Date.now() - (b._moved || 0) > 300) remove(b); return; }
          if (t.closest("[data-tfadd]")) { ed = true; view = "add"; render(); var n = tp.querySelector(".mb-tfan"); if (n) setTimeout(function () { n.focus(); n.select(); }, 60); return; }
          if (t.closest("[data-tfback]")) { view = "grid"; render(); return; }
          var u = t.closest("[data-tfu]"); if (u) { unit = u.dataset.tfu; Array.prototype.forEach.call(tp.querySelectorAll("[data-tfu]"), function (x) { x.classList.toggle("on", x === u); }); return; }
          if (!t.closest("[data-tfok]")) return; var n2 = Math.round(+tp.querySelector(".mb-tfan").value); if (!(n2 >= 1 && n2 <= 999)) { tp.querySelector(".mb-tfan").classList.add("bad"); return; } var tf = n2 + unit;
          if (tf === "60m") tf = "1h"; if (tf === "24h") tf = "1D"; if (tf === "7D") tf = "1W"; if (tf === "12M") tf = "1Y";
          var hi = W.hide.indexOf(tf); if (hi > -1) W.hide.splice(hi, 1); else if (CH_TF.indexOf(tf) < 0 && STD.indexOf(tf) < 0) W.add.push(tf); apply(); fresh = tf; view = "grid"; render(); });
        tp.addEventListener("keydown", function (e) { if (e.key === "Enter" && view === "add") { var ok = tp.querySelector("[data-tfok]"); if (ok) ok.click(); } });
        /* hold the wheel itself: the editor opens */
        var tw = $("#mb-tfw"), lT = null, p0 = null; if (tw) { tw.addEventListener("pointerdown", function (e) { p0 = [e.clientX, e.clientY]; clearTimeout(lT); lT = setTimeout(function () { lT = null; p0 = null; document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); if (navigator.vibrate) navigator.vibrate(12); sheet(true); }, 650); }, true);
          addEventListener("pointermove", function (e) { if (lT && p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 8) { clearTimeout(lT); lT = null; } }, true);
          addEventListener("pointerup", function () { clearTimeout(lT); lT = null; }, true); addEventListener("pointercancel", function () { clearTimeout(lT); lT = null; }, true); }
      })();

      /* the filter of the list (Dami 12-12): not a little window under the button, the Bottom Popup Window with the kinds of chart as tiles; it stays open to pick several */
      (function () { var fs = document.createElement("div"); fs.id = "mb-flt"; park.appendChild(fs);
        function paint() { try { fs.innerHTML = chnFHtml(); } catch (er) { fs.innerHTML = ""; } var ff = fs.querySelector(".csn-ff"); if (ff) fs.insertBefore(ff, fs.firstChild); /* Dami 12-13: Clear Filters on top */ fs.insertAdjacentHTML("afterbegin", '<div class="mb-pt">Filters</div>'); }
        pick.addEventListener("click", function (e) { if (!e.target.closest("[data-fbtn]")) return; e.stopImmediatePropagation(); e.preventDefault(); var pp = $(".csn-fpop", pick); if (pp) pp.hidden = true;
          if (BS.is(fs)) { BS.close(); return; } paint(); BS.open(fs, { home: park, bg: csBg(), cls: "mb-bs-cs mb-bs-flt", btn: e.target.closest("[data-fbtn]") }); }, true);
        fs.addEventListener("click", function (e) { var f = e.target.closest("[data-flt]"); if (f) { chnF[f.dataset.flt] = !chnF[f.dataset.flt]; chnFSave(); chnRender(); paint(); pick.scrollTop = 0; return; }
          if (e.target.closest("[data-fall]")) { Object.keys(chnF).forEach(function (k) { if (k !== "watch") chnF[k] = false; }); chnFSave(); chnRender(); pick.scrollTop = 0; setTimeout(function () { if (BS.is(fs)) BS.close(); }, SHUT); /* Dami 12-16: Clear Filters closes the sheet */ } }); })();

      /* Dami 12-20: the header follows the scroll: 0 at the very top, 1 after 80px (CSS uses --mbcp to fade the title, move the search between the X and the gear and hide the filter) */
      (function () { var raf = 0; function upd() { raf = 0; var p = Math.max(0, Math.min(1, pick.scrollTop / 80)); pick.style.setProperty("--mbcp", p.toFixed(3)); pick.classList.toggle("mb-csup", p > .5); }
        pick.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd(); })();
      /* the list keeps its place (Dami 12-13): back from a chart, the list is exactly where it was left; it never scrolls while it is not shown */
      (function () { var keep = 0, until = 0;
        pick.addEventListener("scroll", function () { if (!pick.hidden && performance.now() > until) keep = pick.scrollTop; }, { passive: true });
        function put() { if (!pick.hidden) pick.scrollTop = keep; }
        new MutationObserver(function () { if (pick.hidden) return; var y = keep; until = performance.now() + 400; keep = y; put();
          requestAnimationFrame(function () { put(); requestAnimationFrame(put); }); setTimeout(put, 80); setTimeout(put, 250); setTimeout(put, 390); })
          .observe(pick, { attributes: true, attributeFilter: ["hidden"] }); })();

      /* the magnet (Dami 12-12): a phone has no Ctrl key, so while a drawing is chosen or being placed a magnet waits top right, left of the price scale; lit while it is on */
      (function () { cs.insertAdjacentHTML("beforeend", '<button type="button" id="mb-csmag" class="mb-glb" aria-label="Magnet" hidden>' + SV('<path d="M6 3v8a6 6 0 0 0 12 0V3h-4v8a2 2 0 0 1-4 0V3z"/><path d="M6 7h4M14 7h4"/>', 1.7) + '</button>');
        var mg = $("#mb-csmag"); function src() { return tools && $('button[data-dt="mag"]', tools); }
        function upd() { var on = H.classList.contains("mb-csc") && (!!drawing() || !chDbar.hidden); if (mg.hidden === on) mg.hidden = !on; var b = src(); mg.classList.toggle("on", !!(b && b.classList.contains("on")));
          if (on) { try { var ya = chChart.getSize("candle_pane", "yAxis"); mg.style.right = ((ya && ya.width) || 60) + 8 + "px"; } catch (er) {} } }
        mg.onclick = function () { var b = src(); if (b) b.click(); setTimeout(upd, 0); if (navigator.vibrate) navigator.vibrate(8); };
        if (tools) new MutationObserver(upd).observe(tools, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true });
        new MutationObserver(upd).observe(chDbar, { attributes: true, attributeFilter: ["hidden"] }); new MutationObserver(upd).observe(H, { attributes: true, attributeFilter: ["class"] }); upd(); })();
    })();

    /* ==== Sentiment Squares: the green/red/blue count never blinks (Dami 12-13). Dragging the front rebuilt the row with an empty counter until the next paint ==== */
    (function () { if (typeof sqHeadHtml !== "function") return; var last = "", h0 = sqHeadHtml; sqHeadHtml = function (d) { return (last = h0(d)); };
      var box = document.getElementById("sq-container"); if (!box) return;
      new MutationObserver(function () { if (!last) return; Array.prototype.forEach.call(box.querySelectorAll(".sqm-cnt"), function (c) { if (!c.innerHTML) c.innerHTML = last; }); }).observe(box, { childList: true, subtree: true }); })();

    /* ==== Sentiment Squares run clean (Dami 12-18/19): no CSS glide on left/top/width/height (it laid the whole map out in every frame). Each square sits at its
       new place at once and a tween on transform carries it there: slow, faster, slow; an update mid-flight keeps its speed. A new timeframe no longer
       sends every square flying across the map batch after batch (Dami's video 12-19): the old picture stays until the new one is (almost) complete, then
       it is swapped in one wave from the top: the old squares shrink and fade where they are, the new ones grow and fade in where they belong. The data of
       every timeframe is fetched in the background while the tab is open, so a switch is usually immediate. No Loading line ==== */
    (function () { if (typeof sqPaint !== "function" || typeof sqTick !== "function") return;
      var A = new Map(), raf = 0, D = 1000, AP = 650, GO = 450, WV = 700, F = { v: null, c: 0, vel: 0, t: 0, p0: 0, v0: 0, ts: 0 }, wave = false;
      var calm = function () { return (typeof dxSilent !== "undefined" && dxSilent) || !sqBox || sqBox.hidden || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
      var io = function (p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }; /* slow, faster, slow */
      function tgt(el, v) { var off = el.parentNode === v.rin ? v.W - v.Rw : 0; /* every layer's own origin, put into the map's coordinates */
        return [(parseFloat(el.style.left) || 0) + off, parseFloat(el.style.top) || 0, Math.max(0.5, parseFloat(el.style.width) || 0), Math.max(0.5, parseFloat(el.style.height) || 0)]; }
      function herm(p0, v0, p1, u, d) { var u2 = u * u, u3 = u2 * u; return [(2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * d * v0 + (3 * u2 - 2 * u3) * p1, ((6 * u2 - 6 * u) * p0 + (3 * u2 - 4 * u + 1) * d * v0 + (6 * u - 6 * u2) * p1) / d]; }
      function aim(s, T, now) { var moved = !s.t || T.some(function (x, i) { return Math.abs(x - s.t[i]) > 0.1; }); s.t = T; if (!moved) return; s.p0 = s.c.slice(); s.v0 = s.v.slice(); s.ts = now; }
      function adv(s, now) { var u = Math.min(1, (now - s.ts) / D); for (var i = 0; i < 4; i++) { var h = herm(s.p0[i], s.v0[i], s.t[i], u, D / 1000); s.c[i] = h[0]; s.v[i] = u >= 1 ? 0 : h[1]; } if (u >= 1) s.c = s.t.slice(); return u >= 1; }
      var rest = function (T) { return { c: T.slice(), v: [0, 0, 0, 0], p0: T.slice(), v0: [0, 0, 0, 0], t: T, ts: 0, ap: 1, at: 0 }; };
      function show(el, s) { var e = s.gone ? 0.55 + 0.45 * s.op : s.ap < 1 ? 0.3 + 0.7 * io(s.ap) : 1, sx = s.c[2] / s.t[2], sy = s.c[3] / s.t[3], dx = s.c[0] - s.t[0] + s.c[2] * (1 - e) / 2, dy = s.c[1] - s.t[1] + s.c[3] * (1 - e) / 2;
        var still = Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && Math.abs(sx * e - 1) < 0.002 && Math.abs(sy * e - 1) < 0.002;
        el.style.transform = still ? "" : "translate(" + dx.toFixed(2) + "px," + dy.toFixed(2) + "px) scale(" + (sx * e).toFixed(4) + "," + (sy * e).toFixed(4) + ")";
        el.style.opacity = s.gone ? Math.max(0, s.op).toFixed(3) : s.ap < 1 ? io(Math.min(1, s.ap * 1.3)).toFixed(3) : "";
        var inn = el.firstElementChild, k = Math.min(sx, sy); if (inn) inn.style.transform = Math.abs(sx - sy) < 0.002 ? "" : "scale(" + (k / sx).toFixed(4) + "," + (k / sy).toFixed(4) + ")"; /* logo and % are never stretched */
        el.classList.toggle("mb-sqa", !still || s.ap < 1 || !!s.gone); }
      function frame(now) { raf = 0; var busy = false;
        A.forEach(function (s, el) { if (!el.isConnected) { A.delete(el); return; }
          if (s.gone) { s.op = 1 - io(Math.max(0, Math.min(1, (now - s.gt) / GO))); adv(s, now); if (s.op <= 0) { el.remove(); A.delete(el); return; } show(el, s); busy = true; return; }
          if (now < s.at) { s.c = s.t.slice(); s.p0 = s.t.slice(); s.v = [0, 0, 0, 0]; s.v0 = [0, 0, 0, 0]; s.ts = now; show(el, s); busy = true; return; } /* waiting for its turn: unseen at its place */
          if (s.ap < 1) s.ap = Math.min(1, (now - s.at) / AP);
          var done = adv(s, now); show(el, s); if (done && s.ap >= 1) { A.delete(el); return; } busy = true; });
        if (F.hold && now >= F.hold) { F.hold = 0; F.p0 = F.c; F.v0 = 0; F.ts = now; } /* the new picture is in: now the front moves */
        if (F.hold) busy = true; else if (F.v && F.v.map.isConnected && !sqDrag) { var u = Math.min(1, (now - F.ts) / D), h = herm(F.p0, F.v0, F.t, u, D / 1000); F.c = u >= 1 ? F.t : h[0]; F.vel = u >= 1 ? 0 : h[1]; place(F.v, F.c); if (u < 1) busy = true; }
        if (busy) raf = requestAnimationFrame(frame); }
      function kick() { if (!raf) raf = requestAnimationFrame(frame); }
      function place(v, x) { var W = v.W; v.gl.style.width = x + "px"; v.rl.style.left = x + "px"; v.rfly.style.left = (-x) + "px"; v.rin.style.left = (W - v.Rw - x) + "px"; v.front.style.left = x + "px"; }
      sqPlaceFront = function (v) { var W = v.W, x = sqSplit != null ? Math.max(W - v.Rw, Math.min(v.Gw, sqSplit * W)) : v.auto;
        var hid = F.hid; F.hid = v.front.hidden; /* the front appearing for the first time stands at its place at once */
        if (F.v !== v || hid || v.front.hidden || sqDrag || calm()) { F.hold = 0; F.v = v; F.c = F.t = F.p0 = x; F.vel = F.v0 = 0; F.ts = 0; place(v, x); return; }
        if (Math.abs(x - F.t) > 0.1) { F.t = x; if (!F.hold) { F.p0 = F.c; F.v0 = F.vel; F.ts = performance.now(); } } place(v, F.c); kick(); }; /* during a timeframe swap it waits (F.hold) */ /* the front and both windows glide together */
      var dly = function (T, W, H) { return WV * (0.7 * Math.min(1, (T[1] + T[3] / 2) / H) + 0.3 * Math.min(1, (T[0] + T[2] / 2) / W)); }; /* a wave from the top, a little from the left */
      function ghosts(v, now) { /* the old picture as it is seen right now, in a layer of its own, clipped to the side it was on */
        var g = v.map.querySelector(".mb-sqgh"); if (!g) { g = document.createElement("div"); g.className = "mb-sqgh"; g.innerHTML = "<div></div><div></div>"; v.map.appendChild(g); }
        var x = F.v === v ? F.c : v.W / 2, L = g.children[0], R = g.children[1], W = v.W, H = v.map.clientHeight || 1; L.style.clipPath = "inset(0 " + Math.max(0, W - x) + "px 0 0)"; R.style.clipPath = "inset(0 0 0 " + x + "px)";
        Object.keys(v.els).forEach(function (k) { var el = v.els[k], s = el._mbS, c = s ? s.c.slice() : tgt(el, v), red = el.parentNode === v.rin || el.parentNode === v.rfly;
          if (red ? c[0] + c[2] < x : c[0] > x) return; /* hidden behind the front: nothing to fade */
          var gh = el.cloneNode(true); gh.classList.remove("pulse", "grow", "nt"); gh.style.left = c[0] + "px"; gh.style.top = c[1] + "px"; gh.style.width = c[2] + "px"; gh.style.height = c[3] + "px"; gh.style.transform = gh.style.opacity = ""; if (gh.firstElementChild) gh.firstElementChild.style.transform = "";
          (red ? R : L).appendChild(gh); var gs = rest(c); gs.gone = true; gs.op = 1; gs.gt = now + dly(c, W, H) + 120; A.set(gh, gs); show(gh, gs); }); }
      var p0 = sqPaint; sqPaint = function (d) {
        var v0 = sqView && sqBox.contains(sqView.map) ? sqView : null, was = {}, wv = wave && !!v0 && !calm(), now = performance.now(); wave = false;
        if (v0) Object.keys(v0.els).forEach(function (k) { var el = v0.els[k]; was[k] = { el: el, p: el.parentNode }; });
        if (wv && F.v === v0) { F.hold = now + WV + AP; F.vel = F.v0 = 0; F.p0 = F.c; } /* Dami 12-19: the front stays where it is until the new picture has come in, then it glides */
        if (wv) { ghosts(v0, now); Object.keys(v0.els).forEach(function (k) { var el = v0.els[k]; clearTimeout(el._land); el._land = null; el.remove(); }); } /* the new picture is laid fresh: no square is measured on its way to the other side (that cost half a second) */
        p0.apply(this, arguments);
        var v = sqView; if (!v || !v.W) return; var off = calm(), H = v.map.clientHeight || 1, first = !v0;
        Object.keys(v.els).forEach(function (k) { var el = v.els[k], T = tgt(el, v), s = el._mbS;
          if (off) { A.delete(el); el._mbS = rest(T); el.style.transform = el.style.opacity = ""; if (el.firstElementChild) el.firstElementChild.style.transform = ""; el.classList.remove("mb-sqa"); return; }
          if (wv || first || !was[k] && !s) { s = el._mbS = rest(T); s.ap = 0; s.at = now + (wv || first ? dly(T, v.W, H) : 0); A.set(el, s); return; } /* the new picture grows in, in the same wave */
          if (s) { aim(s, T, now); A.set(el, s); return; }
          A.set(el, el._mbS = rest(T)); });
        if (v0 === v && !off && !wv) Object.keys(was).forEach(function (k) { var w = was[k], el = w.el; if (v.els[k] === el || !w.p || !w.p.isConnected) return; /* a coin that left: fades where it was */
          var s = el._mbS || rest(tgt(el, v)); s.gone = true; s.gt = now; s.op = 1; el.style.pointerEvents = "none"; w.p.appendChild(el); A.set(el, s); });
        A.forEach(function (s, el) { if (!el.isConnected) return; if (!s.gone && s.ap <= 0) { s.c = s.t.slice(); s.p0 = s.t.slice(); } show(el, s); }); /* this frame already shows every square where it was */
        sqBox.style.transition = v0 === v && !off ? "margin-top 1s cubic-bezier(.65,0,.35,1)" : "";
        if (A.size) kick(); };
      /* when coins come in: a new timeframe waits (at most 5 s) until nearly all of its coins are there and then swaps in one wave; the first opening the same
         (at most 3 s); later single arrivals come about once a second and simply grow in */
      var nextAt = 0, t1 = 0, pend4 = function () { return sqS.tf === "4h" && typeof sq4hBusy !== "undefined" && sq4hBusy > 0; };
      var list = function () { return coins.slice(0, sqS.top).filter(function (c) { var y = String(c.symbol).toUpperCase(); return STABLECOINS.indexOf(y) < 0 && y !== "BSV"; }); };
      function missing() { /* how many coins of the list still wait for an answer of the current timeframe (a coin without a 4H market counts as answered) */
        var L = list(), tf = sqS.tf; if (tf === "today") return [L.filter(function (c) { return dayOpenCache[c.symbol] === undefined; }).length, L.length];
        if (tf === "4h") return [L.filter(function (c) { var h = sq4h[String(c.symbol).toUpperCase()]; return !h || h.busy; }).length, L.length];
        return [sqPap ? 0 : L.length, L.length]; }
      sqTick = function () { sqTickT = null; if (!sqVisible) return; var d = sqItems(), now = Date.now(), tf = sqS.tf, again = function (ms) { sqTickT = setTimeout(sqTick, ms); };
        var old = d.items.filter(function (x) { return x.tf !== tf; }), ms = missing();
        if (old.length) { /* a new timeframe */
          if (!calm() && ms[0] > ms[1] * 0.07 && now - sqSwitchAt < 5000) return again(150);
          var has = {}; d.pend.forEach(function (x) { has[x.sym] = 1; sqVal[x.sym] = { pc: x.pc, tf: tf }; }); old.forEach(function (x) { if (!has[x.sym]) delete sqVal[x.sym]; });
          wave = true; nextAt = now + 1500; sqDraw(); if (sqTickT) return; d = sqItems(); }
        else if (d.pend.length) {
          if (!d.items.length) { if (!t1) t1 = now; if (!calm() && ms[0] > ms[1] * 0.1 && now - t1 < 3000) return again(150); } /* the first picture comes whole */
          else if (now < nextAt && !calm()) return again(nextAt - now);
          t1 = 0; d.pend.forEach(function (x) { sqVal[x.sym] = { pc: x.pc, tf: tf }; }); nextAt = now + 1000; sqDraw(); if (sqTickT) return; d = sqItems(); }
        if (d.pend.length || pend4()) again(Math.max(250, nextAt - Date.now())); };
      if (typeof sqLoad4h === "function") { var l4 = sqLoad4h; sqLoad4h = function () { l4.apply(this, arguments); if (sqVisible && sqS.tf === "4h" && !sqTickT) sqTickT = setTimeout(sqTick, 250); }; }
      /* every timeframe's numbers are fetched in the background while the tab is open, so switching rarely has to wait */
      setInterval(function () { if (!sqVisible || calm() || ttDay) return; try { if (sqS.tf !== "4h" && typeof sqLoad4h === "function") sqLoad4h(); if (typeof sqLoadPap === "function") sqLoadPap(); } catch (er) {} }, 500);
    })();

    /* ==== Colours in the Chart Viewer (Dami 12-13): a colour picker like TradingView's (preset squares, own colours behind +, opacity), text colour and a two-colour background gradient ==== */
    (function () { if (typeof chS === "undefined") return;
      /* the new chart settings: kept by the desktop's chS, but its loader only knows the keys of CH_DEF, so they are read back here */
      CH_DEF.txt = null; CH_DEF.bgG = false; CH_DEF.bg2 = "#5a4318";
      try { var x = JSON.parse(localStorage.getItem(CH_SKEY) || "{}") || {}; ["txt", "bgG", "bg2"].forEach(function (k) { chS[k] = k in x ? x[k] : CH_DEF[k]; }); } catch (er) {}
      var rg0 = chRgba; chRgba = function (h, a) { h = String(h); if (/^#[0-9a-f]{8}$/i.test(h)) return rg0(h.slice(0, 7), +(a * parseInt(h.slice(7), 16) / 255).toFixed(3)); return rg0(h, a); };
      var st0 = chStyles; chStyles = function (line, a) { var o = st0.apply(this, arguments), S = chEff(a); if (S.txt && o) { try { o.xAxis.tickText.color = S.txt; o.yAxis.tickText.color = S.txt; o.candle.tooltip.text.color = S.txt; } catch (er) {} } return o; };
      /* the gradient: the desktop sets the plain background in several places; the picture on top follows */
      var ce = chEl.chart; function grad() { var S = chAsset ? chEff(chAsset) : chS, g = S.bgG && S.bg2 ? "linear-gradient(180deg, " + S.bg + ", " + S.bg2 + ")" : "none"; if (ce.style.backgroundImage !== g && !(g === "none" && !ce.style.backgroundImage)) ce.style.backgroundImage = g; }
      new MutationObserver(grad).observe(ce, { attributes: true, attributeFilter: ["style"] });
      var ap0 = chApply; chApply = function () { ap0.apply(this, arguments); grad(); };
      var se0 = chSettings; chSettings = function (show) { se0.apply(this, arguments); if (!show) return;
        var one = chScope === "one" && chAsset, S = one ? chEff(chAsset) : chS, bg = chSet.querySelector('[data-cs="bg"]'), row = bg && bg.closest("label"); if (!row) return;
        row.insertAdjacentHTML("afterend", '<label><input type="checkbox" data-cs="bgG"' + (S.bgG ? ' checked' : '') + '><span>Background gradient (bottom)</span><input type="color" data-cs="bg2" value="' + (S.bg2 || CH_DEF.bg2) + '"></label>' +
          '<label><i></i><span>Text colour</span><input type="color" data-cs="txt" value="' + (S.txt || "#787B86") + '"></label>'); };

      /* the swatches: every colour field of the Chart Viewer becomes a square that opens the picker (a native colour field knows no opacity) */
      function sw(root) { Array.prototype.forEach.call((root || document).querySelectorAll('input[type="color"]'), function (i) { if (!i.closest("#chart-screen, #mb-bs, #mb-park")) return;
        var v = i.getAttribute("value") || i.value; i.type = "text"; i.value = v; i.readOnly = true; i.setAttribute("inputmode", "none"); i.classList.add("mb-sw"); i.style.setProperty("--c", v); }); }
      new MutationObserver(function (ms) { for (var k = 0; k < ms.length; k++) if (ms[k].addedNodes.length) { sw(); return; } }).observe(document.body, { childList: true, subtree: true }); sw();
      document.addEventListener("pointerdown", function (e) { if (e.target.classList && e.target.classList.contains("mb-sw")) e.preventDefault(); }, true);
      document.addEventListener("click", function (e) { var i = e.target.closest && e.target.closest("input.mb-sw"); if (!i) return; e.preventDefault(); e.stopPropagation(); cpOpen(i); }, true);

      /* the picker: greys, ten colours, their light and dark steps, your own colours with a +, and the opacity */
      var GR = ["#ffffff", "#d1d4dc", "#b2b5be", "#9598a1", "#787b86", "#5d606b", "#434651", "#2a2e39", "#131722", "#000000"],
        BA = ["#f23645", "#ff9800", "#ffeb3b", "#4caf50", "#089981", "#00bcd4", "#2962ff", "#673ab7", "#9c27b0", "#e91e63"];
      function rgb(h) { var n = parseInt(h.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
      function hex(r, g, b) { return "#" + [r, g, b].map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
      function mix(h, t, f) { var a = rgb(h), b = rgb(t); return hex(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); }
      var ROWS = [GR, BA].concat([[.8, "#ffffff"], [.6, "#ffffff"], [.35, "#ffffff"], [.18, "#000000"], [.36, "#000000"], [.52, "#000000"]].map(function (m) { return BA.map(function (c) { return mix(c, m[1], m[0]); }); }));
      var CK = "coinatlas-mobile-colors", mine = []; try { mine = JSON.parse(localStorage.getItem(CK)) || []; } catch (er) {}
      function hsv2rgb(h, s, v) { var f = function (n) { var k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5) * 255, f(3) * 255, f(1) * 255]; }
      function rgb2hsv(r, g, b) { r /= 255; g /= 255; b /= 255; var M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, h = 0; if (d) h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, M ? d / M : 0, M]; }
      var cp = document.createElement("div"); cp.id = "mb-cp"; cp.hidden = true; document.body.appendChild(cp);
      var inp = null, base = "#000000", al = 100, hsv = [0, 0, 0];
      function out() { return al >= 100 ? base : base + (al < 7 ? "0" : "") + Math.round(al * 2.55).toString(16); }
      function put() { if (!inp) return; var v = out(); inp.value = v; inp.setAttribute("value", v); inp.style.setProperty("--c", v); inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); }
      function lit() { Array.prototype.forEach.call(cp.querySelectorAll("[data-cpc]"), function (b) { b.classList.toggle("on", b.dataset.cpc === base); });
        var o = cp.querySelector(".mb-cpo"); if (o) { o.style.setProperty("--c", base); o.querySelector("input").value = al; o.querySelector("b").textContent = al + "%"; } }
      function grid() { return ROWS.map(function (r, i) { return '<div class="mb-cpr' + (i === 2 ? ' mb-cpgap' : '') + '">' + r.map(function (c) { return '<button type="button" data-cpc="' + c + '" style="background:' + c + '"></button>'; }).join("") + '</div>'; }).join("") +
        '<div class="mb-cpr mb-cpm">' + mine.map(function (c) { return '<button type="button" data-cpc="' + c + '" style="background:' + c + '"></button>'; }).join("") + '<button type="button" class="mb-cpplus" data-cpadd="1" aria-label="Add your own colour">+</button></div>' +
        '<div class="mb-cpo"><span>Opacity</span><div><input type="range" min="0" max="100" step="1" value="' + al + '"><b>' + al + '%</b></div></div>'; }
      function custom() { return '<div class="mb-cpc"><div class="mb-cph"><i style="background:' + base + '"></i><input type="text" class="mb-cphex" value="' + base + '" maxlength="7" spellcheck="false" autocomplete="off"><button type="button" data-cpok="1">Add</button></div>' +
        '<div class="mb-cpsv"><canvas width="240" height="150"></canvas><b></b><div class="mb-cphue"><b></b></div></div></div>'; }
      function render(mode) { cp.innerHTML = '<div class="mb-cpin"><div class="mb-cppill"></div>' + (mode === "add" ? custom() : grid()) + '</div>'; cp.dataset.mode = mode || ""; if (mode === "add") svDraw(); lit(); }
      function svDraw() { var c = cp.querySelector(".mb-cpsv canvas"); if (!c) return; var g = c.getContext("2d"), h = hsv2rgb(hsv[0], 1, 1);
        g.fillStyle = hex(h[0], h[1], h[2]); g.fillRect(0, 0, 240, 150); var w = g.createLinearGradient(0, 0, 240, 0); w.addColorStop(0, "#fff"); w.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = w; g.fillRect(0, 0, 240, 150);
        var k = g.createLinearGradient(0, 0, 0, 150); k.addColorStop(0, "rgba(0,0,0,0)"); k.addColorStop(1, "#000"); g.fillStyle = k; g.fillRect(0, 0, 240, 150);
        var dot = cp.querySelector(".mb-cpsv > b"), hb = cp.querySelector(".mb-cphue b"); dot.style.left = hsv[1] * 100 + "%"; dot.style.top = (1 - hsv[2]) * 100 + "%"; hb.style.top = hsv[0] / 360 * 100 + "%";
        var r = hsv2rgb(hsv[0], hsv[1], hsv[2]); base = hex(r[0], r[1], r[2]); cp.querySelector(".mb-cph i").style.background = base; var hx = cp.querySelector(".mb-cphex"); if (document.activeElement !== hx) hx.value = base; }
      function cpOpen(i) { inp = i; var v = String(i.value || "#000000"); base = /^#[0-9a-f]{6}/i.test(v) ? v.slice(0, 7).toLowerCase() : "#000000"; al = /^#[0-9a-f]{8}$/i.test(v) ? Math.round(parseInt(v.slice(7), 16) / 2.55) : 100;
        render(); cp.hidden = false; cp.classList.remove("mb-cpon"); void cp.offsetWidth; cp.classList.add("mb-cpon"); }
      function cpClose() { if (cp.hidden) return; cp.classList.remove("mb-cpon"); setTimeout(function () { if (!cp.classList.contains("mb-cpon")) cp.hidden = true; }, 260); inp = null; }
      cp.addEventListener("click", function (e) { if (e.target === cp) { if (cp.dataset.mode === "add") render(); else cpClose(); return; }
        var b = e.target.closest("[data-cpc]"); if (b) { base = b.dataset.cpc; lit(); put(); return; }
        if (e.target.closest("[data-cpadd]")) { var r = rgb(base); hsv = rgb2hsv(r[0], r[1], r[2]); render("add"); return; }
        if (e.target.closest("[data-cpok]")) { mine = mine.filter(function (c) { return c !== base; }); mine.push(base); if (mine.length > 20) mine.shift(); try { localStorage.setItem(CK, JSON.stringify(mine)); } catch (er) {} render(); put(); } });
      cp.addEventListener("input", function (e) { if (e.target.type === "range") { al = +e.target.value; lit(); put(); }
        else if (e.target.classList.contains("mb-cphex") && /^#?[0-9a-f]{6}$/i.test(e.target.value.trim())) { var v = e.target.value.trim().replace(/^#?/, "#").toLowerCase(), r = rgb(v); hsv = rgb2hsv(r[0], r[1], r[2]); svDraw(); put(); } });
      cp.addEventListener("pointerdown", function (e) { var sv = e.target.closest(".mb-cpsv"); if (!sv) return; e.preventDefault(); var hue = e.target.closest(".mb-cphue"), el = hue || sv.querySelector("canvas");
        function mv(ev) { var R = el.getBoundingClientRect(), fx = Math.max(0, Math.min(1, (ev.clientX - R.left) / R.width)), fy = Math.max(0, Math.min(1, (ev.clientY - R.top) / R.height));
          if (hue) hsv[0] = fy * 359.9; else { hsv[1] = fx; hsv[2] = 1 - fy; } svDraw(); put(); }
        mv(e); function up() { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); }
        addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); });
      /* the picker closes with the sheet it belongs to */
      new MutationObserver(function () { if (inp && !inp.isConnected) cpClose(); }).observe(document.body, { childList: true, subtree: true });

      (function () { var busy = false; function fill() { if (busy || !chChart || !chAsset || chScreen.hidden || !CH_MS[chTf]) return; var line = /^(snap|fred|ratio|mktratio)$/.test(chAsset.src); if (line) return;
          var dl = chChart.getDataList(), x = dl[dl.length - 1]; if (!x || Date.now() < x.timestamp + CH_MS[chTf] + 6000) return; var a = chAsset, tf = chTf; busy = true;
          chLoad(a, tf).then(function (n) { busy = false; if (a !== chAsset || tf !== chTf || !chChart) return; var l = chChart.getDataList(), t = l.length ? l[l.length - 1].timestamp : 0; n.forEach(function (y) { if (y.timestamp >= t) chChart.updateData(y); }); }, function () { busy = false; }); }
        setInterval(fill, 4000); document.addEventListener("visibilitychange", function () { if (!document.hidden) setTimeout(fill, 300); }); })();
      /* the OHLC legend in two rows (Dami 12-13): Open High / Low Close; the library wraps at a width, so that width fits two items (measured on the newest candles) */
      (function () { var cv = document.createElement("canvas").getContext("2d");
        function lay(tp) { try { var t = tp.text || {}, W = chEl.chart.clientWidth, dl = chChart && chChart.getDataList(); if (!W || !dl || !dl.length) return;
          cv.font = (t.weight || "normal") + " " + (t.size || 12) + "px " + (t.family || "sans-serif"); var m = (t.marginLeft == null ? 8 : t.marginLeft) + (t.marginRight == null ? 8 : t.marginRight);
          var big = dl.slice(-300).reduce(function (a, k) { return Math.max(a, k.high); }, 0), w = cv.measureText("Close: " + big.toLocaleString("en-US", { minimumFractionDigits: chPrecNow, maximumFractionDigits: chPrecNow })).width + m;
          tp.offsetRight = Math.max(0, Math.round(W - (tp.offsetLeft || 0) - (2.6 * w))); } catch (er) {} }
        var st3 = chStyles; chStyles = function () { var o = st3.apply(this, arguments); if (o && o.candle && o.candle.tooltip) lay(o.candle.tooltip); return o; };
        window.__mbLay = lay; })();
      /* ==== UI Color (Dami 12-13): Copper (the default of CoinAtlas), Silver or Quartz, the three tenses of the Bitcoin Network tab. Every copper of the mobile app takes the new tone ==== */
      var UIK = "coinatlas-mobile-ui", UI = { copper: ["Copper", "CoinAtlas Default", "#c9a45c", "#1b1813"], silver: ["Silver", "Bitcoin Network · Present", "#c9ced6", "#18191b"], quartz: ["Quartz", "Bitcoin Network · Future", "#e8b4c8", "#1c1619"] };
      var MAP = { silver: [["#c9a45c", "#c9ced6"], ["201,164,92", "201,206,214"], ["#e3c486", "#e6e9ee"], ["#dcbc82", "#dfe3e8"], ["#e8c987", "#eef0f3"], ["#1b1813", "#18191b"], ["#231f18", "#202226"], ["#3b3326", "#33363c"], ["#211d16", "#1d1f22"], ["#e9dfc8", "#e4e6ea"], ["#a8987a", "#9aa0a8"], ["22,19,14", "19,20,22"], ["60,50,36", "52,55,60"], ["27,24,19", "24,25,27"], ["20,18,14", "18,19,21"], ["16,15,12", "15,16,17"]],
        quartz: [["#c9a45c", "#e8b4c8"], ["201,164,92", "232,180,200"], ["#e3c486", "#f3d3df"], ["#dcbc82", "#efc8d6"], ["#e8c987", "#f5dbe5"], ["#1b1813", "#1c1619"], ["#231f18", "#251d21"], ["#3b3326", "#3d2d35"], ["#211d16", "#221a1e"], ["#e9dfc8", "#efe1e7"], ["#a8987a", "#ab8c99"], ["22,19,14", "23,17,20"], ["60,50,36", "62,45,54"], ["27,24,19", "28,21,25"], ["20,18,14", "21,16,19"], ["16,15,12", "17,13,15"]] };
      function rx(f) { return new RegExp(f.charAt(0) === "#" ? f : f.split(",").join(",\\s*"), "gi"); }
      var uiNow = "copper"; try { uiNow = localStorage.getItem(UIK) || "copper"; } catch (er) {} if (!UI[uiNow]) uiNow = "copper";
      function uiSet(t) { uiNow = UI[t] ? t : "copper"; try { localStorage.setItem(UIK, uiNow); } catch (er) {}
        document.documentElement.style.setProperty("--mbcu", UI[uiNow][2]); document.documentElement.dataset.mbui = uiNow;
        Array.prototype.forEach.call(document.querySelectorAll("style"), function (el) { if (el.id === "mb-uix") return; if (el._mbo == null) { if (uiNow === "copper") return; el._mbo = el.textContent; }
          if (!/c9a45c|201,\s*164,\s*92|1b1813|3b3326/i.test(el._mbo)) return;
          var M = MAP[uiNow], txt = uiNow === "copper" ? el._mbo : el._mbo.split("}").map(function (c) { if (/btc-t-/.test(c)) return c; M.forEach(function (m) { c = c.replace(rx(m[0]), m[1]); }); return c; }).join("}");
          if (el.textContent !== txt) el.textContent = txt; }); }
      if (uiNow !== "copper") uiSet(uiNow); else document.documentElement.style.setProperty("--mbcu", UI.copper[2]);
      var uis = document.createElement("div"); uis.id = "mb-uis"; park.appendChild(uis);
      function uiPaint() { uis.innerHTML = '<div class="mb-uish">UI Color</div>' + Object.keys(UI).map(function (k) { var u = UI[k]; return '<button type="button" data-ui="' + k + '"' + (k === uiNow ? ' class="on"' : '') + '><i style="background:linear-gradient(150deg,' + u[3] + ' 25%,' + u[2] + ')"></i><b>' + u[0] + '</b><span>' + u[1] + '</span></button>'; }).join(""); }
      function uiWave(t) { if (t === uiNow) return; var c = UI[t][2], w = document.createElement("div"); w.id = "mb-uiw"; w.style.setProperty("--wc", c); document.body.appendChild(w);
        void w.offsetWidth; w.classList.add("go"); setTimeout(function () { uiSet(t); uiPaint(); }, 430); setTimeout(function () { w.remove(); }, 1200); }
      uis.addEventListener("click", function (e) { var b = e.target.closest("[data-ui]"); if (!b) return; Array.prototype.forEach.call(uis.querySelectorAll("[data-ui]"), function (x) { x.classList.toggle("on", x === b); });
        setTimeout(function () { if (BS.is(uis)) BS.close(); }, SHUT); setTimeout(function () { uiWave(b.dataset.ui); }, SHUT + 190); });
      var ls0 = chListSettings; chListSettings = function (show) { ls0.apply(this, arguments); if (!show) return; var bx = chSet.querySelector(".cs-set-in"); if (!bx) return;
        bx.insertAdjacentHTML("beforeend", '<button type="button" class="mb-uib" data-mbui="1"><span>UI Color</span><b>' + UI[uiNow][0] + '</b></button>');
        var ub = bx.querySelector(".mb-uib"); ub.addEventListener("click", function (e) { e.stopPropagation(); if (e.isTrusted === false && !window.__mbTest) return; uiOpen(); }); };
      function uiOpen() { uiPaint(); var bgc = getComputedStyle(document.getElementById("chart-screen")).backgroundColor; if (!chSet.hidden) chSet.hidden = true;
        setTimeout(function () { BS.open(uis, { home: park, bg: bgc, cls: "mb-bs-cs mb-bs-ui" }); }, 380); }
    })();

    /* ==== Data Export on the phone ==== */
    /* the format: always the Mobile Format; only the windows you scroll through on a phone (Fear & Greed, BTC|ETH Ratio, Bitcoin Network, the list) come as the wide image */
    var dxB = document.getElementById("dx-container");
    if (dxB) {
      dxB.addEventListener("click", function (e) { if (dxComb !== null) return; var it = e.target.closest("[data-dx], [data-dxx='coin']"); if (!it) return;
        var id = it.dataset.dx || "coin", fn = { t200: t2Share, stake: function () { stkShareOpen(null); }, fomc: fomcShare, dom: domShare, fg: fgShare, coin: function () { asOpen(1); } }[id]; if (!fn) return;
        e.stopImmediatePropagation(); e.preventDefault(); expWide = id === "fg"; fn(); }, true);
      new MutationObserver(function () { $$(".dx-combb + .t2-note", dxB).forEach(function (n) { if (n._mb) return; n._mb = 1; n.textContent = "Every image is made for a phone screen. Fear & Greed, BTC|ETH Ratio, Bitcoin Network and CoinAtlas Default come as wide images: on a phone you scroll through them."; }); })
        .observe(dxB, { childList: true, subtree: true }); }
    /* the Portfolio without any coin: the note at once, no loading */
    document.addEventListener("click", function (e) { var t = e.target.closest("[data-dxx='portfolio'], [data-dxpf]"); if (!t) return; try { pfMigrate(); } catch (er) {}
      var any = pfWallets.some(function (w) { return w.on !== false && (!w.manual || (w.holdings || []).some(function (h) { return +h.amount > 0; })); }); if (any) return;
      e.stopImmediatePropagation(); e.preventDefault(); var m = document.getElementById("dx-pf-m"); if (m) m.hidden = true; dxPending("Portfolio Image");
      var im = document.getElementById("pf-sh-img"); if (im) im.innerHTML = '<div class="pf-sh-wait">No Coins yet, add a wallet or coins in the Portfolio Manager.</div>'; $$("#pf-sh .pf-sh-foot").forEach(function (f) { f.style.display = "none"; }); }, true);
    document.addEventListener("click", function (e) { if (e.target.closest("#pf-sh-x")) $$("#pf-sh .pf-sh-foot").forEach(function (f) { f.style.display = ""; }); }, true);
    /* the loading bar keeps moving: a big step is spread out, and between steps it always creeps on */
    (function () { var v = 0, ref = null; (function bar() { var el = $$(".dx-pw"); if (el.length) { if (dxProg !== ref) { ref = dxProg; v = Math.min(v, dxProg.p || 0); if (!dxProg.p) v = 0; }
        var goal = dxProg.to >= 100 ? 100 : Math.min(96, dxProg.to); if (dxProg.to >= 100) v += Math.max(0.8, (100 - v) * 0.2); else if (v < goal) v += Math.max(0.12, (goal - v) * 0.018); else v += (97 - v) * 0.0012 + 0.006;
        v = Math.min(dxProg.to >= 100 ? 100 : 97, v); el.forEach(function (w) { var i = $(".dx-prog i", w), pc = $(".dx-pct", w); if (i) i.style.width = v.toFixed(2) + "%"; if (pc) pc.textContent = Math.round(v) + "%"; }); } else v = 0;
      requestAnimationFrame(bar); })(); })();

    /* ---- the coin export: Price or Market Cap on the left, the timeframe on the right, both as pickers; the picture keeps its size while a timeframe loads, and the chart draws itself in ---- */
    var AS_MC = false, asLoad0 = asLoad, asFrame0 = asFrame, tokShot0 = tokShot, tokFrame0 = tokFrame, shotLast = {}, shotAnim = {}, shotPlot = {}, animOff = 0;
    function geckoId(c) { return c.gecko_id || String(c.name).toLowerCase().replace(/ /g, "-"); } /* the list comes from several sources: its own id is not always CoinGecko's */
    var mcCache = {};
    function geckoMC(c, r) { /* the real market caps from CoinGecko: 5 minutes for a day, hourly up to 90 days, daily before */
      var now = Date.now(), y0 = Date.UTC(new Date().getUTCFullYear(), 0, 1), d0 = nyDay(now).start, days = { today: 1, "7d": 7, "30d": 30, year: Math.ceil((now - y0) / 864e5) + 1, all: 365, "1D": 1, "7D": 7, "1M": 30, "3M": 90, "1Y": 365, YTD: Math.ceil((now - y0) / 864e5) + 1, ALL: 365 }[r] || 1;
      var k = geckoId(c) + "|" + days, h = mcCache[k]; if (h && (h.p || now - h.at < 5 * 60000)) return h.p || Promise.resolve(h.l);
      var p = getJson("https://api.coingecko.com/api/v3/coins/" + geckoId(c) + "/market_chart?vs_currency=usd&days=" + days + (days === "max" ? "&interval=daily" : ""), 12000).then(function (j) {
        var l = (j && j.market_caps || []).filter(function (x) { return x[1] > 0; }).map(function (x) { return { t: x[0], v: x[1] }; }); if (l.length < 2) throw 0; mcSeen(c, l[0].t); mcCache[k] = { l: l, at: Date.now() }; return l; }, function (er) { delete mcCache[k]; throw er; });
      mcCache[k] = { p: p, at: now }; return p.then(function (l) { return (r === "today" || r === "1D") ? l.filter(function (x) { return x.t >= d0 - 36e5; }) : l; }); }
    asLoad = function (c, r) { if (!AS_MC) return asLoad0.apply(this, arguments); return geckoMC(c, r).catch(function () { /* no market caps from CoinGecko: each price times the supply of its day (CoinPaprika), the supply of today only as the last resort */
      return asLoad0(c, r).then(function (l) { var days = { today: 1, "7d": 7, "30d": 30 }[r] || 365; return supplyHist(c, days).then(function (S) { var j = 0, mx = function (m) { var v = mcPast(c, l.map(function (x) { return x.t; }), m.map(function (x) { return x.v; }), S[0][0]); return m.map(function (x, i) { return { t: x.t, v: v[i] }; }); }; return mx(l.map(function (x) { while (j < S.length - 2 && S[j + 1][0] < x.t) j++; var a = S[j], b = S[Math.min(j + 1, S.length - 1)], f = b[0] > a[0] ? Math.max(0, Math.min(1, (x.t - a[0]) / (b[0] - a[0]))) : 0; return { t: x.t, v: x.v * (a[1] + (b[1] - a[1]) * f) }; })); },
        function () { var k = c.market_cap > 0 && c.current_price > 0 ? c.market_cap / c.current_price : 1; return l.map(function (x) { return { t: x.t, v: x.v * k }; }); }); }); }); };
    asFrame = function (th, K) { if (!AS_MC || !asC) return asFrame0.apply(this, arguments); var keep = asC; asC = Object.assign({}, keep, { current_price: keep.market_cap || keep.current_price });
      try { return mcSwap(function () { return asFrame0(th, K); }); } finally { asC = keep; } };
    tokFrame = function (o, th, K) { if (AS_MC && o && o.title === "CoinAtlas Assets") { o.shotCls = (o.shotCls || "") + " mb-mc"; if (o.shotKey) o.shotKey += "|mc"; } return tokFrame0.apply(this, arguments); };
    var shotPills = {}, dI = CanvasRenderingContext2D.prototype.drawImage; /* a canvas carrying the pill spots hands them on to every canvas it is drawn onto (frame, head band, live preview) */
    CanvasRenderingContext2D.prototype.drawImage = function (im) { var r = dI.apply(this, arguments); if (im && im._pills && im.width) { var A = arguments, sx = 0, sy = 0, sw = im.width, sh = im.height, dx, dy, dw, dh;
        if (A.length >= 9) { sx = A[1]; sy = A[2]; sw = A[3]; sh = A[4]; dx = A[5]; dy = A[6]; dw = A[7]; dh = A[8]; } else { dx = A[1]; dy = A[2]; dw = A.length >= 5 ? A[3] : sw; dh = A.length >= 5 ? A[4] : sh; }
        var m = this.getTransform(), fx = dw / sw, fy = dh / sh; this.canvas._pills = im._pills.map(function (q) { var x = dx + (q.x - sx) * fx, y = dy + (q.y - sy) * fy; return { k: q.k, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, w: q.w * fx * m.a, h: q.h * fy * m.d }; }); }
      return r; };
    tokShot = function (o, w) { var r = tokShot0(o, w), key = o.shotKey + "|" + w, x = document.body.lastElementChild;
      if (!r && x && x.classList.contains("tok-shot") && /\bt2-card\b/.test(o.shotCls || "") && !x._t2) { x._t2 = 1; var y2 = String(o.shotKey || "").split("|")[1] || "", yb = document.querySelector('.fg-yr-menu [data-t2y="' + y2.slice(0, 4) + '"]'); /* TOTAL 200: the year picker as in the tab, the year being exported */
        x.insertAdjacentHTML("afterbegin", '<div class="fg-yr-wrap mb-yp mb-t2yp"><div class="fg-yr-pick"><button type="button" class="fg-yr-btn">' + (yb ? esc(yb.textContent.trim()) : esc(y2.slice(0, 4))) + ' ▾</button></div></div>');
        var xr1 = x.getBoundingClientRect(), q1 = x.querySelector(".mb-t2yp .fg-yr-btn").getBoundingClientRect(); shotPills[key] = [{ k: "y", l: (q1.left - xr1.left) / xr1.width, t: (q1.top - xr1.top) / xr1.height, w: q1.width / xr1.width, h: q1.height / xr1.height }]; }
      if (!r && x && x.classList.contains("tok-shot") && o.title === "CoinAtlas Assets" && !x._cv) { x._cv = 1; x.classList.add("mb-cv"); var pk = function (t, cls) { return '<div class="fg-yr-wrap tf-row' + (cls || "") + '"><div class="fg-yr-pick"><button type="button" class="fg-yr-btn">' + esc(t) + ' ▾</button></div></div>'; };
        var l1 = x.querySelector(".t > div:first-child"), a1 = x.querySelector(".chart-h-actions"), rn = (AS_R.filter(function (y) { return y[0] === asR; })[0] || [])[1] || "";
        if (l1) l1.insertAdjacentHTML("beforeend", pk(AS_MC ? "Market Cap" : "Price", " mb-mcw")); if (a1) a1.insertAdjacentHTML("beforeend", pk(rn));
        [].forEach.call(x.querySelectorAll(".chart-axis"), function (ax) { try { fitAx(ax); } catch (er) {} }); /* the export's time axis: no labels on top of each other either */
        var xr0 = x.getBoundingClientRect(); x._pills = [].map.call(x.querySelectorAll(".fg-yr-btn"), function (bt, i) { var q = bt.getBoundingClientRect(); return { k: i ? "r" : "p", l: (q.left - xr0.left) / xr0.width, t: (q.top - xr0.top) / xr0.height, w: q.width / xr0.width, h: q.height / xr0.height }; }); shotPills[key] = x._pills; /* where Price and the timeframe sit: they are tapped right in the preview */
        var sb = x.querySelector(".chart-h-actions .v > .m:last-child"); if (sb) { var pp = sb.textContent.replace(/^\s*·\s*/, "").split(" · "); if (pp.length > 1) sb.textContent = "· " + pp.slice(1).join(" · "); else sb.style.display = "none"; } } /* Price and the timeframe, as in the coin view */
      if (!r && x && x.classList.contains("tok-shot") && !shotPlot[key]) { var hs = x.querySelector(".chart-hit-area svg, .chart-hit-area"), xr = x.getBoundingClientRect(); if (hs) { var rr = hs.getBoundingClientRect(); shotPlot[key] = { l: (rr.left - xr.left) / xr.width, t: (rr.top - xr.top) / xr.height, w: rr.width / xr.width, h: rr.height / xr.height, bg: getComputedStyle(x).backgroundColor }; } }
      var seg = String(o.shotKey || "").split("|"), lk = (o.title || "") + "|" + seg.slice(0, seg[0] === "sk" ? 3 : 2).join("|") + "|" + w; /* the last chart of the same asset only: another asset never shows the one before */
      if (r && shotPills[key] && !r._pills) r._pills = shotPills[key].map(function (q) { return { k: q.k, x: q.l * r.width, y: q.t * r.height, w: q.w * r.width, h: q.h * r.height }; });
      if (r) { if (shotLast[lk] !== r) { shotLast[lk] = r; shotAnim[lk] = { t0: performance.now(), key: key }; } }
      else r = shotLast[lk] || null; /* a new timeframe still rendering: the last chart stays, same size, no jump */
      var an = shotAnim[lk], pl = an && shotPlot[an.key]; if (!r || !an || !pl || animOff > Date.now()) return r;
      var q = Math.min(1, (performance.now() - an.t0) / 1500); if (q >= 1) { shotAnim[lk] = null; return r; }
      var e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, c = document.createElement("canvas"); c.width = r.width; c.height = r.height; var g = c.getContext("2d"); g.drawImage(r, 0, 0);
      var x0 = (pl.l + pl.w * e) * r.width; g.fillStyle = pl.bg && pl.bg !== "rgba(0, 0, 0, 0)" ? pl.bg : "#1c1c1b"; g.fillRect(x0, pl.t * r.height - 2, (pl.l + pl.w) * r.width - x0 + 2, pl.h * r.height + 4); return c; };
    document.addEventListener("click", function (e) { if (e.target.closest("#as-dl, #as-cp, #as-gif, [data-exp]")) { animOff = Date.now() + 90000; setTimeout(function () { animOff = 0; }, 400); } }, true); /* a saved picture always has the whole chart */
    function asPick() { var ov = document.getElementById("as-sh"), ft = ov && $("#as-img", ov); if (!ft || $(".mb-asp", ft)) return;
      var rn = function () { return (AS_R.filter(function (x) { return x[0] === asR; })[0] || [])[1]; };
      ft.insertAdjacentHTML("afterbegin", '<div class="mb-asp"><div class="fg-yr-wrap tf-row"><div class="fg-yr-pick mb-asl"><button type="button" class="fg-yr-btn">' + (AS_MC ? "Market Cap" : "Price") + ' ▾</button><div class="fg-tf-menu"><div class="fg-tf-col">' +
        '<button type="button" data-mbas="p"' + (AS_MC ? '' : ' class="active"') + '>Price</button><button type="button" data-mbas="m"' + (AS_MC ? ' class="active"' : '') + '>Market Cap</button></div></div></div></div>' +
        '<div class="fg-yr-wrap tf-row"><div class="fg-yr-pick mb-asr"><button type="button" class="fg-yr-btn">' + esc(rn()) + ' ▾</button><div class="fg-tf-menu"><div class="fg-tf-col">' +
        AS_R.map(function (r) { return '<button type="button" data-mbasr="' + r[0] + '"' + (r[0] === asR ? ' class="active"' : '') + '>' + r[1] + '</button>'; }).join("") + '</div></div></div></div></div>'); }
    new MutationObserver(function () { asPick(); var pv = document.getElementById("as-img"); if (pv && !pv._mb) { pv._mb = 1; (function keep() { if (!pv.isConnected) return; var h = pv.offsetHeight; if (h > (pv._mh || 0)) { pv._mh = h; pv.style.minHeight = h + "px"; } asPlace(pv); requestAnimationFrame(keep); })(); } })
      .observe(document.body, { childList: true, subtree: true });
    /* the export windows (tk): a pill in the picture opens the choices that were the buttons below it */
    function tkPlace() { var pv = document.getElementById("tk-img"), cv = pv && pv.querySelector("canvas"), ps = cv && cv._pills, ov = document.getElementById("tk-sh"); if (!pv || !ov || ov.hidden) return;
      var bx = pv.querySelector(".mb-tkp"); if (!ps || !ps.length || !cv.width) { if (bx) bx.style.display = "none"; ov.classList.remove("mb-tkpo"); return; } ov.classList.add("mb-tkpo"); pv.style.position = "relative";
      if (!bx) { var segs = [].slice.call(ov.querySelectorAll(".as-seg [data-tks]")); pv.insertAdjacentHTML("beforeend", '<div class="mb-tkp fg-yr-wrap mb-yp"><div class="fg-yr-pick"><button type="button" class="fg-yr-btn"></button><div class="fg-yr-menu">' + segs.map(function (b) { var yb = document.querySelector('.fg-yr-menu [data-t2y="' + b.dataset.tks + '"]'); return '<button type="button" data-mbtks="' + esc(b.dataset.tks) + '"' + (b.classList.contains("on") ? ' class="active"' : '') + '>' + (yb ? yb.innerHTML : esc(b.textContent)) + '</button>'; }).join("") + '</div></div></div>'); bx = pv.querySelector(".mb-tkp"); }
      bx.style.display = ""; var q = ps[0], cr = cv.getBoundingClientRect(), pr = pv.getBoundingClientRect(), f = cr.width / cv.width, pk = bx.querySelector(".fg-yr-pick");
      pk.style.left = (cr.left - pr.left + q.x * f).toFixed(1) + "px"; pk.style.top = (cr.top - pr.top + q.y * f).toFixed(1) + "px"; pk.style.width = (q.w * f).toFixed(1) + "px"; pk.style.height = (q.h * f).toFixed(1) + "px"; }
    (function tkLoop() { tkPlace(); requestAnimationFrame(tkLoop); })();
    document.addEventListener("click", function (e) { var a = e.target.closest("[data-mbtks]"); if (!a) return; e.stopPropagation(); var ov = document.getElementById("tk-sh"), b = ov && ov.querySelector('.as-seg [data-tks="' + a.dataset.mbtks + '"]'); var bx = ov && ov.querySelector(".mb-tkp"); if (bx) bx.remove(); if (b) b.click(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); hovOff(); }, true);
    function asPlace(pv) { var cv = pv.querySelector("canvas.pf-co-live"), ps = cv && cv._pills, bx = pv.querySelector(".mb-asp"); if (!bx) return; if (!ps || !cv.width) { bx.style.display = "none"; return; } bx.style.display = "";
      var cr = cv.getBoundingClientRect(), pr = pv.getBoundingClientRect(), f = cr.width / cv.width; ps.forEach(function (q) { var el = bx.querySelector(q.k === "p" ? ".mb-asl" : ".mb-asr"); if (!el) return; var st = el.style;
        st.left = (cr.left - pr.left + q.x * f).toFixed(1) + "px"; st.top = (cr.top - pr.top + q.y * f).toFixed(1) + "px"; st.width = (q.w * f).toFixed(1) + "px"; st.height = (q.h * f).toFixed(1) + "px"; }); } /* the pickers sit invisibly right on the pills of the picture */
    document.addEventListener("click", function (e) { var a = e.target.closest("[data-mbas], [data-mbasr]"); if (!a) return; e.stopPropagation(); var ov = document.getElementById("as-sh"); if (!ov) return;
      if (a.dataset.mbasr) { var b = ov.querySelector('.as-seg [data-asr="' + a.dataset.mbasr + '"]'); if (b) b.click(); }
      else { AS_MC = a.dataset.mbas === "m"; asFrame.k = asFrame0.k = null; var id0 = asId; if (asC) asLoad(asC, asR).then(function (l) { if (id0 === asId) asPts = l; }, function () { if (id0 === asId) asPts = []; }); }
      $$(".mb-asp", ov).forEach(function (x) { x.remove(); }); asPick(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); hovOff(); }, true);

    /* ---- the F&G export (Dami 12-09): the header as everywhere (logo + CoinAtlas, the title centred below), the zone names readable above the line ---- */
    new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (x) { if (!x.classList || !x.classList.contains("fgp") || x._mbh) return; x._mbh = 1;
      var b = x.querySelector(".fgp-t b"), sp = x.querySelector(".fgp-h > span"); if (b) b.textContent = "CoinAtlas"; if (sp) { sp.className = "mb-fgp-l2"; sp.textContent = "Fear & Greed Index"; }
      setTimeout(function () { [].forEach.call(x.querySelectorAll("svg"), function (sv) { var L = sv.querySelectorAll("text.fg-zone-label"); [].forEach.call(L, function (t) { t.textContent = t.textContent.toUpperCase(); t.setAttribute("stroke", "#121211"); t.setAttribute("stroke-width", "3.5"); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); t.setAttribute("opacity", "0.85"); t.style.paintOrder = "stroke"; sv.appendChild(t); }); }); }, 0); /* on top of the line, with a dark rim */ }); }); })
      .observe(document.body, { childList: true });

    /* ---- the F&G export is the F&G tab as it looks (Dami 12-09): badge, timeframe, chart, gauge, History, Past Years, under the CoinAtlas header; only the live countdown and Compare stay out ---- */
    /* ---- export = the tab as it looks (Dami 12-09): its container cloned at phone width under the CoinAtlas header; canvases as pictures, what the tab hides stays hidden, live bits (drop) left out ---- */
    function tabShot(cid, name, file, drop) { var real = document.getElementById(cid); if (!real || real.offsetWidth < 200) return false;
      dxPending(name + " Image", "Drawing the tab…");
      loadH2C().then(function (h2c) { var RW = real.offsetWidth, W = RW + 34, sv0 = document.getElementById("logo-svg");
        var logo = sv0 ? '<img alt="" width="26" height="26" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#e8e2da" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + sv0.innerHTML.replace(/var\(--fg\)/g, "#e8e2da").replace(/var\(--bg\)/g, "#121211") + '</svg>') + '">' : "";
        var x = document.createElement("div"); x.className = "mb-fgx"; x.style.width = W + "px"; x.innerHTML = '<div class="mb-fgx-h"><div class="mb-fgx-t">' + logo + '<b>CoinAtlas</b></div><span>' + esc(name) + '</span></div>';
        var box = real.cloneNode(true), RA = real.querySelectorAll("*"), CA = box.querySelectorAll("*"), gone = [];
        for (var ri = 0; ri < RA.length; ri++) { if (!CA[ri]) continue; var rcs = getComputedStyle(RA[ri]); if (rcs.display === "none") { gone.push(CA[ri]); continue; } if (/inset/.test(rcs.boxShadow)) { var shc = rcs.boxShadow.match(/^(rgba?\([^)]*\))/); CA[ri].style.boxShadow = "none"; if (shc) CA[ri].style.borderColor = shc[1]; } /* html2canvas fills an inset ring */ if (RA[ri].tagName === "CANVAS" && RA[ri].width) { var im = new Image(), cs = getComputedStyle(RA[ri]); try { im.src = RA[ri].toDataURL(); } catch (er) {} im.style.cssText = "display:block;width:" + cs.width + ";height:" + cs.height + ";margin:" + cs.margin; CA[ri].parentNode.replaceChild(im, CA[ri]); } }
        gone.forEach(function (n) { if (n.parentNode) n.remove(); }); box.style.width = RW + "px"; box.style.margin = "0"; x.appendChild(box);
        x.insertAdjacentHTML("beforeend", '<div class="mb-fgx-f">' + esc(new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })) + ' · coinatlas</div>'); document.body.appendChild(x);
        (drop || []).concat([".chart-close-btn", ".fg-tf-menu", ".fg-yr-menu"]).forEach(function (q) { [].forEach.call(box.querySelectorAll(q), function (n) { n.remove(); }); });
        [].forEach.call(x.querySelectorAll("svg, svg *"), function (n) { ["fill", "stroke", "stop-color", "color"].forEach(function (at) { var v = n.getAttribute && n.getAttribute(at); if (v && v.indexOf("var(") > -1) n.setAttribute(at, v.replace(/var\((--[\w-]+)\)/g, function (m, nm) { return pfCss(nm); })); }); });
        dxStep("Rendering the image…", 72); return new Promise(function (r) { setTimeout(r, 300); }).then(function () { return h2c(x, { backgroundColor: getComputedStyle(document.body).backgroundColor || "#121211", scale: 4, useCORS: true, logging: false }); }).then(function (shot) { dxStep("Done", 100);
          x.remove(); var Hh = shot.height / 4, o = document.getElementById("pf-sh"); if (o) o.hidden = true;
          tkOpen({ title: name, still: true, baseW: W, gifK: 1, frame: function (th, K) { var c = document.createElement("canvas"); c.width = Math.round(W * K); c.height = Math.round(Hh * K); c.getContext("2d").drawImage(shot, 0, 0, c.width, c.height); return c; },
            name: function (ext) { return "coinatlas-" + file + "-" + new Date().toISOString().slice(0, 10) + "." + ext; } }); }, function (er) { x.remove(); throw er; });
      }).catch(function () { var im = document.getElementById("pf-sh-img"); if (im) im.innerHTML = '<div class="pf-sh-wait">The image could not be built. Please try again.</div>'; });
      return true; }
    var fomcShareD = fomcShare; fomcShare = function () { if (expWide || !tabShot("fomc-container", "Calendar", "calendar", [".mb-cev-b", "#mb-cev"])) return fomcShareD.apply(this, arguments); };
    var domShareD = domShare; domShare = function () { if (expWide || !tabShot("dom-container", "Dominance", "dominance")) return domShareD.apply(this, arguments); };

    var fgShareD = fgShare; fgShare = function () { if (expWide) return fgShareD.apply(this, arguments);
      var ready = fgData && fgData.length ? Promise.resolve() : (fgLoading || loadFGData(), snapWait(function () { return fgData && fgData.length; }, 15000));
      dxPending("Fear & Greed Image", "Loading the Fear & Greed data…");
      ready.then(function () { dxStep("Loading the drawing tool…", 35); return loadH2C(); }).then(function (h2c) { dxStep("Drawing the tab…", 50);
        var real = document.getElementById("fg-chart-container"), RW = real && real.offsetWidth > 200 ? real.offsetWidth : 366, W = RW + 34, sv0 = document.getElementById("logo-svg");
        var logo = sv0 ? '<img alt="" width="26" height="26" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#e8e2da" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + sv0.innerHTML.replace(/var\(--fg\)/g, "#e8e2da").replace(/var\(--bg\)/g, "#121211") + '</svg>') + '">' : "";
        var x = document.createElement("div"); x.className = "mb-fgx"; x.style.width = W + "px";
        x.innerHTML = '<div class="mb-fgx-h"><div class="mb-fgx-t">' + logo + '<b>CoinAtlas</b></div><span>Fear &amp; Greed Index</span></div>';
        var box; if (real && real.offsetWidth > 200 && real.children.length) { box = real.cloneNode(true); var RA = real.querySelectorAll("*"), CA = box.querySelectorAll("*"), gone = []; for (var ri = 0; ri < RA.length; ri++) if (CA[ri] && getComputedStyle(RA[ri]).display === "none") gone.push(CA[ri]); gone.forEach(function (n) { n.remove(); }); } /* what the tab hides stays hidden */
        else { box = document.createElement("div"); box.className = real ? real.className : "pinned-card chart-container"; var ids = real ? [real].concat([].slice.call(real.querySelectorAll("[id]"))) : []; ids.forEach(function (n) { n.id = "keep-" + n.id; }); box.id = "fg-chart-container"; x.appendChild(box); document.body.appendChild(x);
          try { fgContainer = box; renderFGChart(); } finally { fgContainer = real || fgContainer; ids.forEach(function (n) { n.id = n.id.slice(5); }); } }
        box.style.width = RW + "px"; box.style.margin = "0"; if (!box.parentNode) x.appendChild(box); x.insertAdjacentHTML("beforeend", '<div class="mb-fgx-f">' + esc(new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })) + ' · coinatlas</div>'); if (!x.parentNode) document.body.appendChild(x);
        ["#fg-timer", ".fg-cmp-btn", ".fg-tf-menu", ".mb-fgw", ".chart-close-btn"].forEach(function (q) { [].forEach.call(box.querySelectorAll(q), function (n) { n.remove(); }); });
        [].forEach.call(x.querySelectorAll("svg, svg *"), function (n) { ["fill", "stroke", "stop-color", "color"].forEach(function (at) { var v = n.getAttribute && n.getAttribute(at); if (v && v.indexOf("var(") > -1) n.setAttribute(at, v.replace(/var\((--[\w-]+)\)/g, function (m, nm) { return pfCss(nm); })); });
          var st = n.getAttribute && n.getAttribute("style"); if (st && st.indexOf("var(") > -1) n.setAttribute("style", st.replace(/var\((--[\w-]+)\)/g, function (m, nm) { return pfCss(nm); })); });
        [].forEach.call(box.querySelectorAll("text.fg-zone-label"), function (t) { var sv = t.ownerSVGElement; t.textContent = t.textContent.toUpperCase(); t.setAttribute("stroke", "#121211"); t.setAttribute("stroke-width", "3.5"); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); t.style.paintOrder = "stroke"; if (sv) sv.appendChild(t); }); /* the zone names over the line */
        [].forEach.call(box.querySelectorAll(".fg-gauge-col svg"), function (sv) { var b = sv.getBoundingClientRect(), c = sv.cloneNode(true); c.setAttribute("xmlns", "http://www.w3.org/2000/svg"); c.setAttribute("width", Math.round(b.width)); c.setAttribute("height", Math.round(b.height)); c.removeAttribute("style");
          var im = new Image(); im.width = Math.round(b.width); im.height = Math.round(b.height); im.style.display = "block"; im.style.margin = getComputedStyle(sv).margin; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(c)); sv.parentNode.replaceChild(im, sv); }); /* html2canvas draws an svg reliably only as an image */
        dxStep("Rendering the image…", 72); return new Promise(function (r) { setTimeout(r, 400); }).then(function () { return h2c(x, { backgroundColor: getComputedStyle(document.body).backgroundColor || "#121211", scale: 4, useCORS: true, logging: false }); }).then(function (shot) { dxStep("Done", 100);
          x.remove(); var Hh = shot.height / 4, o = document.getElementById("pf-sh"); if (o) o.hidden = true;
          tkOpen({ title: "Fear & Greed Index", still: true, baseW: W, gifK: 1, frame: function (th, K) { var c = document.createElement("canvas"); c.width = Math.round(W * K); c.height = Math.round(Hh * K); c.getContext("2d").drawImage(shot, 0, 0, c.width, c.height); return c; },
            name: function (ext) { return "coinatlas-fear-greed-" + new Date().toISOString().slice(0, 10) + "." + ext; } }); });
      }).catch(function () { if (document.querySelector(".mb-fgx")) document.querySelector(".mb-fgx").remove(); var im = document.getElementById("pf-sh-img"); if (im) im.innerHTML = '<div class="pf-sh-wait">The image could not be built. Please try again.</div>'; }); };

    /* ---- Download on a phone (Dami 12-10): PNG and GIF go through the share sheet, where "Save Image" puts them in the photos; where the sheet needs a fresh tap, a button asks for it; elsewhere the normal download ---- */
    new MutationObserver(function () { $$('[data-exp="png"]').forEach(function (b) { if (b.textContent !== "Export Image") b.textContent = "Export Image"; }); }).observe(document.body, { childList: true, subtree: true }); /* Dami 12-10: Image on a phone, PNG is for desktops */
    function xToast(msg, bad) { var t = document.getElementById("mb-xtoast"); if (!t) { t = document.createElement("div"); t.id = "mb-xtoast"; t.className = "pinned-card"; document.body.appendChild(t); }
      t.textContent = msg; t.classList.toggle("bad", !!bad); t.classList.remove("on"); void t.offsetWidth; t.classList.add("on"); clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove("on"); }, bad ? 3200 : 1800); if (navigator.vibrate) navigator.vibrate(bad ? [20, 60, 20] : 15); }
    /* ---- Dami 12-10: a finished export says so in the middle of the screen: a check that draws itself, "Export Successful" and where it went ---- */
    function xDone(sub) { var o = document.getElementById("mb-xdone"); if (!o) { o = document.createElement("div"); o.id = "mb-xdone"; document.body.appendChild(o); }
      o.innerHTML = '<div class="mb-xd-card"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><b>Export Successful</b><span>' + esc(sub || "") + '</span></div>';
      o.classList.remove("on", "out"); void o.offsetWidth; o.classList.add("on"); clearTimeout(o._tm); clearTimeout(o._tm2); if (navigator.vibrate) navigator.vibrate([12, 50, 18]);
      o._tm = setTimeout(function () { o.classList.add("out"); o._tm2 = setTimeout(function () { o.classList.remove("on", "out"); }, 450); }, 1900); o.onclick = function () { o.classList.add("out"); setTimeout(function () { o.classList.remove("on", "out"); }, 450); }; }
    function holdSave(url, nm) { /* no share sheet and no downloads (an in-app viewer): the picture itself, to press and hold and save */ var o = document.getElementById("mb-holdsv"); if (o) o.remove(); o = document.createElement("div"); o.id = "mb-holdsv";
      o.innerHTML = '<div class="mb-hs-t">Press and hold the picture, then "Save to Photos"</div><img alt="" src="' + url + '"><button type="button" class="gear">Done</button>'; document.body.appendChild(o); o.querySelector("button").onclick = function () { o.remove(); }; xDone(/\.gif$/i.test(nm || "") ? "Your GIF is ready. Press and hold it to save" : "Your image is ready. Press and hold it to save"); } /* an app viewer: the confirmation too, then the picture to keep */
    var aClick = HTMLAnchorElement.prototype.click, coarse = matchMedia("(pointer: coarse)").matches, inFrame = (function () { try { return window.self !== window.top; } catch (er) { return true; } })(); /* inside a viewer (an app showing the file in a frame): no share sheet, no downloads */
    HTMLAnchorElement.prototype.click = function () { var a = this, nm = a.download, href = a.href; if (!nm || !/\.(png|gif)$/i.test(nm) || !/^(blob:|data:)/.test(href) || !coarse) { var rr = aClick.apply(a, arguments); if (nm && /\.(png|gif)$/i.test(nm) && /^(blob:|data:)/.test(href)) xDone(/\.gif$/i.test(nm) ? "Your GIF was downloaded" : "Your image was downloaded"); return rr; }
      var gif = /\.gif$/i.test(nm);
      fetch(href).then(function (r) { return r.blob(); }).then(function (b) { var f = new File([b], nm, { type: gif ? "image/gif" : "image/png" });
        if (inFrame || !navigator.share || !navigator.canShare || !navigator.canShare({ files: [f] })) { var rd = new FileReader(); rd.onload = function () { holdSave(rd.result, nm); }; rd.readAsDataURL(b); return; }
        var go = function () { return navigator.share({ files: [f] }).then(function () { xDone(gif ? "The GIF is in your Camera Roll" : "The image is in your Camera Roll"); }); };
        go().catch(function (er) { if (er && er.name === "AbortError") return; if (er && er.name !== "NotAllowedError") { var rd2 = new FileReader(); rd2.onload = function () { holdSave(rd2.result, nm); }; rd2.readAsDataURL(b); return; }
          var bt = document.getElementById("mb-savep"); if (bt) bt.remove(); bt = document.createElement("button"); bt.id = "mb-savep"; bt.type = "button"; bt.className = "gear pf-sh-dl"; bt.textContent = "Save to Camera Roll"; document.body.appendChild(bt);
          var tm = setTimeout(function () { bt.remove(); }, 12000); bt.onclick = function () { clearTimeout(tm); bt.remove(); go().catch(function (e2) { if (!e2 || e2.name !== "AbortError") { var rd3 = new FileReader(); rd3.onload = function () { holdSave(rd3.result, nm); }; rd3.readAsDataURL(b); } }); }; }); /* the GIF took a while: the phone wants a new tap for the sheet */
      }, function () { xToast("The picture could not be saved", true); }); };
    document.addEventListener("click", function () { var d = document.querySelector('#exp-m [data-expdo="dl"]'); if (d && !d._cr) { d._cr = 1; d.innerHTML = '<b>Save to Camera Roll</b><span>Into your photos</span>'; } }); /* Dami 12-10: the phone's words */
    /* ---- Copy: the clipboard is asked right on the tap (iPhone allows it only then), the picture follows once it is built ---- */
    document.addEventListener("click", function (e) { var d = e.target.closest('[data-expdo="copy"]'); if (!d) return; if (!navigator.clipboard || !window.ClipboardItem) { xToast("Copying is blocked here. Use Save to Camera Roll", true); return; } var m = document.getElementById("exp-m");
      if (d.dataset.expdo && m && m._b && m._b.dataset.exp === "gif") return; var CB = navigator.clipboard, w0 = CB.write, ok, no, pr = new Promise(function (a, b) { ok = a; no = b; }), real;
      try { real = w0.call(CB, [new ClipboardItem({ "image/png": pr })]); } catch (er) { return; }
      var tm = setTimeout(function () { no(new Error("no picture")); }, 30000), done = function () { clearTimeout(tm); try { delete CB.write; } catch (er) {} if (CB.write !== w0) CB.write = w0; };
      CB.write = function (items) { done(); var it = items && items[0]; if (!it) return real; Promise.resolve(it.getType("image/png")).then(ok, no); return real; };
      real.then(function () { done(); xDone("Copied. Paste it anywhere"); }, function () { done(); xToast("Copy did not work here. Use Save to Camera Roll", true); }); }, true);

    /* ---- the F&G export (Dami 12-09): the header as everywhere (logo + CoinAtlas, the title centred below), the zone names readable above the line ---- */
    new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (x) { if (!x.classList || !x.classList.contains("fgp") || x._mbh) return; x._mbh = 1;
      var b = x.querySelector(".fgp-t b"), sp = x.querySelector(".fgp-h > span"); if (b) b.textContent = "CoinAtlas"; if (sp) { sp.className = "mb-fgp-l2"; sp.textContent = "Fear & Greed Index"; }
      setTimeout(function () { [].forEach.call(x.querySelectorAll("svg"), function (sv) { var L = sv.querySelectorAll("text.fg-zone-label"); [].forEach.call(L, function (t) { t.textContent = t.textContent.toUpperCase(); t.setAttribute("stroke", "#121211"); t.setAttribute("stroke-width", "3.5"); t.setAttribute("stroke-linejoin", "round"); t.setAttribute("paint-order", "stroke"); t.setAttribute("opacity", "0.85"); t.style.paintOrder = "stroke"; sv.appendChild(t); }); }); }, 0); /* on top of the line, with a dark rim */ }); }); })
      .observe(document.body, { childList: true });

    /* ---- Copy: the clipboard is asked right on the tap (iPhone allows it only then), the picture follows once it is built ---- */
    document.addEventListener("click", function (e) { var d = e.target.closest('[data-expdo="copy"]'); if (!d || !navigator.clipboard || !window.ClipboardItem) return; var m = document.getElementById("exp-m");
      if (d.dataset.expdo && m && m._b && m._b.dataset.exp === "gif") return; var CB = navigator.clipboard, w0 = CB.write, ok, no, pr = new Promise(function (a, b) { ok = a; no = b; }), real;
      try { real = w0.call(CB, [new ClipboardItem({ "image/png": pr })]); } catch (er) { return; }
      var tm = setTimeout(function () { no(new Error("no picture")); }, 30000), done = function () { clearTimeout(tm); try { delete CB.write; } catch (er) {} if (CB.write !== w0) CB.write = w0; };
      CB.write = function (items) { done(); var it = items && items[0]; if (!it) return real; Promise.resolve(it.getType("image/png")).then(ok, no); return real; };
      real.then(done, done); }, true);

    /* ---- the coin export is a snapshot of the moment it was opened: price and chart stay as they were, only the coin moves (also in the GIF) ---- */
    var asOpenS = asOpen; asOpen = function (step) { if (step === 2 && asC && !asC._snap) asC = Object.assign({}, asC, { _snap: Date.now() }); return asOpenS.apply(this, arguments); };
    var asLoadS = asLoad; asLoad = function (c, r) { var k = c && c._snap ? c.symbol + "|" + r + "|" + c._snap : null; if (!k) return asLoadS.apply(this, arguments); asLoad._c = asLoad._c || {}; return asLoad._c[k] || (asLoad._c[k] = asLoadS.apply(this, arguments).catch(function (er) { delete asLoad._c[k]; throw er; })); };
    /* ---- the coin export's head as in the coin view: CoinAtlas Assets in the app's font, under the price the ticker and the asset's tag ---- */
    var tokFrameA = tokFrame; tokFrame = function (o, th, K) { if (!o || o.title !== "CoinAtlas Assets" || expWide) return tokFrameA.apply(this, arguments);
      var c = asC, tg = ""; if (c) { var i0 = document.createElement("i"); try { i0.innerHTML = catLabel(c) || ""; } catch (er) {} tg = i0.textContent.trim(); o = Object.assign({}, o, { sub: String(c.symbol).toUpperCase() + (tg ? "  ·  " + tg : "") }); }
      return tokFrameA.call(this, o, th, K); };
    /* ---- Staking export: the asset's name under the coin as in the coin exports, under the rate only the kind (no provider); switching assets never shows the last one's chart ---- */
    var tokFrame1 = tokFrame; tokFrame = function (o, th, K) { if (o && o.title === "CoinAtlas Staking" && o.sub && !o.name) { var ps = String(o.sub).split(" · "); if (ps.length >= 3) o = Object.assign({}, o, { name: ps[ps.length - 1], sub: ps.slice(1, -1).join(" · ") }); } return tokFrame1.call(this, o, th, K); };
    /* ---- every export's head: logo + CoinAtlas, under it the title centred (Coin Of The Day: and "Voted by 0 People") ---- */
    var tokFrameH = tokFrame; tokFrame = function (o, th, K) { var t = o && o.title; if (!t || expWide || !/^CoinAtlas\s+\S/.test(t)) return tokFrameH.apply(this, arguments);
      var cotd = t === "CoinAtlas Assets" && asC && asC._cotd, l2 = cotd ? "Coin Of The Day" : t.replace(/^CoinAtlas\s+/, ""), l3 = cotd ? "Voted by 0 People" : "", EX = l3 ? 46 : 26;
      var cv = tokFrameH.apply(this, arguments), W = cv.width / K, H = cv.height / K, g0 = cv.getContext("2d"), px = g0.getImageData(Math.round(W / 2 * K), Math.round(16 * K), 1, 1).data, bg = "rgb(" + px[0] + "," + px[1] + "," + px[2] + ")";
      var o2 = document.createElement("canvas"); o2.width = cv.width; o2.height = Math.round((H + EX) * K); var g = o2.getContext("2d");
      g.drawImage(cv, 0, 0, cv.width, Math.round(20 * K), 0, 0, cv.width, Math.round(20 * K)); /* the rounded top corners stay at the top */
      g.drawImage(cv, 0, Math.round(20 * K), cv.width, cv.height - Math.round(20 * K), 0, Math.round((20 + EX) * K), cv.width, cv.height - Math.round(20 * K));
      g.setTransform(K, 0, 0, K, 0, 0); g.fillStyle = bg; g.fillRect(0, 20, W, EX + 2); g.fillRect(16, 12, W - 32, 46 + EX); /* the edges of the added band too, no empty corners */ var FFm = getComputedStyle(document.body).fontFamily;
      g.textBaseline = "alphabetic"; g.font = "700 21px " + FFm; g.fillStyle = "#e8e2da"; g.textAlign = "left"; var tw = g.measureText("CoinAtlas").width, x0 = (W - tw - 34) / 2; if (asLogo) g.drawImage(asLogo, x0, 22, 26, 26); g.fillText("CoinAtlas", x0 + 34, 43);
      g.textAlign = "center"; g.font = "600 16px " + FFm; g.fillStyle = cotd ? "#e0b04f" : "rgba(232,226,218,.85)"; g.fillText(l2, W / 2, 68);
      if (l3) { g.font = "500 12px " + FFm; g.fillStyle = "#9b8f83"; g.fillText(l3, W / 2, 88); } return o2; };
    /* ---- the export title: CoinAtlas with its logo at the top, under it only the tab's name (Sentiment Squares, not CoinAtlas Sentiment Squares) ---- */
    new MutationObserver(function () { $$(".snx-t > b").forEach(function (b) { if (/^CoinAtlas\s+\S/.test(b.textContent)) b.textContent = b.textContent.replace(/^CoinAtlas\s+/, ""); }); }).observe(document.body, { childList: true, subtree: true });

    /* ---- every search field: an X that empties it ---- */
    var QX = 'input[type=search]:not(#q):not(.csn-search), #btc-q, .tx-cpi, #mb-pfq, #mb-cpq', qxT = 0;
    function qxPos(i, b) { b.hidden = !i.value || i.hidden || !i.offsetWidth; if (b.hidden) return; var p = i.offsetParent; if (!p) return; b.style.left = (i.offsetLeft + i.offsetWidth - 32) + "px"; b.style.top = (i.offsetTop + i.offsetHeight / 2 - 14) + "px"; }
    function qxAdd() { qxT = 0; $$(QX).forEach(function (i) { var par = i.parentNode; if (!par || i._qx || par.querySelector(":scope > .q-clear")) { if (i._qx) qxPos(i, i._qx); return; }
      var b = document.createElement("button"); b.type = "button"; b.className = "mb-qx"; b.setAttribute("aria-label", "Clear the search"); b.textContent = "✕"; b.style.right = "auto"; b.style.transform = "none";
      if (getComputedStyle(par).position === "static") par.style.position = "relative"; i.after(b); i._qx = b; b._i = i; i.style.paddingRight = "34px"; qxPos(i, b); }); }
    new MutationObserver(function () { if (!qxT) qxT = requestAnimationFrame(qxAdd); }).observe(document.body, { childList: true, subtree: true }); qxAdd();
    document.addEventListener("input", function (e) { var i = e.target; if (i && i._qx) qxPos(i, i._qx); if (i && i.id === "btc-q" && !i.value) btcLatest(); }, true);
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".mb-qx"); if (!b || !b._i) return; e.preventDefault(); e.stopPropagation(); var i = b._i; i.value = ""; i.dispatchEvent(new Event("input", { bubbles: true })); b.hidden = true; i.focus(); }, true);
    /* ---- Bitcoin Network: an empty search goes to the newest block (no Back to now button), and on opening the chain stands with "now" in the middle ---- */
    function btcLatest() { try { var nb = document.querySelector("[data-btcnow]"); if (nb) { nb.click(); return; } btcQ = ""; btcGo(); } catch (er) {} }
    function btcMid() { var ch = document.querySelector("#btc-container .btc-chain"), dv = ch && ch.querySelector(".btc-div"); if (!ch || !dv) return false; var r = ch.getBoundingClientRect(), d = dv.getBoundingClientRect(); if (!r.width) return false;
      ch.scrollLeft += d.left + d.width / 2 - (r.left + r.width / 2); try { btcScroll = ch.scrollLeft; } catch (er) {} return true; }
    var btcBtn0 = document.getElementById("btc-btn"); if (btcBtn0) btcBtn0.addEventListener("click", function () { if (!btcBtn0.classList.contains("active")) return; try { btcScroll = null; } catch (er) {} var k = 0, ok = 0; (function go() { if (btcMid()) ok++; if (ok < 3 && ++k < 60) setTimeout(go, 150); })(); });

    /* ---- Bitcoin Network, Hashrate and Difficulty: 4Y instead of 3Y, and 4Y by default (Dami 12-12). mempool.space has no 4y period, so 4Y is "all" cut to the last four years ---- */
    if (typeof BX_HR !== "undefined" && typeof bx !== "undefined" && BX) { BX_HR.forEach(function (c) { if (c[0] === "3y") { c[0] = "4y"; c[1] = "4Y"; } }); bx.hr.p = "4y";
      var bxHash0 = BX.hashrate; BX.hashrate = function (p) { if (p !== "4y") return bxHash0.apply(this, arguments);
        return bxHash0.call(this, "all").then(function (d) { var cut = Date.now() - 4 * 365.25 * 864e5, pts = d.points.filter(function (x) { return x.t >= cut; }), df = d.difficulty.filter(function (x) { return x.t >= cut; }), pre = d.difficulty.filter(function (x) { return x.t < cut; }).pop();
          if (pre) df.unshift({ t: cut, d: pre.d, height: pre.height, change: null }); /* the step starts at the left edge with the difficulty of that day */
          return { points: pts, difficulty: df, current: d.current }; }); }; }
    /* ---- Bitcoin Network, Future box: status and date as one line on the right, e.g. "Draft of 5 Dec 2026" (Dami 12-12) ---- */
    (function () { var box = document.getElementById("btc-container"); if (!box) return;
      function join() { [].forEach.call(box.querySelectorAll(".btc-t-next .btc-card > .btc-row"), function (r) { var st = r.querySelector(".st"), dt = r.lastElementChild;
        if (!st || !dt || dt.tagName !== "SPAN" || dt.classList.contains("mb-bipd") || dt.contains(st)) return;
        var d = dt.textContent; dt.classList.add("mb-bipd"); dt.textContent = ""; st.remove(); st.className = "mb-bips"; dt.appendChild(st); dt.appendChild(document.createTextNode(" of " + d)); }); }
      /* the date of each of the three cards (Past, Present, Future) sits bottom left, next to More/Less, so it never breaks into two lines at the top right (Dami 12-18) */
      function foot() { [].forEach.call(box.querySelectorAll(".btc-t-past .btc-card, .btc-t-now .btc-card, .btc-t-next .btc-card"), function (c) {
        if (c.querySelector(":scope > .mb-bft")) return; var r = c.querySelector(":scope > .btc-row"), dt = r && r.lastElementChild;
        if (!dt || dt.tagName !== "SPAN" || r.children.length < 2) return;
        var f = document.createElement("div"), mo = c.querySelector(":scope > .btc-more"); f.className = "mb-bft"; dt.classList.add("mb-bdt"); f.appendChild(dt); if (mo) f.appendChild(mo); c.appendChild(f); }); }
      function run() { join(); foot(); }
      new MutationObserver(run).observe(box, { childList: true, subtree: true }); run(); })();
    /* ---- Bitcoin Network, newsletter: Optech writes "{{page.excerpt}}" (a Jekyll tag) in the text; it becomes the excerpt from the post's head, other {{…}} tags go (Dami 12-18) ---- */
    (function () { var liq = function (t) { var fm = (String(t).match(/^---([^]*?)---/) || [, ""])[1], ex = fm.match(/^excerpt:\s*>-?\s*\n((?:[ \t]+.*\n?)+)/m) || fm.match(/^excerpt:\s*['"]?(.+?)['"]?\s*$/m), e = ex ? ex[1].replace(/\s+/g, " ").trim() : "";
        return String(t).replace(/\{\{\s*page\.excerpt\s*\}\}/g, e).replace(/\{\{[^}]*\}\}/g, ""); };
      var raw0 = btcRaw; btcRaw = function (u) { var pr = raw0.apply(this, arguments); return /\/newsletters\//.test(u) ? pr.then(liq) : pr; };
      var md0 = btcMd; btcMd = function (t) { return md0(String(t).replace(/\{\{[^}]*\}\}/g, "")); };
      if (btcD.news && btcD.news.intro) { btcD.news.intro = btcD.news.intro.replace(/\{\{[^}]*\}\}/g, "").trim(); if (btcVisible) btcRender(); } })();

    /* ---- every export image: colours the image builder cannot read (color-mix, color(srgb …)) become plain rgba first; the Bitcoin Network image failed on them ---- */
    (function () { var RX = /color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([\d.]+%?))?\)/g, P = ["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "text-decoration-color", "column-rule-color", "caret-color", "fill", "stroke", "background-image", "box-shadow", "text-shadow"];
      var cv = function (m, r, g, b, a) { var A = a == null ? 1 : /%$/.test(a) ? parseFloat(a) / 100 : +a, c = function (v) { return Math.max(0, Math.min(255, Math.round(v * 255))); }; return "rgba(" + c(+r) + "," + c(+g) + "," + c(+b) + "," + A + ")"; };
      function fix(root) { [root].concat($$("*", root)).forEach(function (n) { var cs = getComputedStyle(n); P.forEach(function (k) { var v = cs.getPropertyValue(k); if (v && v.indexOf("color(") > -1) n.style.setProperty(k, v.replace(RX, cv), "important"); }); }); }
      var lh0 = loadH2C; loadH2C = function () { return lh0.apply(this, arguments).then(function (h) { return function (x, o) { try { fix(x); } catch (er) {} return h(x, o); }; }); }; })();
    /* ---- the coin export's Today: the very same data as the coin view (same exchange, 5-minute steps, from the day's open), so the change, Low and High agree ---- */
    var asLoadT = asLoad, asFull = {}, AS_TF = { today: "1D", "7d": "1W", "30d": "1M", year: "1Y", all: "ALL" }; /* every coin export: the very same data, chart and look as the coin view */
    asLoad = function (c, r) { if (AS_MC || !AS_TF[r] || typeof fetchChart !== "function") return asLoadT.apply(this, arguments);
      var pr = r === "today" ? fetchChart(c).then(function (d) { return { d: d, tag: d && d.tag }; }) : fetchAll(c, AS_TF[r]).then(function (d) { if (!d) throw 0; var sl = sliceTf(d, AS_TF[r]); if (sl.empty) throw 0; return { d: sl, tag: d.tag }; });
      return pr.then(function (q) { var d = q.d, tt = d && d.times, v = d && d.v; if (!tt || !v || v.length < 2 || !d.hi || !d.lo) throw 0; asFull[c.symbol + "|" + r] = q; return v.map(function (x, i) { return { t: tt[i], v: x }; }); }).catch(function () { delete asFull[c.symbol + "|" + r]; return asLoadT(c, r); }); };
    var asFrameV = asFrame; asFrame = function (th, K) { var c = asC, L = asPts || [], q = c && !AS_MC && asFull[c.symbol + "|" + asR];
      if (q && L.length > 1 && L.length === q.d.v.length) { var hk = c.symbol + "|" + asR + "|" + L.length + "|" + L[L.length - 1].t; if (asFrame.k !== hk) { var h = chart(c, q.d, q.tag, true, null, asR === "today" ? undefined : "ALL"); asFrame.k = hk; asFrame.h = h.replace(/<div class="mid">[\s\S]*?<\/div>/, "<div></div>"); } }
      return asFrameV.apply(this, arguments); };
    if (typeof AS_R !== "undefined") AS_R.forEach(function (x) { var L = { today: "Today", "7d": "1W", "30d": "1M", year: "Current Year", all: "All" }[x[0]]; if (L) x[1] = L; }); /* the timeframes named as in the coin view */
    (function () { var done = 0; function css() { if (done) return; var add = []; [].forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (er) { return; } [].forEach.call(rs || [], function (r) { var sel = r.selectorText; if (!sel || sel.indexOf("#pinned-container") < 0 || sel.indexOf("html.mob.mb-coin") < 0) return;
        var ns = sel.split(",").filter(function (x) { return x.indexOf("html.mob.mb-coin") > -1 && x.indexOf("#pinned-container") > -1; }).map(function (x) { return x.replace(/html\.mob\.mb-coin(:not\(\.mb-det\))?\s+#pinned-container/, "html.mob .tok-shot.mb-cv"); }).join(", "); if (ns) add.push(ns + " { " + r.style.cssText + " }"); }); });
        if (add.length) { done = 1; var st = document.createElement("style"); st.textContent = add.join("\n"); document.head.appendChild(st); } } css(); setTimeout(css, 1500); })(); /* the export card gets the coin view's own styles */
    /* ---- a stablecoin of another currency (EURC and the like) is worth more or fewer dollars every day: its real price history, not a flat line ---- */
    function ownCur(fn) { return function (c) { var S = c && String(c.symbol || "").toUpperCase(), i = S ? STABLECOINS.indexOf(S) : -1; if (i < 0 || usdStable(c)) return fn.apply(this, arguments);
      STABLECOINS.splice(i, 1); try { return fn.apply(this, arguments); } finally { STABLECOINS.splice(i, 0, S); } }; }
    fetchChart = ownCur(fetchChart); fetchAll = ownCur(fetchAll); fetchRange = ownCur(fetchRange);
    /* ---- Dami 12-10: "Current Year" in a timeframe picker goes to the year itself (2026 today, the new year once it starts): the picker then shows the year ---- */
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest('.tf-btn[data-tf="1Y"]'); if (!b) return; var m = b.closest(".fg-tf-menu"), y = m && m.querySelector('.tf-btn[data-tf="Y' + new Date().getFullYear() + '"]'); if (!y) return;
      e.stopPropagation(); e.preventDefault(); y.click(); }, true);
    /* ---- Dami 12-10: Hide Allocation glides closed as smoothly as it opened, instead of the page jumping ---- */
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("#pf-pie-btn"); if (!b || b._mbGo || typeof pfPie === "undefined" || !pfPie) return; var pie = document.getElementById("pf-pie"), w = pie && (pie.closest(".pf-pie-wrap") || pie); if (!w) return;
      e.stopPropagation(); e.preventDefault(); var h = w.offsetHeight; w.style.overflow = "hidden"; w.style.height = h + "px"; w.style.transition = "height .42s cubic-bezier(.4,0,.2,1), opacity .3s"; void w.offsetHeight; w.style.height = "0px"; w.style.opacity = "0";
      setTimeout(function () { b._mbGo = 1; try { b.click(); } finally { b._mbGo = 0; } }, 440); }, true);
    /* ---- Dami 12-11, Sentiment Squares: "1D" is called Today (it already runs from midnight New York time, as in the coin view); the tab sits centred in the room it has ---- */
    /* Dami 12-11, "Incorporate Portfolio Data into Charts": with it on, the coin view's chart shows your Average Entry of the Portfolio Manager on every coin you hold */
    if (typeof pfAvgFor === "function") { var pfAvgFor0 = pfAvgFor; pfAvgFor = function (sym) { if (!SET.hold) return H.classList.contains("mb-coin") ? null : pfAvgFor0.apply(this, arguments); try { if (pfStable(sym)) return null; var a = pfAvgOf(sym); return a > 0 ? a : null; } catch (e) { return null; } }; }
    if (typeof PF_TF !== "undefined") PF_TF.forEach(function (t) { if (t[0] === "1D") t[1] = "Today"; }); /* Portfolio: 1D runs from midnight New York (fetchChart), so it is Today */
    if (typeof SQ_TF !== "undefined") SQ_TF.forEach(function (t) { if (t[0] === "today") t[1] = "Today"; });
    (function () { var sc = document.getElementById("sq-container"); if (!sc) return; var busy = 0;
      function mid() { if (busy) return; busy = 1; requestAnimationFrame(function () { busy = 0; sc.style.marginTop = ""; if (sc.hidden || !sc.offsetHeight || !H.classList.contains("mb-tab")) return; var top = $("#mb-top"), t = top ? top.getBoundingClientRect().bottom : 0, cb = col.getBoundingClientRect().bottom, r = sc.getBoundingClientRect(), free = cb - t - (r.height + 10);
        if (free / 2 > 14) sc.style.marginTop = Math.round(free / 2) + "px"; }); } /* centred, never closer to the title than the gap of every tab */
      if (window.ResizeObserver) new ResizeObserver(mid).observe(sc); new MutationObserver(mid).observe(H, { attributes: true, attributeFilter: ["class"] }); window.addEventListener("resize", mid); })();
    /* ---- Dami 12-10, Snapshots: no year opens by itself; one full-width "Download Entire Snapshot Database" at the bottom while all years are closed ---- */
    (function () { var sb = document.getElementById("snap-btn"), box = document.getElementById("snap-container"); if (!sb || !box || typeof snapYrOpen === "undefined") return;
      sb.addEventListener("click", function () { if (snapVisible) snapYrOpen = null; });
      function dl() { if (box.hidden || box.querySelector(".snap-back") || !box.querySelector(".snap-yr")) return; var closed = !box.querySelector(".snap-yr.open"), w = box.querySelector(".mb-snapallw");
        if (closed && !w) { var c = box.querySelector(".pf-card") || box; c.insertAdjacentHTML("beforeend", '<div class="snap-dlw mb-snapallw"><button type="button" class="gear snap-dlb mb-snapall" data-snapzip="1">Download Entire Snapshot Database</button></div>'); }
        else if (!closed && w) w.remove(); }
      new MutationObserver(dl).observe(box, { childList: true, subtree: true }); })();
    /* ---- Dami 12-10: the tab's name under CoinAtlas sits centred under the word CoinAtlas (the logo beside it pushed it off) ---- */
    function tsubFit() { var a = document.getElementById("mb-ttl"), s2 = document.getElementById("mb-tsub"); if (!a || !s2 || !s2.offsetWidth) return; s2.style.paddingLeft = "0px"; } /* Dami 12-11: centred to the whole first line (logo + CoinAtlas), which is the screen's centre: no shift */
    new MutationObserver(tsubFit).observe(H, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function () { var ov = document.getElementById("tx-ov"); if (ov && !ov.hidden && !H.classList.contains("mb-txtab")) ov.hidden = true; }).observe(H, { attributes: true, attributeFilter: ["class"] }); /* out of the Transactions tab: its Add window does not stay open over another tab */ window.addEventListener("resize", tsubFit); (function () { var s3 = document.getElementById("mb-tsub"); if (s3) new MutationObserver(tsubFit).observe(s3, { childList: true, characterData: true, subtree: true }); })();
    /* ---- Dami 12-10 (USDC at $5475287402T): a stablecoin's line is drawn at the coin's price, and in Market Cap the chart hands on a copy whose "price" is the market cap.
       That copy reached fetchAll (the year picker loads the years), the flat line was cached at the market cap and then multiplied by the supply once more. The loaders always get the real price. ---- */
    function realPx(fn) { return function (c) { var o = c && coins.filter(function (x) { return x.symbol === c.symbol; })[0]; /* Dami 12-10 (ETH 90D "No all-time data"): every coin, not only stablecoins; a "price" 50 times the real one is the Market Cap copy */
      if (o && o.current_price > 0 && c.current_price !== o.current_price && (STABLECOINS.indexOf(String(c.symbol || "").toUpperCase()) > -1 || c.current_price > o.current_price * 50)) { var a = [].slice.call(arguments); a[0] = Object.assign({}, c, { current_price: o.current_price }); return fn.apply(this, a); } return fn.apply(this, arguments); }; }
    fetchChart = realPx(fetchChart); fetchAll = realPx(fetchAll); fetchRange = realPx(fetchRange);
    /* ---- Dami 12-13 (TRX at $0.276 drew flat steps): Binance prices some cheap coins only to 0.0001, so a coin under $1 moved in visible stairs.
       In the coin view such a chart takes the same candles from OKX, which quotes them a digit finer (TRX 0.27624); prices under $1 show 4 significant digits. ---- */
    var FINE = {}, finePrice = price; price = function (n) { if (n == null || !(n > 0) || n >= 1) return finePrice(n); var d = Math.min(20, 3 - Math.floor(Math.log10(n))); return "$" + n.toFixed(d).replace(/0+$/, "").replace(/\.$/, ""); };
    function fineTick(v) { var m = Infinity; for (var i = 1; i < v.length; i++) { var x = Math.abs(v[i] - v[i - 1]); if (x > 0 && x < m) m = x; } return m; }
    function fineOkx(c, d) { var v = d && d.v, t = d && d.times; if (!v || !t || v.length < 6 || d._fine || ttDay || d.tag === "CoinGecko" || d.tag === "CoinAtlas") return Promise.resolve(d);
      var last = v[v.length - 1], tick = fineTick(v); if (!(last > 0) || !(tick / last > 1.2e-4)) return Promise.resolve(d); /* already fine: 4+ significant digits per step */
      var st = t[1] - t[0], bar = st === 3e5 ? "5m" : st === 36e5 ? "1H" : null; if (!bar) return Promise.resolve(d);
      var pair = (c.pairs && c.pairs.okx) || String(c.symbol || "").toUpperCase().replace(/[^A-Z0-9]/g, "") + "-USDT", key = pair + "|" + bar + "|" + t[0] + "|" + t[t.length - 1];
      if (!FINE[key]) { var map = {}, page = function (after, n) { return getJson("https://www.okx.com/api/v5/market/candles?instId=" + pair + "&bar=" + bar + "&limit=300" + (after ? "&after=" + after : ""), 7000).then(function (j) { var rows = (j && j.data) || []; rows.forEach(function (r) { map[+r[0]] = [+r[4], +r[2], +r[3]]; });
          var old = rows.length ? +rows[rows.length - 1][0] : 0; return rows.length === 300 && old > t[0] && n < 4 ? page(old, n + 1) : map; }); };
        FINE[key] = page(0, 0).catch(function () { return null; }); }
      return FINE[key].then(function (m) { d._fine = 1; if (!m) return d; var nv = [], hit = 0;
        for (var i = 0; i < t.length; i++) { var r = m[t[i]]; if (r && r[0] > 0) { nv.push(r); hit++; } else nv.push(null); }
        var lr = nv[nv.length - 1] || nv[nv.length - 2]; if (hit < t.length * 0.9 || !lr || Math.abs(lr[0] - last) / last > 0.02) return d;
        var cl = nv.map(function (r, i) { return r ? r[0] : v[i]; }); if (!(fineTick(cl) < tick * 0.75)) return d; /* OKX is not finer for this coin: keep Binance */
        nv.forEach(function (r, i) { if (!r) return; v[i] = r[0]; if (d.hi) d.hi[i] = r[1]; if (d.lo) d.lo[i] = r[2]; }); d.tag = "OKX"; return d; }); }
    function finer(fn) { return function (c) { var pr = fn.apply(this, arguments); if (!H.classList.contains("mb-coin") || !c) return pr; /* the list's many small charts stay as they are: no extra calls */
      return Promise.resolve(pr).then(function (d) { return fineOkx(c, d); }); }; }
    fetchChart = finer(fetchChart); fetchRange = finer(fetchRange);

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
    /* ---- Price or Market Cap: the same chart, its values times the circulating supply (market cap / price), drawn in gold ---- */
    var MC = false, MCF = function (n) { return n == null ? "–" : compact(n); }, MCS = function (n) { return (n >= 0 ? "+" : "−") + compact(Math.abs(n)).slice(1) + "$"; };
    function mcSwap(fn) { var a = price, b = priceSigned, c5 = price5; price = MCF; priceSigned = MCS; price5 = MCF; try { return fn(); } finally { price = a; priceSigned = b; price5 = c5; } }
    var SNAP0 = Date.UTC(2026, 10, 12); /* the first Snapshot: a coin without a real Market Cap history starts here, nothing estimated before it */
    var mcFirst = {}; /* the earliest real market cap CoinGecko (its free last 365 days) or CoinPaprika gave for a coin: a coin without an older history starts there */
    function mcSeen(c, t) { var S = String(c.symbol).toUpperCase(); if (t > 0 && !(mcFirst[S] <= t)) mcFirst[S] = t; }
    function mcStart(c) { var f = mcFirst[String(c.symbol).toUpperCase()]; return f ? Math.min(SNAP0, f - 36e5) : SNAP0; }
    function mcNoHist(c) { mcHist(c); var h = mch[String(c.symbol).toUpperCase()]; return !(h && h.d); }
    function snapCut(d, t0) { var T = d && d.times; if (!T || T.length < 3) return d; var i = 0; while (i < T.length - 2 && T[i] < t0) i++; if (!i) return d;
      var n = T.length, o = {}; Object.keys(d).forEach(function (k) { o[k] = Array.isArray(d[k]) && d[k].length === n ? d[k].slice(i) : d[k]; }); return o; }
    var chart0 = chart; chart = function (c, d, tag, showClose, refKey) { var k = c && c.market_cap > 0 && c.current_price > 0 ? c.market_cap / c.current_price : 0, args = [].slice.call(arguments);
      if (d && usdStable(c) && !(MC && k) && !AS_MC) { var one = function (a) { return a && a.map(function () { return 1; }); }; args[1] = d = Object.assign({}, d, { v: one(d.v), hi: one(d.hi), lo: one(d.lo) }); args[0] = Object.assign({}, c, { current_price: 1 }); }
      if (!MC || !k || !d || !/^pinned:/.test(refKey || "")) return chart0.apply(this, args);
      var m = function (a) { return a && a.map(function (x) { return x * k; }); }, real = d.times && d.times.length > 1 ? realMC(c, d) : null; /* the real market caps of CoinGecko, on the chart's own times; times the supply only until they are there */
      args[0] = Object.assign({}, c, { current_price: real ? real[real.length - 1] : c.current_price * k }); var V = real || (d.times ? mcPast(c, d.times, m(d.v), Infinity) : m(d.v)); args[1] = Object.assign({}, d, { v: V, hi: V.slice(), lo: V.slice() }); /* Dami 12-10: Low and High are the lowest and highest point of the line itself, never a candle's wick times the supply */
      if (mcNoHist(c)) args[1] = snapCut(args[1], mcStart(c));
      args[1] = mcSane(args[1], c.market_cap); if (!args[1]) return placeholder(c, "No market cap data", true);
      return mcSwap(function () { return chart0.apply(null, args); }); };
    function mcSane(d, cap) { /* a market cap that cannot be (more than 50 times today's, not a number, zero or less) is never drawn: such points are left out */
      var V = d && d.v; if (!V || !(cap > 0)) return d; var lim = cap * 50, keep = []; for (var i = 0; i < V.length; i++) if (isFinite(V[i]) && V[i] > 0 && V[i] < lim) keep.push(i);
      if (keep.length === V.length) return d; if (keep.length < 2) return null; var n = V.length, o = {}; Object.keys(d).forEach(function (k) { o[k] = Array.isArray(d[k]) && d[k].length === n ? keep.map(function (i) { return d[k][i]; }) : d[k]; }); return o; }
    var asLoadM = asLoad; asLoad = function (c, r) { var p = asLoadM.apply(this, arguments); if (!AS_MC || !p || !p.then) return p; /* the hover chart in Market Cap: the same start */
      return p.then(function (l) { if (Array.isArray(l) && c && c.market_cap > 0) l = l.filter(function (x) { return isFinite(x.v) && x.v > 0 && x.v < c.market_cap * 50; }); if (!Array.isArray(l) || !mcNoHist(c)) return l; var t0 = mcStart(c), f = l.filter(function (x) { return x.t >= t0; }); return f.length >= 2 ? f : l.slice(-2); }); };
    var rmc = {}; /* "id|days": { l: [[t, cap]], at } or { p } */
    function realMC(c, d) { /* the market cap of each point of the chart: its price times the circulating supply of that moment (market cap / price from CoinGecko, else CoinPaprika) */
      var times = d.times, span = (times[times.length - 1] - times[0]) / 864e5, days = span <= 1.05 ? 1 : span <= 89 ? Math.ceil(span) + 1 : 365, k = String(c.symbol).toUpperCase() + "|" + days, h = rmc[k];
      if (!h || (!h.p && !h.l && Date.now() - h.at > 120000) || (h.l && Date.now() - h.at > 10 * 60000)) { var sym = c.symbol; rmc[k] = { p: 1, at: Date.now(), l: h && h.l };
        supplyHist(c, days).then(function (l) { rmc[k] = { l: l, at: Date.now() }; if (MC && CLs()[idx] && CLs()[idx].symbol === sym) updatePinnedChart(sym); }, function () { rmc[k] = { l: null, at: Date.now() }; }); h = rmc[k]; }
      var L = h && h.l; if (!L) return null; var out = [], j = 0;
      for (var i = 0; i < times.length; i++) { var t = times[i]; while (j < L.length - 2 && L[j + 1][0] < t) j++; var a = L[j], b = L[Math.min(j + 1, L.length - 1)], f = b[0] > a[0] ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0;
        out.push(d.v[i] * (a[1] + (b[1] - a[1]) * f)); } /* before the first known day: the supply of that first day */
      return mcPast(c, times, out, L[0][0]); }
    /* before CoinGecko's last 365 days: the real daily market cap that the one-time backfill wrote into data/mcap-history (DefiLlama, Coin Metrics) */
    var mch = {};
    /* TOTAL 200 and the dominance before CoinAtlas' own days (from 22 Nov 2025): data/mcap-history/TOTAL200.json, made once from Coin Metrics and DefiLlama, rows like data/dominance.json */
    if (typeof snapLoadDays === "function") { var sld0 = snapLoadDays, t2h = null;
      snapLoadDays = function () { return sld0.apply(this, arguments).then(function (d) { if (!t2h) t2h = repoJson("data/mcap-history/TOTAL200.json").then(function (h) { var n = 0; if (h && snapDomAll) Object.keys(h).forEach(function (k) { if (!snapDomAll[k] && Array.isArray(h[k])) { snapDomAll[k] = h[k]; n++; } }); return n; }, function () { return 0; }); return t2h.then(function () { return d; }); }); }; }
    new MutationObserver(function () { $$(".t2-src:not(.mb-cm)").forEach(function (n) { n.classList.add("mb-cm"); n.insertAdjacentHTML("beforeend", ' Before 22 Nov 2025: <a href="https://coinmetrics.io/community-network-data/" target="_blank" rel="noopener noreferrer">Coin Metrics</a> (CC BY-NC 4.0) and <a href="https://defillama.com/stablecoins" target="_blank" rel="noopener noreferrer">DefiLlama</a>.'); }); }).observe(document.body, { childList: true, subtree: true });
    function mcHist(c) { var S = String(c.symbol).toUpperCase(), h = mch[S]; if (h) return h.d; mch[S] = { d: null };
      repoJson("data/mcap-history/" + S + ".json").then(function (j) { if (!j || !j.caps || !j.start) return; mch[S].d = { t0: Date.parse(j.start + "T00:00:00Z"), caps: j.caps, src: j.src }; if (MC && CLs()[idx] && CLs()[idx].symbol === c.symbol) updatePinnedChart(c.symbol); }, function () {}); return null; }
    var MCSRC = { "CoinGecko": "https://www.coingecko.com", "Coin Metrics": "https://coinmetrics.io/community-network-data/", "DefiLlama": "https://defillama.com/stablecoins", "CoinDesk": "https://data.coindesk.com" };
    new MutationObserver(function () { $$(".pinned-card.mb-mc .chart-stats").forEach(function (st) { var c = CLs()[idx], h = c && mch[String(c.symbol).toUpperCase()], d = h && h.d; if (!d || !d.src || !MCSRC[d.src]) return; var n = st.nextElementSibling;
      if (n && n.classList.contains("mb-mcsrc")) return; st.insertAdjacentHTML("afterend", '<div class="info-credit mb-mcsrc">Market cap history: <a href="' + MCSRC[d.src] + '" target="_blank" rel="noopener noreferrer">' + d.src + '</a>' + (d.src === "Coin Metrics" ? ' (CC BY-NC 4.0)' : '') + '</div>'); }); }).observe(document.body, { childList: true, subtree: true }); /* where the long market cap history comes from */
    function mcPast(c, times, vals, first) { var H = mcHist(c); if (!H) return vals; var cut = first + 864e5;
      for (var i = 0; i < times.length; i++) { if (times[i] >= cut) break; var k = Math.round((times[i] - H.t0) / 864e5), v = k >= 0 && k < H.caps.length ? H.caps[k] : null; if (v > 0) vals[i] = v; } return vals; }
    function supplyHist(c, days) { /* [[t, circulating supply]]: CoinGecko first, CoinPaprika (free: a year of days, a day of hours) if CoinGecko fails */
      var gk = function () { return geckoSlot(c.market_cap_rank, function () { return getJson("https://api.coingecko.com/api/v3/coins/" + geckoId(c) + "/market_chart?vs_currency=usd&days=" + days + (days === "max" ? "&interval=daily" : ""), 12000); })
        .then(function (j) { var p = (j && j.prices) || [], m = (j && j.market_caps) || [], l = []; for (var i = 0; i < Math.min(p.length, m.length); i++) if (p[i][1] > 0 && m[i][1] > 0) l.push([m[i][0], m[i][1] / p[i][1]]); if (l.length < 2) throw 0; mcSeen(c, l[0][0]); return l; }); };
      var pp = function () { var pid = c.paprika_id || (String(c.symbol).toLowerCase() + "-" + String(c.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")), hr = days === 1, st = new Date(Date.now() - (hr ? 864e5 - 6e4 : 364 * 864e5)).toISOString().slice(0, hr ? 19 : 10) + (hr ? "Z" : "");
        return getJson("https://api.coinpaprika.com/v1/tickers/" + pid + "/historical?start=" + encodeURIComponent(st) + "&interval=" + (hr ? "1h" : "1d") + "&limit=5000", 12000)
          .then(function (a) { var l = (a || []).filter(function (x) { return x.price > 0 && x.market_cap > 0; }).map(function (x) { return [Date.parse(x.timestamp), x.market_cap / x.price]; }); if (l.length < 2) throw 0; mcSeen(c, l[0][0]); return l; }); };
      return gk().catch(pp); }
    var surg0 = surgicalChartUpdate; surgicalChartUpdate = function (box, c) { var k = c && c.market_cap > 0 && c.current_price > 0 ? c.market_cap / c.current_price : 0; /* the live tick: in Market Cap the new value too, or the line jumps to the bottom */
      if (usdStable(c) && !(MC && k)) return true; /* a dollar stays a dollar on the live tick too */
      if (!MC || !k || !box || !box.closest || !box.closest("#pinned-container")) return surg0.apply(this, arguments);
      var c2 = Object.assign({}, c, { current_price: c.current_price * k }); return mcSwap(function () { return surg0(box, c2); }); };
    new MutationObserver(function () { if (!MC) return; $$("#pinned-container .price-tooltip").forEach(function (tp) { /* any other way the tooltip is filled (a resting mouse): the short numbers too */
      var pe = $(".tt-price", tp), ge = $(".tt-gain", tp), num = function (t) { return parseFloat(String(t).replace(/[^0-9.]/g, "")); };
      if (pe && /^\$[\d,]+\.\d+$/.test(pe.textContent) && num(pe.textContent) >= 1e6) pe.textContent = MCF(num(pe.textContent));
      if (ge) { var m = ge.textContent.match(/^(.*\[)([+−-])([\d,]+\.\d+)\$\]$/); if (m && num(m[3]) >= 1e6) ge.textContent = m[1] + m[2] + compact(num(m[3])).slice(1) + "$]"; } }); })
      .observe(cont, { subtree: true, childList: true, characterData: true });
    /* ---- coin view chart (Dami 12-10): no tooltip under the thumb; while scrubbing, the big value shows the point's value and the line below its time; the dot on the line looks like the end dot ---- */
    var scr = null; (function scrub() { requestAnimationFrame(scrub); var tp = null; $$("#pinned-container .price-tooltip").forEach(function (t) { if (!t.hidden) tp = t; }); var pe = document.getElementById("mb-price"), se = document.getElementById("mb-sub");
      if (tp && H.classList.contains("mb-coin") && !(g && g.mode === "scrub")) { /* Dami 12-18: the line only while a finger holds the chart; a redraw (new coin, new timeframe) brought it back at the last tapped spot and it stayed */
        if (typeof mousePos !== "undefined") { mousePos.x = -1; mousePos.y = -1; } if (typeof activeChartHit !== "undefined") activeChartHit = null;
        $$("#pinned-container .chart-hit-area").forEach(function (h) { hideChartHover(h); }); tp = null; }
      if (tp && pe && H.classList.contains("mb-coin")) { var v = ($(".tt-price", tp) || {}).textContent || "", tm = ($(".tt-time", tp) || {}).textContent || "";
        if (!scr) scr = { p: pe.textContent, s: se ? se.innerHTML : "", v: null, tm: null }; else if (pe.textContent !== scr.v) scr.p = pe.textContent; /* a live tick while scrubbing: the value to go back to */
        if (pe.textContent !== v) pe.textContent = v; scr.v = v; if (se && scr.tm !== tm) { se.textContent = tm.replace(/^\[([^\]]*)\]\s*/, "Today · $1 "); scr.tm = tm; } pe.classList.add("mb-scrub");
        var ha = tp.closest(".chart-hit-area"), dot = ha && ha.querySelector(".hover-dot"), pl = ha && ha.querySelector("polyline"); if (dot && pl) { var sv = dot.ownerSVGElement, m = sv && sv.getScreenCTM(), hr = ha.getBoundingClientRect(), hd = ha.querySelector(".mb-hdot"); if (!hd) { hd = document.createElement("i"); hd.className = "mb-hdot"; ha.appendChild(hd); }
          if (m) { var q = sv.createSVGPoint(); q.x = +dot.getAttribute("cx"); q.y = +dot.getAttribute("cy"); q = q.matrixTransform(m); hd.style.left = (q.x - hr.left) + "px"; hd.style.top = (q.y - hr.top) + "px"; hd.style.display = "block"; } } } /* a round dot where the line meets the graph, whatever the chart's stretch */
      else if (scr) { $$("#pinned-container .mb-hdot").forEach(function (d) { d.style.display = "none"; }); if (pe) { pe.textContent = scr.p; pe.classList.remove("mb-scrub"); } if (se) se.innerHTML = scr.s; scr = null; } })();
    /* ---- the time axis under the coin chart: labels never run into each other; the session opens (London, New York) win over the plain hours ---- */
    (function axisFit() { requestAnimationFrame(axisFit); $$("#pinned-container .chart-axis").forEach(fitAx); })();
    function fitAx(ax) { var k = ax.innerHTML.length + "|" + ax.offsetWidth; if (ax._fit === k || !ax.offsetWidth) return; ax._fit = k;
      var sp = [].slice.call(ax.children); sp.forEach(function (x) { x.style.visibility = ""; }); var pri = function (x) { return /color/.test(x.getAttribute("style") || "") ? 0 : 1; }, kept = [];
      sp.slice().sort(function (a, b) { return pri(a) - pri(b); }).forEach(function (x) { var r = x.getBoundingClientRect(); if (kept.some(function (q) { return r.left < q.right + 6 && r.right > q.left - 6; })) x.style.visibility = "hidden"; else kept.push(r); }); }
    var mcHeld = null; /* the chart's tooltip, in Market Cap: the short numbers while the chart answers the move */
    window.addEventListener("mousemove", function (e) { if (!MC || mcHeld || !e.target.closest || !e.target.closest("#pinned-container .chart-hit-area")) return; mcHeld = [price, priceSigned, price5]; price = MCF; priceSigned = MCS; price5 = MCF; setTimeout(mcBack, 0); }, true);
    function mcBack() { if (!mcHeld) return; price = mcHeld[0]; priceSigned = mcHeld[1]; price5 = mcHeld[2]; mcHeld = null; } window.addEventListener("mousemove", mcBack);
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-mbmc]"); if (!b) return; e.stopPropagation(); MC = !!b.dataset.mbmc; if (document.activeElement) document.activeElement.blur();
      var c = CLs()[idx]; if (c) updatePinnedChart(c.symbol); }, true);
    function cardFix() {
      var card = $(".pinned-card", cont); if (!card || !H.classList.contains("mb-coin")) return;
      var act = $(".chart-h-actions", card), tf = card.querySelector(":scope > .tf-row"); if (act && tf) act.appendChild(tf); /* the timeframe under the change, on the right */
      var sub = $(".chart-h-actions .v > .m:last-child", card); if (sub && !sub._mb) { sub._mb = 1; var parts = sub.textContent.replace(/^\s*·\s*/, "").split(" · "); /* "· Today · Bitget": the timeframe sits in its button already */
        if (parts.length > 1) sub.textContent = "· " + parts.slice(1).join(" · "); else sub.style.display = "none"; }
      var left = $(".t > div:first-child", card); if (left && !$(".mb-mcw", left)) left.insertAdjacentHTML("beforeend", '<div class="fg-yr-wrap tf-row mb-mcw"><div class="fg-yr-pick"><button type="button" class="fg-yr-btn">' + (MC ? "Market Cap" : "Price") + ' ▾</button><div class="fg-tf-menu mb-mcm"><div class="fg-tf-col">' +
        [["", "Price"], ["1", "Market Cap"]].map(function (o) { return '<button type="button" data-mbmc="' + o[0] + '"' + (!!o[0] === MC ? ' class="active"' : '') + '>' + o[1] + '</button>'; }).join("") + '</div></div></div></div>');
      card.classList.toggle("mb-mc", MC);
      if (!$(".mb-detb", card)) card.insertAdjacentHTML("beforeend", '<button class="gear mb-detb" type="button">Details ' + IC.up + '</button>');
      var hit = $(".chart-hit-area", card); if (hit && !H.classList.contains("mb-det")) { /* the coin view always fits the screen it has (also under an app viewer's own bar): a short screen makes the coin smaller first, then the chart */
        var fitC = function (cs) { H.style.setProperty("--mbcs", cs + "px"); hit.style.height = ""; var room = col.getBoundingClientRect().bottom - card.getBoundingClientRect().bottom - 10; return hit.offsetHeight + room; };
        var CM = coinMax(), want = fitC(CM), MINC = isPad() ? 280 : 150; if (want < MINC) want = fitC(Math.max(isPad() ? 150 : 96, Math.round(CM - (MINC - want)))); hit.style.height = Math.max(90, Math.min(isPad() ? 560 : 300, want)) + "px"; }
      var sv0 = hit && $("svg", hit);
      if (drawNext && sv0) { drawNext = false; var sv = sv0, pl = sv && $("polyline, path", sv), n = pl ? ((pl.getAttribute("points") || pl.getAttribute("d") || "").match(/[\d.]+[ ,][\d.]+/g) || []).length : 100, dd = 1.5 + 0.7 * Math.min(1, n / 800);
        card.style.setProperty("--dd", dd.toFixed(2) + "s"); card.classList.add("mb-draw"); card._mbDraw = { t0: performance.now(), dd: dd, sv: sv }; clearTimeout(card._mbDt); card._mbDt = setTimeout(function () { card.classList.remove("mb-draw"); card._mbDraw = null; }, dd * 1000 + 100); }
      else if (card._mbDraw && sv0 && sv0 !== card._mbDraw.sv) { card._mbDraw.sv = sv0; sv0.style.animationDelay = (-(performance.now() - card._mbDraw.t0) / 1000).toFixed(3) + "s"; } /* new data while it draws (a price tick, the full chart): it goes on where it was, it does not start again */ /* a longer graph: a little longer, so the fast middle runs faster */
      if (rollNext) { var old = rollNext; rollNext = null; numTexts(card).forEach(function (t, k) { var sp = document.createElement("span"); t.parentNode.replaceChild(sp, t); roll(sp, old[k] || "", t.nodeValue, 0.8); }); }
      setWords(false);
    }
    var rp0 = renderPinned, up0 = updatePinnedChart; renderPinned = function () { rp0.apply(this, arguments); cardFix(); }; updatePinnedChart = function () { up0.apply(this, arguments); cardFix(); }; /* after every render of the real card */
    new MutationObserver(function () { cardFix(); }).observe(cont, { childList: true });
    window.addEventListener("resize", function () { var m = coinMax(), sp = isPad() ? 420 : 260; if (sp !== SP || m !== coinMax.was) { SP = sp; coinMax.was = m; Object.keys(cvs).forEach(function (k) { cvs[k].cv.remove(); delete cvs[k]; }); if (idx >= 0 && H.classList.contains("mb-coin")) place(0, false); } cardFix(); });

    /* ---- one coin: only the coin moves; the chart is drawn in again and the numbers turn ---- */
    var idx = -1, tex = {}, cvs = {}, POSE = TX_POSE, D = Math.min(2, window.devicePixelRatio || 1), stage = $("#mb-stage"), SP = 260; function coinMax() { return isPad() ? 280 : 202; } /* on the iPad a bigger coin, and more room to its neighbours */
    function texOf(c) { var S = c.symbol; if (!tex[S]) { tex[S] = { t: null }; txCoinLoad(c).then(function (t) { tex[S].t = t; }); } return tex[S]; }
    function backOf(c) { var t = texOf(c); if (!t.t) return null; return t.b || (t.b = coinBackTex(t.t, String(c.symbol).toUpperCase())); } /* Tails: the coin's back, without its logo */
    function canvasFor(i) { if (cvs[i]) return cvs[i]; var cv = document.createElement("canvas"); cv.width = cv.height = Math.round(coinMax() * D); cv._mbStage = 1; stage.appendChild(cv); return cvs[i] = { cv: cv, spin: Math.random() * 6, face: 0, flip: null }; }
    function place(dx, anim) { var keep = {}; [idx - 1, idx, idx + 1].forEach(function (i) { if (i < 0 || i >= CLs().length) return; keep[i] = 1; var o = canvasFor(i); o.cv.style.transition = anim ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none"; o.cv.style.transform = "translateX(" + ((i - idx) * SP + dx) + "px)"; }); wordsAt(dx, anim);
      Object.keys(cvs).forEach(function (k) { if (!keep[k]) { cvs[k].cv.remove(); delete cvs[k]; } }); }
    /* experiment: the name, the price and the ticker with its tag move with the coin, and the next coin's come in with it */
    function wordsAt(x, anim) { if (!SET.slide) x = 0; ["#mb-name", "#mb-price", "#mb-sub", "#mb-hold"].forEach(function (q) { var el = $(q); if (!el) return; if (anim) void el.offsetWidth;
      el.style.transition = anim ? "transform .45s cubic-bezier(.22,1,.36,1), opacity .45s" : "none"; el.style.transform = x ? "translateX(" + x + "px)" : ""; el.style.opacity = x ? Math.max(0, 1 - Math.abs(x) / SP).toFixed(3) : ""; }); }
    (function () { var pc = document.getElementById("pinned-container"); if (!pc) return; /* the coin view's time picker: 1D is called Today (the Charts tab keeps 1D) */
      function fix() { $$(".fg-yr-btn, .fg-tf-menu [data-tf='1D']", pc).forEach(function (b) { if (!/^\s*1D\b/.test(b.textContent)) return; var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (/\b1D\b/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/\b1D\b/, "Today"); break; } }); }
      new MutationObserver(fix).observe(pc, { childList: true, subtree: true, characterData: true }); fix(); })();
    function tfLabel() { var b = $("#pinned-container .fg-yr-btn"); return b ? b.textContent.replace(/[▾\s]+$/, "").trim() : "Today"; } /* the timeframe the user picked, nothing else */
    function bigOf(c) { return MC && c.market_cap ? MCF(c.market_cap) : price(c.current_price); } /* Dami 12-10: the big number under the name follows the chart: the market cap when the chart shows Market Cap */
    function setWords(anim, old) { var c = CLs()[idx]; if (!c) return; var S = String(c.symbol).toUpperCase(), p = bigOf(c);
      $("#mb-name").textContent = c.name; var tg = document.createElement("i"); tg.innerHTML = catLabel(c) || ""; tg = tg.textContent.trim(); /* the asset's tag, moved here out of the Locked Hoverchart */
      $("#mb-sub").textContent = (SET.names ? "" : c.name + "  ·  ") + S + (tg ? "  ·  " + tg : ""); $("#mb-hold").innerHTML = holdHtml(c);
      if (anim && old) roll($("#mb-price"), old, p); else if (!$(".mb-roll", $("#mb-price"))) $("#mb-price").textContent = p; }
    function setCoin(i, animate) {
      var c = CLs()[i]; if (!c) return; var oldP = idx >= 0 && CLs()[idx] ? bigOf(CLs()[idx]) : null, card = $(".pinned-card", cont);
      if (animate && card) { drawNext = true; } /* Dami 12-12: only the big price under the coin rolls; the card's texts (timeframe, change, Low, High) simply change when they change */
      var tf = idx >= 0 && CLs()[idx] && cardTf[CLs()[idx].symbol] || "1D"; /* the next coin keeps the timeframe */
      var left = cvs[idx]; if (left && idx !== i) setTimeout(function () { if (!left.flip) left.face = 0; }, 450); /* swiped away: back on Heads when you return */
      idx = i; pinnedCoins.length = 0; pinnedCoins.push(c); cardTf[c.symbol] = tf; renderPinned(); /* the real Locked Hoverchart */
      setWords(animate && !SET.slide, oldP); place(0, animate); /* sliding in, the new price needs no turning numbers */ [i - 1, i, i + 1].forEach(function (k) { if (CLs()[k]) texOf(CLs()[k]); });
    }
    var coinSrc = null, coinFrom = null; function CLs() { return coinSrc || displayCoins; } /* the coins the coin view swipes through: the list, or the Portfolio's own coins */
    function openCoin(i, list, from) { coinSrc = list || null; coinFrom = from || null; brandSync(); Object.keys(cvs).forEach(function (k) { cvs[k].face = 0; cvs[k].flip = null; }); H.classList.remove("mb-tab", "mb-det"); H.classList.add("mb-land", "mb-coin"); $("#mb-ttl").textContent = "CoinAtlas"; $("#mb-tsub").textContent = "Assets"; idx = -1; setCoin(i, false); col.scrollTop = 0; }
    function closeLand() { H.classList.remove("mb-land", "mb-det"); setTimeout(function () { if (!H.classList.contains("mb-land")) { H.classList.remove("mb-coin", "mb-tab"); if (pinnedCoins.length) { pinnedCoins.length = 0; renderPinned(); } tabClose(); } }, 450); }
    $("#mb-back").onclick = function () { if (coinFrom && H.classList.contains("mb-coin")) { var t = coinFrom; coinFrom = coinSrc = null; pinnedCoins.length = 0; renderPinned(); tabEnter(t); col.scrollTop = t._top || 0; return; } coinSrc = null; closeLand(); }; /* from the Portfolio: back to it */
    /* Dami 12-11: the Total Balance chart no longer closes by itself when you scroll back up */
    col.addEventListener("scroll", function () { if (!H.classList.contains("mb-det")) { col._arm = false; return; } if (col.scrollTop > 60) col._arm = true; else if (col._arm && col.scrollTop <= 2) { col._arm = false; H.classList.remove("mb-det"); cardFix(); } }, { passive: true }); /* back at the top: Details closes, as if its button were pressed */
    rowsEl.addEventListener("click", function (e) { var tr = e.target.closest("tr"); if (!tr || e.target.closest(".badge-stake")) return; e.stopImmediatePropagation(); openCoin(+tr.dataset.i); }, true);
    /* the Portfolio Manager: a tap on a coin opens it in the coin view, swiping goes through the Portfolio's coins, Back returns to the Portfolio */
    document.addEventListener("click", function (e) { var row = e.target.closest("#portfolio-container .pf-row[data-sym]"); if (!row || pfEdit || e.target.closest("button, input, a, label")) return;
      var rows = []; try { rows = pfRows(); } catch (er) { return; } var list = rows.map(function (r) { return r.c; }), i = rows.findIndex(function (r) { return r.h.sym === row.dataset.sym; }); if (i < 0) return;
      e.stopPropagation(); var t = openTab; if (t) t._top = col.scrollTop; openCoin(i, list, t); }, true);
    function holdHtml(c) { if (typeof pfRows !== "function") return ""; var r = null; try { r = pfRows().filter(function (x) { return x.c === c || String(x.h.sym).toUpperCase() === String(c.symbol).toUpperCase(); })[0]; } catch (e) {} if (!r) return "";
      var pl = ""; try { pl = pfPlHtml(r); } catch (e) {} return 'You hold ' + esc(pfAmt(r.amt)) + ' ' + esc(String(c.symbol).toUpperCase()) + ' · ' + price(r.val) + (pl ? ' · ' + pl : ''); } /* the coin in your Portfolio: amount, value, profit */
    document.addEventListener("click", function (e) { if (!e.target.closest(".mb-detb")) return; var y0 = col.scrollTop; if (H.classList.contains("mb-det") && y0 > 2) { col._arm = true; col.scrollTo({ top: 0, behavior: "smooth" }); return; } /* Dami 12-12: open and scrolled down: first the smooth scroll up (read before the class goes, which would shorten the page and jump), Details closes at the top */ var on = H.classList.toggle("mb-det"); var hit = $("#pinned-container .chart-hit-area");
      if (on) { var s = $("#pinned-container .chart-stats + *"); if (s) setTimeout(function () { col.scrollTo({ top: s.getBoundingClientRect().top + col.scrollTop - col.getBoundingClientRect().top - 90, behavior: "smooth" }); }, 30); } else cardFix(); });

    /* one finger on the coin screen: moved at once = swipe to the next coin; held still for a second on the chart = the line and the price, as the mouse on the desktop */
    var g = null, HOLD = 750, STILL = 12; /* held 0.75 s without moving more than a little: the line and the price; moved further before that: a swipe */
    function hitAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest && el.closest("#pinned-container .chart-hit-area"); }
    function scrub(x, y) { var h = $("#pinned-container .chart-hit-area"); if (!h) return; var r = h.getBoundingClientRect(), cx = Math.max(r.left + 1, Math.min(r.right - 1, x)), cy = Math.max(r.top + 1, Math.min(r.bottom - 1, y));
      cx = snapX(h, r, cx, cy); var t = document.elementFromPoint(cx, cy) || h;
      var ev = new MouseEvent("mousemove", { bubbles: true, clientX: cx, clientY: cy }); Object.defineProperty(ev, "clientX", { value: cx }); t.dispatchEvent(ev); } /* a made-up mouse event keeps only whole pixels: the exact x, or every second point of a month could never be reached */
    /* Dami 12-16: a month holds ~3 points per screen pixel, so a finger could never land on the one point that is a swing high or low: the dot stopped short of the peak. Within 2.5 px of the finger, a point that is the highest (or lowest) of its ±10 px neighbourhood pulls the dot onto it (both there: the one nearer the finger's height); anywhere else the nearest point, as before */
    function snapX(h, r, cx, cy) { var pl = h.querySelector("polyline"), P = pl && pl.points, n = P ? P.length : 0, W = 528, w = parseFloat(h.dataset.w) || W; if (n < 3 || !r.width) return cx;
      var pxW = w / W * r.width, ppx = (n - 1) / pxW, rel = (cx - r.left) / pxW; if (rel > 1.02) return cx; /* right of a live day's line: as before */
      var i0 = Math.max(0, Math.min(n - 1, Math.round(rel * (n - 1)))), near = Math.max(1, Math.round(2.5 * ppx)), wide = Math.max(near + 1, Math.round(10 * ppx));
      var ext = function (dir) { var b = -1; for (var i = Math.max(0, i0 - near); i <= Math.min(n - 1, i0 + near); i++) if (b < 0 || dir * (P[b].y - P[i].y) > 0) b = i; /* SVG y grows downwards: dir 1 = highest price */
        for (var j = Math.max(0, b - wide); j <= Math.min(n - 1, b + wide); j++) if (dir * (P[b].y - P[j].y) > 0) return -1; return b; };
      var hi = ext(1), lo = ext(-1), sv = pl.ownerSVGElement.getBoundingClientRect(), sy = function (i) { return sv.top + P[i].y / 202 * sv.height; }, k = hi < 0 ? lo : lo < 0 ? hi : (Math.abs(sy(hi) - cy) <= Math.abs(sy(lo) - cy) ? hi : lo); /* a high and a low side by side (a sharp drop): the one nearer the finger */
      if (k < 0) return cx; return r.left + k / (n - 1) * pxW; }
    function unscrub() { document.body.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: 1, clientY: 1 })); }
    col.addEventListener("pointerdown", function (e) { if (!H.classList.contains("mb-coin") || e.target.closest("button, a, .fg-tf-menu")) return;
      var onChart = !!hitAt(e.clientX, e.clientY), onCoin = !!e.target.closest("#mb-stage");
      g = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, mode: null, id: e.pointerId, coin: onCoin };
      if (onChart || onCoin) g.tm = setTimeout(function () { if (!g || g.mode) return; if (onChart) { g.mode = "scrub"; scrub(g.x, g.y); if (navigator.vibrate) navigator.vibrate(10); } else { g.mode = "toss"; toss(); } }, onChart ? HOLD : 550); });
    col.addEventListener("pointermove", function (e) { if (!g) return; if (e.pointerType === "mouse" && !e.buttons) return gEnd(); var dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (g.mode === "scrub") { e.preventDefault(); scrub(e.clientX, e.clientY); return; }
      if (g.mode && g.mode !== "swipe") return;
      if (!g.mode && Math.hypot(dx, dy) > STILL) { clearTimeout(g.tm); g.mode = Math.abs(dx) > Math.abs(dy) ? "swipe" : "scroll"; }
      if (g.mode !== "swipe") return; if ((idx === 0 && dx > 0) || (idx === CLs().length - 1 && dx < 0)) dx *= 0.3; g.dx = dx; place(dx); });
    function gEnd() { if (!g) return; var s = g; g = null; clearTimeout(s.tm); if (s.coin && !s.mode && cvs[idx] && !cvs[idx].flip) cvs[idx].jig = performance.now(); /* a tap on the coin: it wiggles, a hint that it can be held for a coinflip */ if (s.mode === "scrub") { unscrub(); return; } if (s.mode !== "swipe") return;
      var v = s.dx / Math.max(1, performance.now() - s.t), n = idx;
      if ((s.dx > SP * 0.3 || v > 0.5) && idx > 0) n--; else if ((s.dx < -SP * 0.3 || v < -0.5) && idx < CLs().length - 1) n++;
      if (n !== idx) { wordsAt((n - idx) * SP + s.dx, false); setCoin(n, true); if (navigator.vibrate) navigator.vibrate(8); } else place(0, true); }
    /* the chart's own answer to a finger or a pressed mouse (its line and price) only after the hold, never while swiping */
    ["mousemove", "touchstart", "touchmove"].forEach(function (t) { cont.addEventListener(t, function (e) { if (!e.isTrusted || !H.classList.contains("mb-coin") || (g && g.mode === "scrub")) return; if (e.target.closest && e.target.closest(".chart-hit-area")) e.stopPropagation(); }, true); });
    col.addEventListener("pointerup", gEnd); col.addEventListener("pointercancel", gEnd); col.addEventListener("contextmenu", function (e) { if (H.classList.contains("mb-coin")) e.preventDefault(); });
    /* every frame: the coins sway, follow the tilt, and spin hard after a long press */
    var last = performance.now();
    (function frame(now) { var dt = Math.min(0.05, (now - last) / 1000); last = now; tilt.x += (tilt.tx - tilt.x) * 0.08; tilt.y += (tilt.ty - tilt.y) * 0.08;
      if (H.classList.contains("mb-coin")) Object.keys(cvs).forEach(function (k) { var o = cvs[k], c = CLs()[k]; if (!c) return; o.spin += dt * 2 * Math.PI / 3.2;
        var ax = POSE[1] + Math.sin(o.spin + 1) * 0.05 + tilt.x * 0.4, rest = POSE[0] + (o.face ? Math.PI : 0) + Math.sin(o.spin) * 0.08 + tilt.y * 0.55, ay = rest;
        if (o.jig) { var jt = (now - o.jig) / 650; if (jt >= 1) o.jig = 0; else { var jw = Math.sin(jt * Math.PI * 5) * (1 - jt) * (1 - jt); ay += jw * 0.22; o.cv.style.rotate = (jw * 4).toFixed(2) + "deg"; } if (!o.jig) o.cv.style.rotate = ""; }
        if (o.flip) { var p = Math.min(1, (now - o.flip.t0) / o.flip.dur), ez = 1 - Math.pow(1 - p, 3); ay = o.flip.from + (o.flip.to + rest - POSE[0] - o.flip.from) * ez; o.cv.style.scale = (1 + Math.sin(p * Math.PI) * 0.22).toFixed(3); /* up toward you and back down */
          if (p >= 1) { o.flip = null; o.cv.style.scale = ""; } }
        var gg = o.cv.getContext("2d"), w = o.cv.width; gg.clearRect(0, 0, w, w);
        txDrawCoin(gg, w, 56, Math.cos(ax) * Math.cos(ay) < 0 ? backOf(c) : texOf(c).t, ay, ax); }); /* the back faces you: Tails */
      if (page !== L || hs || now < jumpTo) sway(now);
      requestAnimationFrame(frame); })(last);
    /* long press on the coin: a coinflip. Heads = the logo, Tails = the back; the coin stays as it fell until you swipe to another coin */
    var FLIPS_KEY = "coinatlas-coinflips";
    function toss() { var o = cvs[idx]; if (!o || o.flip) return; var tails = Math.random() < 0.5, t = $("#mb-toast"), turns = 5 + Math.floor(Math.random() * 3), now = performance.now();
      var from = POSE[0] + (o.face ? Math.PI : 0) + Math.sin(o.spin) * 0.08 + tilt.y * 0.55; /* whole turns, then it lands on the side it fell on */
      o.flip = { t0: now, dur: 1700, from: from, to: POSE[0] + turns * 2 * Math.PI }; o.face = tails ? 1 : 0;
      if (navigator.vibrate) navigator.vibrate([10, 40, 10, 40, 10]);
      try { var n = JSON.parse(localStorage.getItem(FLIPS_KEY)) || { heads: 0, tails: 0 }; n[tails ? "tails" : "heads"]++; localStorage.setItem(FLIPS_KEY, JSON.stringify(n)); } catch (e) {} /* counted, for the Statistics later */
      setTimeout(function () { t.innerHTML = '<div class="pf-title" style="margin:0">' + (tails ? "Tails" : "Heads") + '</div>'; t.classList.add("on"); if (navigator.vibrate) navigator.vibrate(30); setTimeout(function () { t.classList.remove("on"); }, 1900); }, 1650); }

    /* ---- the main screen: the list; swiping from right to left brings Sentiment Squares, then the other tabs ---- */
    /* Transactions: its own tab. Its button is our own; it opens the Portfolio Manager's window and shows only the Transactions there */
    (function () { var b = document.createElement("button"); b.type = "button"; b.id = "mb-txtab-btn"; b.hidden = true; b.textContent = "Transactions"; document.body.appendChild(b);
      b.addEventListener("click", function () { var pf = document.getElementById("pf-btn"), on = !b.classList.contains("active"); b.classList.toggle("active", on); H.classList.toggle("mb-txtab", on);
        if (pf && pf.classList.contains("active") !== on) pf.click(); }); })();
    var BOX = { "mb-txtab-btn": "portfolio-container", "fg-btn": "fg-chart-container", "ratio-btn": "ratio-container", "t200-btn": "t200-container", "dom-btn": "dom-container", "fomc-btn": "fomc-container", "pf-btn": "portfolio-container", "sq-btn": "sq-container",
      "stake-btn": "stake-container", "btc-btn": "btc-container", "snap-btn": "snap-container", "dx-btn": "dx-container", "tt-btn": "tt-container" }; /* each header button and the window it opens in the Landing Area */
    /* the list in the middle: to its left (swipe left to right) Charts, Data Export, Sentiment Squares, Fear and Greed, TOTAL 200, Dominance, BTC|ETH Ratio; to its right Calendar, Portfolio Manager, Staking, Bitcoin Network, Snapshots.
       The Roadmap lives in the bar at the bottom, Time Travel behind the clock there; UI Moving Mode is for the desktop */
    var ORDER = ["ratio-btn", "dom-btn", "t200-btn", "fg-btn", "sq-btn", "dx-btn", "charts-btn", "LIST", "fomc-btn", "pf-btn", "mb-txtab-btn", "stake-btn", "btc-btn", "snap-btn"];
    var TABS = ORDER.filter(function (id) { return id !== "LIST"; })
      .map(function (id) { return { btn: document.getElementById(id), box: BOX[id] && document.getElementById(BOX[id]) }; }).filter(function (t) { return t.btn; });
    var L = 0; TABS.forEach(function (t) { if (ORDER.indexOf(t.btn.id) < ORDER.indexOf("LIST")) L++; }); /* where the list sits */
    var posOf = function (i) { return i < L ? i : i + 1; }, tabAt = function (pg) { return pg === L ? null : TABS[pg < L ? pg : pg - 1]; };
    var page = L, hs = null, openTab = null;
    /* ---- the slab cards (Dami 12-10): a small, still version of their tab with the Top 5 of 9 Dec 2026, frozen into the file (logos and Today charts), never live ---- */
    var PREV5 = /*PREV5*/null, PVLOGO = {};
    PREV5 = (PREV5 || []).filter(function (c) { if (c.p) return true; PVLOGO[c.s] = c.logo; return false; }); PREV5.forEach(function (c) { PVLOGO[c.s] = c.logo; });
    /* Dami 12-20: chart list pairs (BTCETH, Bitcoin Currency Pairs) load data/logos/BTC.png relative to the page; mobile.html stands alone, so use the logos inside the file */
    if (typeof chnFlag === "function") { var cfl0 = chnFlag; chnFlag = function (c) { var L = (c === "btc" || c === "eth") && PVLOGO[c.toUpperCase()]; return L ? '<img class="csn-fl" src="' + L + '" alt="">' : cfl0.apply(this, arguments); }; }
    /* ---- no data source reachable (an app's file viewer): the example coins are the frozen Top 5 of 9 Dec 2026 with their logos and day charts, not made-up numbers ---- */
    var sample0 = sample; sample = function () { var day = nyDay(Date.now()), now = Math.max(day.start + 36e5, Date.now()), ord = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP"], caps = { BTC: 19.96e6, ETH: 120.7e6, USDT: 186e9, BNB: 137.7e6, SOL: 560e6, XRP: 60.4e9 };
      var out = ord.map(function (S, i) { var c = PREV5.filter(function (x) { return x.s === S; })[0], p = c ? c.p : [1, 1], n = p.length, ts = p.map(function (v, k) { return Math.round(day.start + (now - day.start) * k / (n - 1)); }), last = p[n - 1];
        return { name: c ? c.n : "Tether", symbol: S.toLowerCase(), current_price: last, market_cap: S === "USDT" ? caps.USDT : last * caps[S], market_cap_rank: i + 1, image: PVLOGO[S] || "", pairs: {}, first_seen: Date.now() - 864e5 * 30, _pv: 1,
          day: { v: p.slice(), hi: p.map(function (v) { return v * 1.0008; }), lo: p.map(function (v) { return v * 0.9992; }), times: ts, tag: "CoinAtlas · 9 Dec 2026" } }; });
      out.sort(function (x, y) { return y.market_cap - x.market_cap; }).forEach(function (c, i) { c.market_cap_rank = i + 1; }); /* the ranks follow the market caps of that day */
      setTimeout(function () { try { if (/example coins/.test(noticeEl.textContent)) noticeEl.textContent = "No live data reachable. Showing the Top coins of 9 Dec 2026 instead."; } catch (er) {} }, 0);
      return out.length ? out : sample0(); };
    var fetchChart0 = fetchChart; fetchChart = function (c) { if (c && c._pv && c.day) { if (!ttDay) { chartCache[c.symbol + "-" + sourceKey] = { d: c.day, at: Date.now() }; dayOpenCache[c.symbol] = { open: c.day.v[0], change: (c.day.v[c.day.v.length - 1] / c.day.v[0] - 1) * 100 }; } return Promise.resolve(c.day); } return fetchChart0.apply(this, arguments); };
    var txCoinLoad0 = txCoinLoad; txCoinLoad = function (c) { var S = String(c && c.symbol || "").toUpperCase(); return txCoinLoad0.apply(this, arguments).then(function (t) { if (t || !PVLOGO[S]) return t;
      return new Promise(function (ok) { var im = new Image(); im.onload = function () { try { ok(txCoinTex(im, S)); } catch (er) { ok(null); } }; im.onerror = function () { ok(null); }; im.src = PVLOGO[S]; }); }); }; /* no repository reachable: the logo baked into the file */
    function pvLine(p, w, h, col, fill) { var lo = Math.min.apply(null, p), hi = Math.max.apply(null, p), r = hi - lo || 1, pts = p.map(function (v, k) { return (k / (p.length - 1) * w).toFixed(1) + "," + (h - 2 - (v - lo) / r * (h - 4)).toFixed(1); });
      return '<svg class="mb-pvl" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + (fill ? '<polygon points="0,' + h + ' ' + pts.join(" ") + ' ' + w + ',' + h + '" fill="' + col + '" opacity=".14"/>' : '') + '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>'; }
    function pvChg(c) { var a = c.p[0], z = c.p[c.p.length - 1]; return (z / a - 1) * 100; }
    function pvPct(x) { return (x >= 0 ? "+" : "") + x.toFixed(2) + "%"; }
    function pvCol(x) { return x >= 0 ? "#4cc27a" : "#f0716a"; }
    function pvUsd(v) { return "$" + (v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(v >= 1 ? 2 : 4)); }
    function pvRow(c, right) { var ch = pvChg(c); return '<div class="mb-pvr"><img alt="" src="' + c.logo + '"><div class="mb-pvn"><b>' + esc(c.n) + '</b><span>' + c.s + '</span></div>' + pvLine(c.p, 74, 22, pvCol(ch)) + '<div class="mb-pvv">' + (right ? right(c, ch) : '<b>' + pvUsd(c.p[c.p.length - 1]) + '</b><span style="color:' + pvCol(ch) + '">' + pvPct(ch) + '</span>') + '</div></div>'; }
    function prevFace(id, nm) { var P = PREV5 || []; if (!P.length) return '<div class="pinned-card chart-container mb-ph"><div class="pf-title">' + nm + '</div></div>';
      var hd = "", body = "";
      if (id === "ratio-btn") { var r = P[0].p.map(function (v, k) { return v / (P[1].p[k] || P[1].p[P[1].p.length - 1]); }), ch = (r[r.length - 1] / r[0] - 1) * 100;
        body = '<div class="mb-pvbig"><img alt="" src="' + P[0].logo + '"><span>|</span><img alt="" src="' + P[1].logo + '"><b>' + r[r.length - 1].toFixed(2) + '</b><i style="color:' + pvCol(ch) + '">' + pvPct(ch) + '</i></div>' + pvLine(r, 300, 92, "#e0b04f", true); }
      else if (id === "btc-btn") { var c0 = P[0], cb = pvChg(c0); body = '<div class="mb-pvbig"><img alt="" src="' + c0.logo + '"><b>' + pvUsd(c0.p[c0.p.length - 1]) + '</b><i style="color:' + pvCol(cb) + '">' + pvPct(cb) + '</i></div>' + pvLine(c0.p, 300, 92, "#f7931a", true); }
      else if (id === "sq-btn") body = '<div class="mb-pvsq">' + P.map(function (c) { var ch = pvChg(c), a = Math.min(1, Math.abs(ch) / 4); return '<div style="background:' + (ch >= 0 ? "rgba(76,194,122," : "rgba(240,113,106,") + (0.18 + a * 0.5).toFixed(2) + ')"><img alt="" src="' + c.logo + '"><b>' + c.s + '</b><span>' + pvPct(ch) + '</span></div>'; }).join("") + '</div>';
      else if (id === "mb-txtab-btn") body = P.slice(0, 4).map(function (c, k) { return pvRow(c, function (c2) { var buy = k % 3 !== 2; return '<b style="color:' + (buy ? "#4cc27a" : "#f0716a") + '">' + (buy ? "Buy" : "Sell") + '</b><span>' + pvUsd(c2.p[Math.floor(c2.p.length * (0.2 + k * 0.18))]) + '</span>'; }); }).join("");
      else if (id === "stake-btn") { var apy = { ETH: "2.9%", SOL: "6.8%", BNB: "1.6%", XRP: "-", BTC: "-" }; body = P.filter(function (c) { return apy[c.s] !== "-"; }).map(function (c) { return pvRow(c, function () { return '<b style="color:#4cc27a">' + apy[c.s] + '</b><span>APY</span>'; }); }).join(""); }
      else body = P.slice(0, 4).map(function (c) { return pvRow(c); }).join(""); /* Portfolio Manager, Snapshots */
      return '<div class="pinned-card chart-container mb-ph mb-pv">' + hd + body + '</div>'; }
    $("#mb-tabs").innerHTML = TABS.map(function (t, i) { var nm = esc(t.btn.textContent.trim()), id = t.btn.id;
      if (id === "dom-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-dom"></div><div class="mb-tn">' + nm + '</div></div>';
      if (id === "snap-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-snp"><canvas class="mb-snpcv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Snapshots: a dataset is photographed and filed */
      if (id === "btc-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-bn"><canvas class="mb-bncv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Bitcoin Network: a press that makes blocks */
      if (id === "stake-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-stk"><i class="mb-dsh"></i><canvas class="mb-stkcv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Staking: a Polygon token that makes new tokens */
      if (id === "dx-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-dxs"><i class="mb-dsh"></i><canvas class="mb-dxcv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Data Export: the download coin that swallows the Top 200 */
      if (id === "fomc-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-cal"><i class="mb-dsh"></i><canvas class="mb-calcv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Calendar: a big tear-off calendar */
      if (id === "fg-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-fgs"><i class="mb-dsh"></i><canvas class="mb-fgcv"></canvas></div><div class="mb-tn">' + nm + '</div></div>'; /* Fear and Greed: Saturn with the Fear and Greed half ring going round it */
      if (id === "t200-btn") return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage mb-t2"><i class="mb-dsh"></i><canvas class="mb-dcv"></canvas><div class="mb-dust"></div></div><div class="mb-tn">' + nm + '</div></div>'; /* TOTAL 200: the card is its coin */ /* Dominance: no board, its four coins float */
      var ed = ""; for (var k = 0; k < 10; k++) { var l = 18 + k * 1.6; ed += '<div class="mb-edge" style="transform:translateZ(' + (k * 1.4).toFixed(1) + 'px);background:rgb(' + [l, l, l - 2].map(Math.round).join(",") + ')"></div>'; } /* a slab with a real thickness: ten layers, darker to the back */
      return '<div class="mb-tp" data-t="' + i + '"><div class="mb-stage"><div class="mb-floor"></div><div class="mb-board">' + ed + '<div class="mb-face">' + (t.box ? '<div class="pinned-card chart-container mb-ph mb-soonc"><span>Coming Soon</span></div>' : chartsCard()) + '</div><div class="mb-gl"></div></div></div><div class="mb-tn">' + nm + '</div>' + "" + '</div>'; }).join(""); /* Dami 12-10: a card without its own animation yet says so */
    $("#mb-dots").innerHTML = "<i></i>" + TABS.map(function () { return "<i></i>"; }).join("");
    var layFrom = 0, jumpTo = 0; /* Dami 12-20: a tab change from the page wheel or the tiles glides ease-in-out (slow start, faster, slows down the same way); the longer the way, the longer the glide */
    function lay(dx, anim) { var W = paneW(), n = Math.abs(page - layFrom), dur = Math.min(1.3, 0.75 + 0.1 * Math.max(0, n - 1)), tr = anim === "jump" ? "transform " + dur.toFixed(2) + "s cubic-bezier(.65,0,.35,1)" : anim ? "transform .45s cubic-bezier(.22,1,.36,1)" : "none";
      if (anim === "jump") jumpTo = performance.now() + dur * 1000 + 80; layFrom = page;
      mainEl.style.transition = tr; mainEl.style.transform = !isWide() && (page !== L || dx) ? "translateX(" + ((L - page) * W + dx) + "px)" : "";
      $$(".mb-tp").forEach(function (el, i) { el.style.transition = tr; el.style.transform = "translateX(" + ((posOf(i) - page) * W + dx) + "px)"; });
      $$("#mb-dots i").forEach(function (d, i) { d.classList.toggle("on", i === page); }); H.classList.toggle("mb-onpage", page !== L); }
    /* the cards: always the same look, at once, no live data; not every tab needs one. Charts: a small chart in its look */
    function chartsCard() { var K = [[18, 150, 132, 120, 158, 1], [44, 134, 118, 108, 140, 1], [70, 120, 138, 112, 146, 0], [96, 136, 100, 92, 142, 1], [122, 102, 112, 96, 120, 0], [148, 110, 80, 72, 116, 1], [174, 82, 60, 52, 88, 1], [200, 62, 74, 56, 82, 0], [226, 72, 48, 40, 78, 1], [252, 50, 36, 28, 58, 1], [278, 38, 46, 30, 52, 0], [304, 44, 26, 20, 50, 1]];
      return '<div class="pinned-card chart-container mb-chcard"><div class="mb-chttl">CoinAtlas Charts</div><svg viewBox="0 0 320 170" preserveAspectRatio="none">' +
        K.map(function (k) { var c = k[5] ? "var(--up)" : "var(--down)", top = Math.min(k[1], k[2]), h = Math.max(3, Math.abs(k[1] - k[2])); return '<line x1="' + k[0] + '" x2="' + k[0] + '" y1="' + k[3] + '" y2="' + k[4] + '" stroke="' + c + '" stroke-width="1.5"/><rect x="' + (k[0] - 7) + '" y="' + top + '" width="14" height="' + h + '" fill="' + c + '" rx="1"/>'; }).join("") + '</svg></div>'; }
    /* Dominance: Bitcoin, Ethereum, the Stablecoins ($) and the Altcoins float above the floor, each with its shadow; they breathe a little bigger and smaller and follow the phone's tilt.
       Now and then (Dami 12-11) a random one of them blows up like a balloon, drifts to the middle and pushes the others out of the picture; it shrinks back to its place
       and the others come back where they were, each growing out of one pixel like the new coin of Data Export */
    var DOMC = [[1, 112, 112, 148], [2, 250, 86, 100], [4, 244, 206, 112], [3, 98, 246, 84]], domS = null, DOMZ = 350, DOMCX = 170, DOMCY = 160;
    var DOMT = { up: 1700, hold: 2400, down: 3600, re: 3250, reGap: 230, reDur: 1300 }; DOMT.end = DOMT.re + 2 * DOMT.reGap + DOMT.reDur; /* inflating, big, shrinking back; the others grow again */
    function domScene(el) { if (domS) return domS; var st = $(".mb-dom", el); if (!st || typeof domCoinOf !== "function") return null; var D = Math.min(2, window.devicePixelRatio || 1);
      domS = DOMC.map(function (d) { var sh = document.createElement("i"); sh.className = "mb-dsh"; st.appendChild(sh); var cv = document.createElement("canvas"); cv.className = "mb-dcv"; st.appendChild(cv);
        var o = { x: d[1], y: d[2], s: d[3], cv: cv, sh: sh, T: null, ph: Math.random() * 6.3, f: 0.5 + Math.random() * 0.4, off: 0, px: 0, py: 0, vx: 0, vy: 0, hit: 0, out: 0, grow: 0 }, c = domCoinOf(d[0]);
        if (c.tex) o.T = c.tex(); else txCoinLoad(c).then(function (t) { o.T = t; }); return o; });
      domS.st = st; domS.D = D; domS.g = null; domS.next = performance.now() + 2500; return domS; }
    function domGo(now, k, loop) { var S = domS; if (!S || S.g) return; k = k == null ? Math.floor(Math.random() * S.length) : k; /* any of the four, a different one each time by chance */
      S.g = { k: k, t0: now, loop: loop || 0, peak: 0, re: {} }; S.forEach(function (o) { o.px = o.py = o.vx = o.vy = 0; o.hit = 0; o.out = 0; o.grow = 0; });
      S.st.appendChild(S[k].cv); } /* the balloon in front of the others */
    function domReset(now) { var S = domS; if (!S) return; S.g = null; S.forEach(function (o) { o.px = o.py = o.vx = o.vy = 0; o.hit = 0; o.out = 0; o.grow = 0; }); S.next = now + 2500; }
    function domAnim(now, el) { var S = domScene(el); if (!S) return; var dt = Math.min(0.05, Math.max(0, (now - (S.last || now)) / 1000)), G = S.g, D = S.D; S.last = now;
      var v = tpVis(S, el, now); if (!v || v === 3) { domReset(now); G = null; } /* Dami 12-18: next door (e.g. while you flip TOTAL 200) it stays at rest; once you arrive it starts fresh, the first balloon 2.5 s later; mid-swipe away it keeps playing */
      if (!G && now > S.next) { domGo(now); G = S.g; }
      var big = null, BX = 0, BY = 0, BR = 0;
      if (G) { var t = now - G.t0, b = S[G.k], A = 1, z = b.s, cx = b.x, cy = b.y;
        if (t < DOMT.up) { var p = t / DOMT.up, e = p * p * (3 - 2 * p), e2 = Math.pow(p, 2.2); z = b.s + (DOMZ - b.s) * e2; cx = b.x + (DOMCX - b.x) * e; cy = b.y + (DOMCY - b.y) * e; A = 1 - e; } /* slow at first, then faster and faster, like a balloon */
        else if (t < DOMT.hold) { var q = (t - DOMT.up) / (DOMT.hold - DOMT.up); z = DOMZ * (1 + Math.sin(q * Math.PI * 5) * 0.035 * (1 - q)); cx = DOMCX; cy = DOMCY; A = 0; /* full: it wobbles a little */
          if (!G.peak) { G.peak = 1; b.off += G.loop; } } /* still now, so its own sway can be set to where the loop began */
        else if (t < DOMT.down) { var r = (t - DOMT.hold) / (DOMT.down - DOMT.hold), e3 = 1 + 2.2 * Math.pow(r - 1, 3) + 1.2 * Math.pow(r - 1, 2); z = DOMZ + (b.s - DOMZ) * e3; var e4 = 1 - Math.pow(1 - r, 3); cx = DOMCX + (b.x - DOMCX) * e4; cy = DOMCY + (b.y - DOMCY) * e4; A = e4; } /* the air goes out: back to its size, a little under it and back */
        else if (t > DOMT.end) { S.g = G = null; S.forEach(function (o) { o.grow = 0; o.out = 0; o.px = o.py = 0; }); S.next = now + 4500 + Math.random() * 4500; }
        if (G) { b.A = A; b.z = z; b.cx = cx; b.cy = cy; big = b; BX = cx; BY = cy; BR = z * 0.39; } }
      var s = now / 1000;
      S.forEach(function (o, k) { var u = s - o.off, amp = o === big ? o.A : 1, lift = Math.sin(u * o.f + o.ph) * amp, sc = 1 + Math.sin(u * o.f * 0.8 + o.ph * 1.7) * 0.06 * amp, fx = (Math.sin(u * o.f * 0.45 + o.ph) * 4 + tilt.y * (6 + k * 3)) * amp, fy = (-lift * 8 + tilt.x * (5 + k * 2)) * amp, z = o.s * sc, x, y;
        if (o === big) { z = o.z * (o.A ? sc : 1); x = o.cx + fx; y = o.cy + fy; }
        else { if (G) { var tt = now - G.t0, j = (k - (k > G.k ? 1 : 0)), g0 = DOMT.re + j * DOMT.reGap;
            if (tt >= g0) { if (!G.re[k]) { G.re[k] = 1; o.px = o.py = o.vx = o.vy = 0; o.hit = 0; o.out = 0; o.off += G.loop; } var k3 = Math.min(1, (tt - g0) / DOMT.reDur); o.grow = Math.max(1 / 150, 1 + 2.2 * Math.pow(k3 - 1, 3) + 1.2 * Math.pow(k3 - 1, 2)); if (k3 >= 1) o.grow = 0; } /* back: from one pixel to its size, as in Data Export */
            else if (!o.out) { var hx = o.x + o.px + fx, hy = o.y + o.py + fy, ddx = hx - BX, ddy = hy - BY, d = Math.hypot(ddx, ddy) || 1, need = BR + z * 0.39 * 0.92; /* pushed: never inside the balloon, and once touched it slides away faster and faster */
              if (d < need) { var nx = ddx / d, ny = ddy / d, ov = need - d; o.px += nx * ov; o.py += ny * ov; var sp = Math.max(Math.hypot(o.vx, o.vy), dt > 0 ? ov / dt : 0); o.vx = nx * sp; o.vy = ny * sp; o.hit = 1; }
              if (o.hit) { var vv = Math.hypot(o.vx, o.vy) || 1; o.vx += o.vx / vv * 900 * dt; o.vy += o.vy / vv * 900 * dt; o.px += o.vx * dt; o.py += o.vy * dt; }
              if (Math.abs(o.x + o.px - DOMCX) > 420 || Math.abs(o.y + o.py - DOMCY) > 460) o.out = 1; } }
          if (o.grow) z *= o.grow; x = o.x + o.px + fx; y = o.y + o.py + fy; }
        o.cv.style.visibility = o.sh.style.visibility = o.out ? "hidden" : "";
        if (o.out) return;
        var BW = 56 * Math.max(2, Math.round(z * D / 56)); if (o.cv.width !== BW) o.cv.width = o.cv.height = BW; /* whole pixels per cell, then scaled to its size: it grows smoothly, never in cell steps */
        o.cv.style.width = o.cv.style.height = z.toFixed(2) + "px"; o.cv.style.transform = "translate(" + (x - z / 2).toFixed(1) + "px," + (y - z / 2).toFixed(1) + "px)";
        var fl = o === big ? o.cy + o.z * 0.39 + o.s * 0.11 + 16 : o.y + o.py + o.s / 2 + 16, sw = z * (0.74 - lift * 0.08); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = ((0.62 - lift * 0.18) * Math.min(1, z / o.s)).toFixed(2); o.sh.style.transform = "translate(" + (x - fx * 0.4 - sw / 2).toFixed(1) + "px," + fl.toFixed(1) + "px)"; /* higher up: a smaller, fainter shadow */
        var g = o.cv.getContext("2d"), ay = TX_POSE[0] + (Math.sin(u * 0.9 + o.ph) * 0.1 + tilt.y * 0.5) * amp, ax = TX_POSE[1] + (Math.sin(u * 1.1 + o.ph) * 0.06 - tilt.x * 0.4) * amp; g.clearRect(0, 0, BW, BW);
        txDrawCoin(g, BW, 56, o.T, ay, ax, false, true); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(20,20,22,0.6)"; g.fillRect(0, 0, BW, BW); g.globalCompositeOperation = "source-over"; txDrawCoin(g, BW, 56, o.T, ay, ax); }); } /* solid underneath: the gaps between the pixels are dark coin, so one never shows through another */

    /* Fear and Greed: Saturn, a real lit sphere that turns, and the Fear and Greed wheel as half of its ring, slowly going round it; the arrow rides the ring at the mood of the moment,
       wandering between fear and greed. The planet and its ring follow the phone's tilt. Held: the missing half of the ring appears, the ring opens up and the arrow runs twice all the way round */
    var FGPL = [[214, 58, 46], [236, 122, 110], [232, 176, 20], [104, 204, 140], [52, 178, 100]]; /* the planet's colours for each part of the wheel: the red is the old red planet */
    var FGC = ["#f0716a", "#f7a8a3", "#eab308", "#83daa4", "#4cc27a"], FGRGB = FGC.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }), fgS = null;
    function fgScene(el) { if (fgS) return fgS; var st = $(".mb-fgs", el); if (!st) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st), PR = 71;
      cv.width = Math.round(340 * D); cv.height = Math.round(300 * D); var pl = document.createElement("canvas"); pl.width = pl.height = Math.round(PR * 2 * D);
      fgS = { st: st, cv: cv, D: D, pl: pl, pg: pl.getContext("2d"), img: null, PR: PR, sh: $(".mb-dsh", st), v: 50, vel: 0, tgt: 30, next: 0, a: 0, hold: null, ph: Math.random() * 6 };
      fgS.img = fgS.pg.createImageData(pl.width, pl.height); return fgS; }
    function fgBand(lat, lon) { /* the Bitcoin planet: Bitcoin orange in soft bands, with a darker storm or two that show the turning */
      var b = 0.52 + 0.18 * Math.sin(lat * 7) + 0.1 * Math.sin(lat * 17 + 1.3) + 0.06 * Math.sin(lat * 31 + 0.4), st = Math.exp(-Math.pow((lat + 0.35) / 0.06, 2) - Math.pow(Math.sin((lon - 1.2) / 2) / 0.12, 2)) * 0.35;
      b = Math.max(0, Math.min(1, b - st)); return [205 + 50 * b, 112 + 50 * b, 10 + 22 * b, b]; } /* Bitcoin orange (#F7931A) in soft bands */
    var FGB = null; function fgB() { if (FGB) return FGB; var c = document.createElement("canvas"), n = 96; c.width = c.height = n; var g = c.getContext("2d"); g.fillStyle = "#fff"; g.strokeStyle = "#fff";
      g.font = "900 80px Inter, Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "alphabetic"; var mt = g.measureText("B"), asc = mt.actualBoundingBoxAscent || 58, sc = 62 / asc; g.save(); g.translate(n / 2 + 2, 79); g.scale(sc, sc); g.fillText("B", 0, 0); g.restore(); /* a B exactly 62 high, from 17 to 79 */ g.lineWidth = 7; g.lineCap = "butt"; [n / 2 - 9, n / 2 + 7].forEach(function (x) { g.beginPath(); g.moveTo(x, 5); g.lineTo(x, 19); g.moveTo(x, 77); g.lineTo(x, 91); g.stroke(); }); /* the Bitcoin B: a B with its two strokes above and below */
      var d = g.getImageData(0, 0, n, n).data, a = new Float32Array(n * n); for (var k = 0; k < n * n; k++) a[k] = d[k * 4 + 3] / 255; return (FGB = { n: n, a: a }); }
    function fgPlanet(o, spin, inc, roll) { var W = o.pl.width, R = W / 2, d = o.img.data, ci = Math.cos(inc), si = Math.sin(inc), cr = Math.cos(roll), sr = Math.sin(roll), L = [-0.55, -0.55, 0.63], BG = fgB(), BS = 0.6;
      if (!FGB.p) { var T = function (v) { var a0 = 0.36, r0 = -0.32, c1 = Math.cos(r0), s1 = Math.sin(r0), c2 = Math.cos(a0), s2 = Math.sin(a0), x = v[0] * c1 + v[1] * s1, y = -v[0] * s1 + v[1] * c1; return [x, y * c2 - v[2] * s2, y * s2 + v[2] * c2]; },
          C0 = [0.3, -0.3, 0.906], E1 = [0.949, 0, -0.314], E2 = [C0[1] * E1[2] - C0[2] * E1[1], C0[2] * E1[0] - C0[0] * E1[2], C0[0] * E1[1] - C0[1] * E1[0]]; FGB.p = [T(C0), T(E1), T(E2)]; } /* the B is painted on the planet itself (as seen at rest, up and to the right), so it leans when the planet leans; it does not turn with the spin */
      var BC = FGB.p[0], B1 = FGB.p[1], B2 = FGB.p[2];
      for (var y = 0; y < W; y++) for (var x = 0; x < W; x++) { var i = (y * W + x) * 4, nx = (x + 0.5 - R) / R, ny = (y + 0.5 - R) / R, rr = nx * nx + ny * ny;
        if (rr > 1) { d[i + 3] = 0; continue; } var nz = Math.sqrt(1 - rr), edge = Math.min(1, (1 - Math.sqrt(rr)) * R * 0.9); /* a soft rim */
        var ux = nx * cr + ny * sr, uy = -nx * sr + ny * cr, vy = uy * ci - nz * si, vz = uy * si + nz * ci; /* back into the planet's own frame: its axis leans with the ring */
        var lat = Math.asin(Math.max(-1, Math.min(1, -vy))), lon = Math.atan2(ux, vz) + spin, c = fgBand(lat, lon); if (o.mix > 0) { var tc = FGPL[o.mixK], mf = 0.42 + 0.72 * c[3], mm = o.mix; c = [c[0] * (1 - mm) + Math.min(255, tc[0] * mf) * mm, c[1] * (1 - mm) + Math.min(255, tc[1] * mf) * mm, c[2] * (1 - mm) + Math.min(255, tc[2] * mf) * mm]; } /* after the gimmick: the planet in the colour the arrow landed on, same bands */
        var lam = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), sh = 0.16 + 0.95 * lam, limb = 0.55 + 0.45 * Math.pow(nz, 0.5);
        var ga = 0, gu = (ux * B1[0] + vy * B1[1] + vz * B1[2]) / BS, gv = (ux * B2[0] + vy * B2[1] + vz * B2[2]) / BS; /* the B sits on the sphere, up and to the right, bent with it */
        if (ux * BC[0] + vy * BC[1] + vz * BC[2] > 0.2 && Math.abs(gu) < 1 && Math.abs(gv) < 1) { var gx = Math.min(BG.n - 1, (gu * 0.5 + 0.5) * BG.n | 0), gy = Math.min(BG.n - 1, (gv * 0.5 + 0.5) * BG.n | 0), ga = BG.a[gy * BG.n + gx]; }
        var k2 = sh * limb, kB = Math.max(0.8, k2); d[i] = (c[0] * k2) * (1 - ga) + 255 * kB * ga; d[i + 1] = (c[1] * k2) * (1 - ga) + 236 * kB * ga; d[i + 2] = (c[2] * k2) * (1 - ga) + 214 * kB * ga; d[i + 3] = 255 * edge; } /* the B is light cream, barely shaded, so it reads */
      o.pg.putImageData(o.img, 0, 0); }
    function fgFlip() { var o = fgS; if (!o || o.hold) return; var k = Math.floor(Math.random() * 5); o.hold = { t0: performance.now(), dur: 3400, a0: o.a, to: (k + 0.25 + Math.random() * 0.5) * 20 }; o.tint = { k: k, t: o.hold.t0 + 0.86 * 3400 }; /* it stops on a colour picked by chance */ if (navigator.vibrate) navigator.vibrate([10, 40, 10]); }
    function fgAnim(now, el) { var o = fgScene(el); if (!o) return; var s = now / 1000, dt = Math.min(0.05, (now - (o.last || now)) / 1000); o.last = now;
      if (now > o.next) { o.tgt = 4 + Math.random() * 92; o.next = now + 1400 + Math.random() * 2200; } /* a new mood now and then */
      o.vel += ((o.tgt - o.v) * 7 - o.vel * 4.2) * dt; o.v += o.vel * dt; o.v = Math.max(0, Math.min(100, o.v)); /* a soft spring: it swings a little past and settles */
      var phi = s * 0.32 + o.ph, base = o.v / 100 * Math.PI, a = base, ghost = 0, open = 0, h = o.hold; /* phi: where the half ring stands on its way round */
      if (h) { var p = Math.min(1, (now - h.t0) / h.dur), sp = Math.min(1, p / 0.86), e = sp < .5 ? 4 * sp * sp * sp : 1 - Math.pow(-2 * sp + 2, 3) / 2;
        var end = h.to / 100 * Math.PI; a = h.a0 + (end + Math.PI * 4 - h.a0) * e; ghost = p < 0.12 ? p / 0.12 : p > 0.88 ? (1 - p) / 0.12 : 1; var q = Math.max(0, Math.min(1, (p - 0.1) / 0.8)); open = Math.sin(Math.min(0.5, q) * Math.PI); if (p >= 1) { o.hold = null; o.unt = now; o.v = o.tgt = h.to; o.vel = 0; o.next = now + 3400; a = end; } } /* it stays on that colour for a moment, then wanders on */
      if (!o.hold && o.unt) { var uq = (now - o.unt) / 900; if (uq >= 1) o.unt = 0; else open = 1 - uq * uq * (3 - 2 * uq); } /* the ring stays tipped until the arrow has landed and the planet has its colour, then it settles */
      o.a = a; o.mix = 0; if (o.tint) { var tt = now - o.tint.t; o.mixK = o.tint.k; if (tt > 4200) o.tint = null; else if (tt > 0) { var mx = tt < 400 ? tt / 400 : tt < 3400 ? 1 : 1 - (tt - 3400) / 800; o.mix = mx * mx * (3 - 2 * mx); } } /* the planet takes the arrow's colour for about 3 s, then turns orange again */
      var inc = 0.36 + open * 0.55 + Math.sin(s * 0.6 + o.ph) * 0.04, roll = -0.32 + Math.sin(s * 0.45 + o.ph) * 0.03; /* no tilt with the phone: the planet stays calm */ /* how far the ring is tipped towards us, and its lean */
      var lift = Math.sin(s * 0.9 + o.ph), cx = 170, cy = 150 - lift * 8, Rg = 128, ci = Math.cos(inc), si = Math.sin(inc), cr = Math.cos(roll), sr = Math.sin(roll);
      var P = function (th, r) { var x = r * Math.cos(th), z = r * Math.sin(th), y = z * si, zz = z * ci; /* a flat ring in the planet's equator, seen in perspective */ return [cx + x * cr - y * sr, cy + x * sr + y * cr, zz]; }; /* a point of the ring: on screen, and how near */
      fgPlanet(o, s * 0.5, inc, roll); o.pose = { phi: phi, inc: inc, roll: roll, cx: cx, cy: cy, a: a, ghost: ghost };
      var g = o.cv.getContext("2d"), D = o.D; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, 340, 300); g.lineCap = "butt"; g.lineJoin = "round";
      var quads = [], W2 = 18, seg = function (t0, t1, k, op) { var n = 24; for (var j = 0; j < n; j++) { var u0 = t0 + (t1 - t0) * j / n, u1 = t0 + (t1 - t0) * (j + 1) / n + (op < 1 ? 0 : 0.006);
          quads.push({ p: [P(u0, Rg + W2), P(u1, Rg + W2), P(u1, Rg - W2), P(u0, Rg - W2)], z: Math.sin((u0 + u1) / 2) * ci, k: k, op: op }); } }; /* the ring as a real flat band: wide at the sides, narrow where it runs towards us or away */
      for (var i = 0; i < 5; i++) seg(phi + i / 5 * Math.PI, phi + (i + 1) / 5 * Math.PI, i, 1); /* the Fear and Greed half: red to green */
      if (ghost > 0) for (i = 0; i < 5; i++) seg(phi + Math.PI + i / 5 * Math.PI, phi + Math.PI + (i + 1) / 5 * Math.PI, 4 - i, 0.35 * ghost); /* the half that is never there */
      var draw = function (q) { var c = FGRGB[q.k], gh = q.op < 1, dk = (0.66 + 0.34 * (q.z / Math.max(0.01, ci) + 1) / 2) * (gh ? 0.5 : 1); g.fillStyle = "rgba(" + Math.round(c[0] * dk) + "," + Math.round(c[1] * dk) + "," + Math.round(c[2] * dk) + "," + (gh ? Math.min(1, q.op * 4) : 1).toFixed(3) + ")"; /* the missing half: solid but dimmer, so the cells show it */
        g.beginPath(); g.moveTo(q.p[0][0], q.p[0][1]); for (var m = 1; m < 4; m++) g.lineTo(q.p[m][0], q.p[m][1]); g.closePath(); g.fill(); }; /* the far side a little darker, smoothly */
      var th = phi + a, E = P(th, Rg + W2), T0 = P(th - 0.01, Rg + W2), T1 = P(th + 0.01, Rg + W2), tx = T1[0] - T0[0], ty = T1[1] - T0[1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl; if (nx * (E[0] - cx) + ny * (E[1] - cy) < 0) { nx = -nx; ny = -ny; } /* on screen: the ring's outer edge there, and the line square to it, pointing away from the planet */
      var tp = [E[0] + nx * 13, E[1] + ny * 13, E[2]], na = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), sk = na < Math.PI ? Math.min(4, Math.floor(na / Math.PI * 5)) : 4 - Math.min(4, Math.floor((na - Math.PI) / Math.PI * 5));
      var arrow = function () { var ang = Math.atan2(-ny, -nx), sc = 0.85 + 0.25 * (tp[2] / Rg + 1) / 2; g.save(); g.translate(tp[0], tp[1]); g.rotate(ang); g.scale(sc, sc); g.fillStyle = FGC[sk]; g.beginPath(); g.moveTo(10, 0); g.lineTo(-8, -9); g.lineTo(-8, 9); g.closePath(); g.fill(); g.restore(); }; /* the arrow outside the ring, pointing at it, in the colour it points to */
      quads.filter(function (q) { return q.z < 0; }).sort(function (x, y) { return x.z - y.z; }).forEach(draw); if (tp[2] < 0) arrow(); /* behind the planet first */
      g.save(); g.shadowColor = "rgba(240,200,120,.18)"; g.shadowBlur = 24; g.drawImage(o.pl, cx - o.PR, cy - o.PR, o.PR * 2, o.PR * 2); g.restore();
      quads.filter(function (q) { return q.z >= 0; }).sort(function (x, y) { return x.z - y.z; }).forEach(draw); if (tp[2] >= 0) arrow();
      /* Dot Matrix: the whole picture as square cells, like the coins */
      if (!o.dm) { o.dm = document.createElement("canvas"); o.dm.width = 85; o.dm.height = 75; } var dg = o.dm.getContext("2d"); dg.clearRect(0, 0, 85, 75); dg.drawImage(o.cv, 0, 0, 85, 75); var dd = dg.getImageData(0, 0, 85, 75).data;
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, 340, 300); for (var yy = 0; yy < 75; yy++) for (var xx = 0; xx < 85; xx++) { var q4 = (yy * 85 + xx) * 4, al = dd[q4 + 3]; if (al < 110) continue; var m4 = Math.min(1, al / 200);
        g.fillStyle = "rgb(" + Math.min(255, dd[q4] * m4 | 0) + "," + Math.min(255, dd[q4 + 1] * m4 | 0) + "," + Math.min(255, dd[q4 + 2] * m4 | 0) + ")"; g.fillRect(xx * 4, yy * 4, 4 - 1 / D, 4 - 1 / D); /* the coins' cells: a gap of one screen pixel */ }
      /* sparks: the ring leaves a few cells behind where it was, they dim and go out */
      var SP = o.sp || (o.sp = []); for (var sn = Math.random() < (dt * 60) % 1 ? Math.ceil(dt * 60) : Math.floor(dt * 60); sn > 0; sn--) { var ends = [[phi, 0]]; if (ghost > 0.4) ends.push([phi + Math.PI, 4]); ends.forEach(function (en) { var u = en[0] - Math.random() * 0.12 + 0.02, rr = Rg + (Math.random() * 2 - 1) * W2; SP.push({ x: rr * Math.cos(u), z: rr * Math.sin(u), su: Math.sin(u), gh: en[1] === 4, k: en[1], t0: now, life: 600 + Math.random() * 900, dr: 1 + Math.random() * 0.12 }); });
        if (ghost < 0.4) { var lf = 900 + Math.random() * 1000, /* further ahead and slower: they start about twice as far out and take about twice as long to light up */ uL = phi + Math.PI + 0.32 * lf / 1000 + (Math.random() - 0.5) * 0.04, rL = Rg + (Math.random() * 2 - 1) * W2; SP.push({ x: rL * Math.cos(uL), z: rL * Math.sin(uL), su: Math.sin(uL), gh: false, k: 4, t0: now, life: lf, dr: 1 + Math.random() * 0.14, rev: 1 }); } } /* and the same reversed at the green front: cells light up ahead of it and gather into the ring just as it arrives, so it seems made at the front and undone at the back */
      for (var n2 = SP.length - 1; n2 >= 0; n2--) { var sp2 = SP[n2], age = (now - sp2.t0) / sp2.life; if (age >= 1) { SP.splice(n2, 1); continue; }
        var dr2 = sp2.rev ? sp2.dr + (1 - sp2.dr) * age : 1 + (sp2.dr - 1) * age, sx2 = sp2.x * dr2, sz2 = sp2.z * dr2, px2 = cx + sx2 * cr - sz2 * si * sr, py2 = cy + sx2 * sr + sz2 * si * cr, pz2 = sz2 * ci; /* they drift a little outwards */ if (pz2 < 0 && Math.hypot(px2 - cx, py2 - cy) < o.PR) continue; /* behind the planet: hidden */
        var cc = FGRGB[sp2.k], sk2 = (0.66 + 0.34 * (sp2.su + 1) / 2) * (sp2.gh ? 0.5 : 1) * 0.85 * (sp2.rev ? 0.4 + 0.6 * age : 1 - age * 0.6); /* never brighter than the ring where it came from: its shade there, a little darker, then darker still */
        g.fillStyle = "rgba(" + Math.round(cc[0] * sk2) + "," + Math.round(cc[1] * sk2) + "," + Math.round(cc[2] * sk2) + "," + (sp2.rev ? age * age : 1 - age * age).toFixed(3) + ")"; g.fillRect(Math.floor(px2 / 4) * 4 + 0.4, Math.floor(py2 / 4) * 4 + 0.4, 3.2, 3.2); }
      var sw = 200 * (1 - lift * 0.06); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.55 - lift * 0.15).toFixed(2); o.sh.style.transform = "translate(" + (170 - sw / 2).toFixed(1) + "px,292px)"; }

    /* Fear and Greed tab: the flat gauge on top becomes the wheel of the preview, a half ring leaning back a little, in Dot Matrix cells, the arrow on today's value.
       Each time the tab opens the wheel turns in from the side and settles, and the arrow sweeps up to the value */
    var fgW = { v: 50, k: 2, t0: 0, seen: 0, run: false };
    var FGPH = ["Extreme Fear", "Fear", "Neutral", "Greed", "Extreme Greed"];
    var rFGG0 = renderFGGauge; renderFGGauge = function (value, phase) { rFGG0(value, phase); try { fgwMount(+value, phase); } catch (e) {} };
    function fgwMount(v, ph) { return; var gc = document.querySelector("#fg-chart-container #fg-gauge-container"); if (!gc || !isFinite(v) || gc.querySelector(".mb-fgw")) return;
      var D = Math.min(2, window.devicePixelRatio || 1), cv = document.createElement("canvas"); cv.className = "mb-fgw"; cv.width = Math.round(300 * D); cv.height = Math.round(128 * D); gc.insertBefore(cv, gc.firstChild);
      fgW.cv = cv; fgW.D = D; fgW.v = Math.max(0, Math.min(100, v)); var k = FGPH.indexOf(ph); fgW.k = k > -1 ? k : Math.min(4, Math.floor(fgW.v / 20));
      if (!fgW.run) { fgW.run = true; requestAnimationFrame(fgwLoop); } }
    function fgwLoop(now) { var cv = fgW.cv; if (!cv || !cv.isConnected) { fgW.run = false; return; } requestAnimationFrame(fgwLoop);
      if (!cv.offsetParent || !H.classList.contains("mb-tab")) return; if (now - fgW.seen > 600) fgW.t0 = now; fgW.seen = now; fgwDraw(now); } /* hidden for a moment: next time it turns in again */
    function fgwDraw(now) { var cv = fgW.cv, D = fgW.D, g = cv.getContext("2d"), s = now / 1000, W = 300, Hh = 128, cx = 150, cy = 84, Rg = 104, W2 = 14;
      var p = Math.min(1, (now - fgW.t0) / 1700), e = 1 - Math.pow(1 - p, 3), q = Math.min(1, Math.max(0, (now - fgW.t0 - 350) / 1500)), eb = q < 1 ? 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2) : 1; /* turning in, then the arrow sweeps up with a little overshoot */
      var inc = 0.42 + Math.sin(s * 0.8) * 0.02 + (1 - e) * 1.0, roll = -0.2 + Math.sin(s * 0.55) * 0.03 - (1 - e) * 1.6, lift = Math.sin(s * 0.9) * 3 * e, ci = Math.cos(inc), si = Math.sin(inc), cr = Math.cos(roll), sr = Math.sin(roll);
      var P = function (th, r) { var x = r * Math.cos(th), z = r * Math.sin(th), y = z * si; return [cx + x * cr - y * sr, cy - lift + x * sr + y * cr, z * ci]; }; /* lying like the ring of the planet: seen from a little above, leaning */
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, Hh); var quads = [];
      for (var i = 0; i < 5; i++) for (var j = 0; j < 14; j++) { var u0 = Math.PI + (i + j / 14) / 5 * Math.PI, u1 = Math.PI + (i + (j + 1) / 14) / 5 * Math.PI + 0.004, a = P(u0, Rg + W2), b = P(u1, Rg + W2), c = P(u1, Rg - W2), d = P(u0, Rg - W2);
        quads.push({ p: [a, b, c, d], z: (a[2] + b[2] + c[2] + d[2]) / 4, k: i }); }
      quads.sort(function (x, y) { return x.z - y.z; }).forEach(function (qd) { var c = FGRGB[qd.k], dk = 0.7 + 0.3 * Math.max(-1, Math.min(1, qd.z / Rg + 0.4));
        g.fillStyle = "rgb(" + Math.round(c[0] * dk) + "," + Math.round(c[1] * dk) + "," + Math.round(c[2] * dk) + ")"; g.beginPath(); g.moveTo(qd.p[0][0], qd.p[0][1]); for (var m = 1; m < 4; m++) g.lineTo(qd.p[m][0], qd.p[m][1]); g.closePath(); g.fill(); });
      var val = fgW.v * Math.max(0, eb), th = Math.PI + val / 100 * Math.PI, sk = Math.max(0, Math.min(4, Math.floor(val / 20))), I = P(th, Rg + W2), T0 = P(th - 0.01, Rg + W2), T1 = P(th + 0.01, Rg + W2), tl = Math.hypot(T1[0] - T0[0], T1[1] - T0[1]) || 1, nx = -(T1[1] - T0[1]) / tl, ny = (T1[0] - T0[0]) / tl; if (nx * (I[0] - cx) + ny * (I[1] - cy) < 0) { nx = -nx; ny = -ny; } var E = [I[0] + nx * 15, I[1] + ny * 15], ang = Math.atan2(-ny, -nx);
      if (q >= 1) sk = fgW.k; g.save(); g.translate(E[0], E[1]); g.rotate(ang); g.fillStyle = FGC[sk]; g.beginPath(); g.moveTo(12, 0); g.lineTo(-10, -11); g.lineTo(-10, 11); g.closePath(); g.fill(); g.restore(); /* the arrow, always square on the ring */
      if (!fgW.dm) { fgW.dm = document.createElement("canvas"); fgW.dm.width = 75; fgW.dm.height = 32; } var dg = fgW.dm.getContext("2d"); dg.clearRect(0, 0, 75, 32); dg.drawImage(cv, 0, 0, 75, 32); var dd = dg.getImageData(0, 0, 75, 32).data;
      g.clearRect(0, 0, W, Hh); for (var yy = 0; yy < 32; yy++) for (var xx = 0; xx < 75; xx++) { var q4 = (yy * 75 + xx) * 4, al = dd[q4 + 3]; if (al < 100) continue; var m4 = Math.min(1, al / 190);
        g.fillStyle = "rgb(" + (dd[q4] * m4 | 0) + "," + (dd[q4 + 1] * m4 | 0) + "," + (dd[q4 + 2] * m4 | 0) + ")"; g.fillRect(xx * 4 + 0.4, yy * 4 + 0.4, 3.2, 3.2); } } /* Dot Matrix, like the preview */

    /* Fear and Greed, opened from its card: the wheel leaves the planet and flies to its place in the tab, turning into the tab's lean on the way (Dot Matrix all along);
       the planet shrinks away, and once the wheel has landed the chart, the numbers and the history pop up around it */
    function fgAxes(e1, e2, u0) { var c = Math.cos(u0), s = Math.sin(u0); return [[c * e1[0] + s * e2[0], c * e1[1] + s * e2[1], c * e1[2] + s * e2[2]], [-s * e1[0] + c * e2[0], -s * e1[1] + c * e2[1], -s * e1[2] + c * e2[2]]]; } /* the ring's two axes, red end at u = 0, green end at u = pi */
    function fgFly(t) { var o = fgS, P0 = o && o.pose, cr = o && o.cv.getBoundingClientRect(); if (!P0 || !cr.width || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { tabEnter(t); return; }
      var s0 = cr.width / 340, si = Math.sin(P0.inc), A = { c: [cr.left + P0.cx * s0, cr.top + P0.cy * s0], r: 112 * s0, w: 16 * s0, ax: fgAxes([Math.cos(P0.roll), Math.sin(P0.roll), 0], [-si * Math.sin(P0.roll), si * Math.cos(P0.roll), Math.cos(P0.inc)], P0.phi), a: Math.max(0, Math.min(Math.PI, ((P0.a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI))), f: 0 };
      var plC = document.createElement("canvas"); plC.width = o.pl.width; plC.height = o.pl.height; plC.getContext("2d").drawImage(o.pl, 0, 0); var PR = o.PR * s0; /* the planet as it was at the tap */
      H.classList.add("mb-fgfly"); tabEnter(t);
      var D = Math.min(2, window.devicePixelRatio || 1), VW = innerWidth, VH = innerHeight, ov = document.createElement("canvas"); ov.className = "mb-fgov"; ov.width = Math.round(VW * D); ov.height = Math.round(VH * D); document.body.appendChild(ov);
      var full = document.createElement("canvas"); full.width = ov.width; full.height = ov.height; var cw = Math.ceil(VW / 4), chh = Math.ceil(VH / 4), sm = document.createElement("canvas"); sm.width = cw; sm.height = chh;
      var t0 = performance.now(), DUR = 1150, g = full.getContext("2d"), og = ov.getContext("2d"), sg = sm.getContext("2d"), B = null, parts = null, done = false, OFF = [0, -30];
      var E3 = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
      function poseB(now) { var gw = document.querySelector("#fg-chart-container .mb-fgw"), gr = gw && gw.getBoundingClientRect(); if (!gr || !gr.width) return null;
        var s1 = gr.width / 300, s = now / 1000, inc = 0.42 + Math.sin(s * 0.8) * 0.02, roll = -0.2 + Math.sin(s * 0.55) * 0.03, lift = Math.sin(s * 0.9) * 3, si2 = Math.sin(inc);
        return { c: [gr.left + 150 * s1, gr.top + (84 - lift) * s1], r: 104 * s1, w: 14 * s1, ax: fgAxes([Math.cos(roll), Math.sin(roll), 0], [-si2 * Math.sin(roll), si2 * Math.cos(roll), Math.cos(inc)], Math.PI), a: fgW.v / 100 * Math.PI, f: 0 }; } /* where the tab's wheel is, in the pose it is drawn in */
      function onPose(P, u, rr) { var x = Math.cos(u) * P.ax[0][0] + Math.sin(u) * P.ax[1][0], y = Math.cos(u) * P.ax[0][1] + Math.sin(u) * P.ax[1][1], z = (Math.cos(u) * P.ax[0][2] + Math.sin(u) * P.ax[1][2]) * rr, f = P.f ? 520 / (520 - z / (P.r / 100)) : 1; return [P.c[0] + x * rr * f, P.c[1] + y * rr * f, z]; }
      function prog(u, p) { return E3(p); } /* the wheel simply glides to its place */ /* green leads, the red end follows: the wheel travels along its own path */
      function pt(u, k, p) { var e = prog(u, p), S = onPose(A, u, A.r + k * A.w), Q = B ? onPose(B, u, B.r + k * B.w) : S, m = 1 - e, Cx = (S[0] + Q[0]) / 2 + OFF[0], Cy = (S[1] + Q[1]) / 2 + OFF[1];
        return [m * m * S[0] + 2 * m * e * Cx + e * e * Q[0], m * m * S[1] + 2 * m * e * Cy + e * e * Q[1], S[2] + (Q[2] - S[2]) * e, e]; } /* each point of the ring on a curve from the planet to the tab */
      function zones() { var sv = document.querySelector("#fg-chart-container .fg-hit-area svg"); if (!sv) return null; var rs = Array.prototype.filter.call(sv.children, function (c) { return c.tagName.toLowerCase() === "rect"; }).slice(0, 5); if (rs.length < 5) return null;
        var P = []; rs.forEach(function (rc, i) { var b = rc.getBoundingClientRect(), k = 4 - i, m = /rgba?\(([^)]+)\)/.exec(rc.getAttribute("fill") || ""), al = m ? +(m[1].split(",")[3] || 1) : 0.1; /* top: Extreme Greed, bottom: Extreme Fear */
          for (var y = Math.ceil(b.top / 4) * 4; y + 4 <= b.bottom + 1; y += 4) for (var x = Math.ceil(b.left / 4) * 4; x + 4 <= b.right + 1; x += 4) { var uu = (k + Math.random()) / 5 * Math.PI; P.push({ k: k, al: al, tx: x, ty: y, u: uu, rk: Math.random() * 2 - 1, ts: Math.random() * 380, dur: 650 + Math.random() * 300, sx: null }); } });
        return P; } /* every cell of the chart's background, each waiting for a pixel of its own colour */
      function end() { if (done) return; done = true; fgW.t0 = performance.now() - 10000; fgW.seen = performance.now();
        var sv = document.querySelector("#fg-chart-container .fg-hit-area svg"); fgDraw(sv, 1300); H.classList.remove("mb-fgfly"); fgPop();
        ov.style.transition = "opacity .35s ease"; requestAnimationFrame(function () { ov.style.opacity = "0"; }); setTimeout(function () { ov.remove(); }, 400); } /* the pixels hand over to the chart's own background, then the line is drawn */
      function frame(now) { if (!H.classList.contains("mb-tab")) { ov.remove(); H.classList.remove("mb-fgfly"); return; } /* closed halfway */
        if (!B) { B = poseB(now); if (!B) { t0 = now; if (now - fgFly.w > 900) { end(); return; } } else { parts = zones() || []; } } else B = poseB(now) || B; /* the tab is not drawn yet: the wheel waits on the planet a moment */
        var el = now - t0, p = B ? Math.min(1, el / DUR) : 0;
        g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, VW, VH); var quads = [], N = 70;
        var rows = []; for (var j = 0; j <= N; j++) { var u = j / N * Math.PI; rows.push([pt(u, 1, p), pt(u, -1, p)]); }
        for (j = 0; j < N; j++) { var a1 = rows[j], b1 = rows[j + 1], q4 = [a1[0], b1[0], b1[1], a1[1]]; quads.push({ p: q4, z: (q4[0][2] + q4[1][2] + q4[2][2] + q4[3][2]) / 4, k: Math.min(4, Math.floor(j / N * 5)), r: A.r + (B ? (B.r - A.r) * a1[0][3] : 0) }); }
        var dq = function (qd) { var cc = FGRGB[qd.k], dk = 0.7 + 0.3 * Math.max(-1, Math.min(1, qd.z / qd.r + 0.4)); g.fillStyle = "rgb(" + Math.round(cc[0] * dk) + "," + Math.round(cc[1] * dk) + "," + Math.round(cc[2] * dk) + ")"; g.beginPath(); g.moveTo(qd.p[0][0], qd.p[0][1]); for (var m = 1; m < 4; m++) g.lineTo(qd.p[m][0], qd.p[m][1]); g.closePath(); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 0.8; g.stroke(); };
        quads.sort(function (x, y) { return x.z - y.z; }); quads.filter(function (qd) { return qd.z < 0; }).forEach(dq);
        var k = Math.max(0, 1 - E3(p) / 0.55); if (k > 0) { g.globalAlpha = Math.min(1, k * 1.4); g.drawImage(plC, A.c[0] - PR * k, A.c[1] - PR * k, PR * 2 * k, PR * 2 * k); g.globalAlpha = 1; } /* the planet shrinks away where it was */
        quads.filter(function (qd) { return qd.z >= 0; }).forEach(dq);
        var ea = E3(p), aa = A.a + ((B ? B.a : A.a) - A.a) * ea, E = pt(aa, 2.4, p), I = pt(aa, 1, p), sc = (A.r + ((B ? B.r : A.r) - A.r) * ea) / 100, sk = Math.max(0, Math.min(4, Math.floor(aa / Math.PI * 5))); if (p >= 1) sk = fgW.k;
        g.save(); g.translate(E[0], E[1]); g.rotate(Math.atan2(I[1] - E[1], I[0] - E[0])); g.scale(sc, sc); g.fillStyle = FGC[sk]; g.beginPath(); g.moveTo(12, 0); g.lineTo(-10, -11); g.lineTo(-10, 11); g.closePath(); g.fill(); g.restore();
        sg.clearRect(0, 0, cw, chh); sg.drawImage(full, 0, 0, cw, chh); var dd = sg.getImageData(0, 0, cw, chh).data; og.setTransform(D, 0, 0, D, 0, 0); og.clearRect(0, 0, VW, VH);
        for (var yy = 0; yy < chh; yy++) for (var xx = 0; xx < cw; xx++) { var n4 = (yy * cw + xx) * 4, al = dd[n4 + 3]; if (al < 100) continue; var m4 = Math.min(1, al / 190); og.fillStyle = "rgb(" + (dd[n4] * m4 | 0) + "," + (dd[n4 + 1] * m4 | 0) + "," + (dd[n4 + 2] * m4 | 0) + ")"; og.fillRect(xx * 4 + 0.4, yy * 4 + 0.4, 3.2, 3.2); }
        var left = 0; if (parts) for (var n = 0; n < parts.length; n++) { var q = parts[n], pe = el - q.ts; if (pe < 0) { left++; continue; } /* pixels break off the moving wheel and fly to their colour in the chart */
          if (q.sx === null) { var S = pt(q.u, q.rk, p); q.sx = S[0]; q.sy = S[1]; q.cx = (q.sx + q.tx) / 2 + (Math.random() - 0.5) * 120; q.cy = Math.min(q.sy, q.ty) - 40 - Math.random() * 80; }
          var f = Math.min(1, pe / q.dur), e = E3(f), mm = 1 - e, x = mm * mm * q.sx + 2 * mm * e * q.cx + e * e * q.tx, y = mm * mm * q.sy + 2 * mm * e * q.cy + e * e * q.ty, c = FGRGB[q.k], h = Math.max(0, Math.min(1, (pe - q.dur) / 380)), hh = h * h * (3 - 2 * h);
          if (h < 1) left++; var bright = 1 - hh; og.fillStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (bright + (q.al - 0) * hh).toFixed(3) + ")"; og.fillRect(x + 0.4, y + 0.4, 3.2, 3.2); } /* landed: they take on the chart's own soft colour */
        if (B && p >= 1 && !left) { end(); return; } requestAnimationFrame(frame); }
      fgFly.w = t0; requestAnimationFrame(frame); }
    var fgDrawn = typeof WeakSet === "function" ? new WeakSet() : null;
    function fgDraw(sv, ms) { var pl = sv && sv.querySelector("polyline"); if (!pl || !pl.getTotalLength) return; if (fgDrawn) fgDrawn.add(pl); var L = pl.getTotalLength(), dot = Array.prototype.filter.call(sv.querySelectorAll("circle"), function (c) { return !/crosshair|phase/.test(c.getAttribute("class") || ""); })[0];
      pl.style.transition = "none"; pl.style.strokeDasharray = L; pl.style.strokeDashoffset = L; if (dot) { dot.style.transition = "none"; dot.style.opacity = "0"; } void pl.getBoundingClientRect();
      requestAnimationFrame(function () { pl.style.transition = "stroke-dashoffset " + ms + "ms cubic-bezier(.45,.05,.3,1)"; pl.style.strokeDashoffset = "0"; });
      setTimeout(function () { pl.style.strokeDasharray = ""; pl.style.strokeDashoffset = ""; pl.style.transition = ""; if (dot) { dot.style.transition = "opacity .3s"; dot.style.opacity = "1"; } }, ms + 60); } /* the line is drawn from left to right, as if live; the dot comes at its end */
    var fgObs = document.getElementById("fg-chart-container"); if (fgObs && window.MutationObserver) new MutationObserver(function () { if (!H.classList.contains("mb-tab") || H.classList.contains("mb-fgfly")) { var p0 = fgObs.querySelector(".fg-hit-area polyline"); if (p0 && fgDrawn && H.classList.contains("mb-fgfly")) fgDrawn.add(p0); return; }
      var pl = fgObs.querySelector(".fg-hit-area polyline"); if (!pl || !fgDrawn || fgDrawn.has(pl)) return; fgDraw(pl.ownerSVGElement, 1000); }).observe(fgObs, { childList: true, subtree: true }); /* a new timeframe, a new chart: drawn again */
    function fgPop() { var box = document.getElementById("fg-chart-container"); if (!box) return; var list = [["#fg-gauge-container > div", 0], [".fg-header", 90], [".fg-ax", 170], ["#fg-stats-container", 250], ["#fg-yearly-container", 330], [".fg-credit", 400]], els = [];
      list.forEach(function (l) { Array.prototype.forEach.call(box.querySelectorAll(l[0]), function (el, n) { el.style.animationDelay = (l[1] + n * 60) + "ms"; el.classList.add("mb-pop"); els.push(el); }); });
      setTimeout(function () { els.forEach(function (el) { el.classList.remove("mb-pop"); el.style.animationDelay = ""; }); }, 1400); } /* one after the other, the things of the tab pop up around the wheel */

    /* Calendar: a big tear-off calendar, one sheet a day, in Dot Matrix cells like the coins. Each time you come to it, yesterday's sheet is torn off and today shows.
       Held: the sheets fly off one after the other, faster and faster, up to the next Fed decision (FOMC), circled in gold; then today's sheet drops back onto the pad */
    var CALM = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"], CALW = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"], calS = null, CSW = 190, CSH = 196;
    function calDay(off) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + off); return d; }
    function calSheet(off) { var o = calS, key = off + (off === o.evOff ? "E" : ""); if (o.sc[key]) return o.sc[key]; if (Object.keys(o.sc).length > 90) o.sc = {};
      var c = document.createElement("canvas"), K = 2; c.width = CSW * K; c.height = CSH * K; var g = c.getContext("2d"), d = calDay(off); g.scale(K, K);
      g.fillStyle = "#d6cfc3"; g.beginPath(); g.moveTo(0, 0); g.lineTo(CSW, 0); g.lineTo(CSW, CSH - 8); g.quadraticCurveTo(CSW, CSH, CSW - 8, CSH); g.lineTo(8, CSH); g.quadraticCurveTo(0, CSH, 0, CSH - 8); g.closePath(); g.fill(); /* the paper */
      g.fillStyle = "#c9392f"; g.fillRect(0, 0, CSW, 44); g.fillStyle = "#fff4ea"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 24px Inter, Helvetica, Arial, sans-serif"; g.fillText(CALM[d.getMonth()], CSW / 2, 24); /* the red band with the month */
      g.fillStyle = "#b5352c"; g.font = "900 25px Inter, Helvetica, Arial, sans-serif"; g.fillText(String(d.getFullYear()), CSW / 2, 66); /* the year: for the journey back in time */
      g.fillStyle = "#1c1b19"; g.font = "900 86px Inter, Helvetica, Arial, sans-serif"; g.fillText(String(d.getDate()), CSW / 2, 126);
      g.fillStyle = "#3f3b35"; g.font = "900 22px Inter, Helvetica, Arial, sans-serif"; g.fillText(CALW[d.getDay()], CSW / 2, 178);
      if (off === o.evOff) { g.strokeStyle = "#e0b04f"; g.lineWidth = 7; g.beginPath(); g.ellipse(CSW / 2, 124, 70, 46, -0.12, 0.2, Math.PI * 2 + 0.05); g.stroke(); } /* the day in history, circled in gold */
      return (o.sc[key] = c); }
    function calScene(el) { if (calS) return calS; var st = $(".mb-cal", el); if (!st) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st); cv.width = Math.round(340 * D); cv.height = Math.round(420 * D); /* 90 px more on top: room for the sheets flying off */
      var bk = document.createElement("canvas"); bk.width = CSW; bk.height = CSH; var bg = bk.getContext("2d"); bg.fillStyle = "#b7b0a4"; bg.fillRect(0, 0, CSW, CSH); bg.fillStyle = "rgba(0,0,0,.06)"; for (var k = 0; k < 8; k++) bg.fillRect(0, k * 26, CSW, 2); /* the back of a sheet */
      calS = { st: st, cv: cv, D: D, sh: $(".mb-dsh", st), sc: {}, bk: bk, cur: 0, tears: [], seen: 0, busy: 0, evOff: null, drop: null }; return calS; }
    var CALEV = [ /* the easter egg: held, the calendar goes back in time to one of these days */
      ["2008-10-31", "The Bitcoin Whitepaper", "Satoshi Nakamoto sends \"Bitcoin: A Peer-to-Peer Electronic Cash System\" to a cryptography mailing list."],
      ["2009-01-03", "The Genesis Block", "Block 0 is mined, with a headline in it: \"Chancellor on brink of second bailout for banks\"."],
      ["2009-01-12", "The first transaction", "Satoshi sends 10 BTC to Hal Finney in block 170."],
      ["2009-10-05", "The first price", "New Liberty Standard prices Bitcoin for the first time: $1 buys 1,309.03 BTC."],
      ["2010-05-22", "Bitcoin Pizza Day", "Laszlo Hanyecz pays 10,000 BTC for two pizzas."],
      ["2010-08-15", "184 billion BTC", "A bug creates 184 billion bitcoin out of thin air. A fix and a fork undo it within hours."],
      ["2010-12-12", "Satoshi's last post", "Satoshi Nakamoto writes on the forum for the last time, then disappears."],
      ["2011-02-09", "Parity with the dollar", "One bitcoin is worth one US dollar for the first time."],
      ["2012-11-28", "The first Halving", "Block 210,000: the reward drops from 50 to 25 BTC."],
      ["2013-10-02", "Silk Road shut down", "The FBI closes the Silk Road marketplace and seizes its bitcoin."],
      ["2013-12-06", "Dogecoin is born", "A joke coin with a Shiba Inu on it goes live."],
      ["2014-02-24", "Mt. Gox goes dark", "The biggest exchange goes offline. About 850,000 BTC are missing."],
      ["2015-07-30", "Ethereum goes live", "The Frontier release starts the Ethereum mainnet."],
      ["2016-06-17", "The DAO hack", "3.6 million ETH are drained from The DAO, which leads to the ETH and ETC split."],
      ["2016-07-09", "The second Halving", "Block 420,000: the reward drops from 25 to 12.5 BTC."],
      ["2017-08-01", "Bitcoin Cash forks off", "The block size war ends in a split: Bitcoin Cash goes its own way."],
      ["2017-08-24", "SegWit activates", "Segregated Witness locks in on Bitcoin at block 481,824."],
      ["2017-12-17", "Almost $20,000", "Bitcoin peaks just under $20,000 at the top of the 2017 mania."],
      ["2018-12-15", "The bear market bottom", "Bitcoin bottoms out around $3,200, down over 80 % from the top."],
      ["2020-03-12", "Black Thursday", "Covid panic: Bitcoin loses about half its value in two days."],
      ["2020-05-11", "The third Halving", "Block 630,000: the reward drops from 12.5 to 6.25 BTC."],
      ["2020-08-11", "Saylor buys in", "Michael Saylor's MicroStrategy buys its first 21,454 BTC, the first company to put its treasury into bitcoin. It never stopped."],
      ["2021-02-08", "Tesla buys bitcoin", "Tesla discloses a $1.5 billion bitcoin purchase."],
      ["2021-03-11", "The $69 million JPEG", "Beeple's NFT sells for $69 million at Christie's."],
      ["2021-04-14", "Coinbase goes public", "Coinbase lists on Nasdaq as Bitcoin reaches a new high."],
      ["2021-09-07", "Legal tender", "El Salvador becomes the first country to make Bitcoin legal tender."],
      ["2021-11-10", "The $69,000 top", "Bitcoin reaches its 2021 all-time high near $69,000."],
      ["2022-05-09", "Terra breaks", "UST loses its peg. Within days LUNA collapses and about $40 billion are gone."],
      ["2022-06-12", "Celsius freezes", "Celsius halts all withdrawals. The crypto lending crisis begins."],
      ["2022-09-15", "The Merge", "Ethereum switches to Proof of Stake and cuts its energy use by about 99.9 %."],
      ["2022-11-11", "FTX collapses", "FTX files for bankruptcy days after a bank run."],
      ["2023-01-21", "Ordinals", "Inscriptions bring NFTs to Bitcoin itself."],
      ["2023-06-15", "BlackRock files", "The world's largest asset manager files for a spot Bitcoin ETF."],
      ["2024-01-10", "Spot ETFs approved", "The SEC approves the first spot Bitcoin ETFs in the US."],
      ["2024-04-20", "The fourth Halving", "Block 840,000: the reward drops from 6.25 to 3.125 BTC."],
      ["2024-07-23", "Ether ETFs", "Spot Ether ETFs start trading in the US."],
      ["2024-12-05", "$100,000", "Bitcoin crosses $100,000 for the first time."],
      ["2025-02-21", "The Bybit hack", "About $1.5 billion in ETH is stolen from Bybit, the biggest crypto hack ever."],
      ["2025-03-06", "A Strategic Bitcoin Reserve", "The US President signs an order to create a Strategic Bitcoin Reserve."],
      ["2025-10-06", "$126,000", "Bitcoin sets a new all-time high above $126,000."],
      ["2025-10-10", "\"Tariff Shock\"", "About $19 billion of leveraged positions wiped out in one day, the largest liquidation ever. *cough* Binance *cough*"],
      ["2011-06-19", "One cent", "Mt. Gox is hacked and the price on the exchange briefly falls from about $17 to $0.01."],
      ["2013-12-18", "I AM HODLING", "A slightly drunk forum post with a typo gives crypto its favourite word."],
      ["2014-03-06", "Not Satoshi", "Newsweek names Dorian Nakamoto as Bitcoin's creator. He is not."],
      ["2016-08-02", "The Bitfinex hack", "About 120,000 BTC are stolen from Bitfinex."],
      ["2017-09-04", "China bans ICOs", "China outlaws Initial Coin Offerings and the market drops."],
      ["2017-11-28", "CryptoKitties", "Digital cats go on sale and soon clog the whole Ethereum network."],
      ["2017-12-10", "Bitcoin futures", "Cboe launches the first Bitcoin futures."],
      ["2019-06-18", "Libra", "Facebook unveils its own coin. Regulators make sure it never launches."],
      ["2020-09-16", "The UNI airdrop", "Uniswap gives every past user 400 UNI out of the blue."],
      ["2021-05-12", "Tesla stops", "Tesla stops taking bitcoin for cars, citing energy use, and the market falls."]];
    function calTear(q) { var o = calS, quiet = q && q.quiet, hold = (q && q.hold) || 6200; if (!o || performance.now() < o.busy) return; var now = performance.now(), ev = CALEV[Math.floor(Math.random() * CALEV.length)], dp = ev[0].split("-").map(Number);
      var T = Math.round((new Date(dp[0], dp[1] - 1, dp[2], 12).getTime() - calDay(0).getTime()) / 864e5), N = 34, offs = [], last = 0; /* T: how many days back (negative) */
      for (var k = 1; k <= N; k++) { var x = k / N, f = Math.round(T * (1 - Math.cos(Math.PI * x)) / 2); if (f >= last) f = last - 1; if (k === N) f = T; if (f <= T && k < N) f = T + (N - k); offs.push(f); last = f; } /* back in time: a few days, then years, slowing down again just before the day */
      o.ev = ev; o.evOff = T; o.sc = {}; var at = now, iv = 260, prev = o.cur;
      offs.forEach(function (f, k) { o.tears.push({ off: prev, t0: at, dur: 620, dir: Math.random() < 0.5 ? -1 : 1, sp: 0.8 + Math.random() * 0.4 }); prev = f; var mid = Math.abs(k - N / 2) / (N / 2); at += 60 + 200 * mid * mid; iv = 0; });
      o.cur = T; o.drop = { t0: at + hold }; o.busy = at + hold + 800; o.evAt = at; if (quiet) return; if (navigator.vibrate) navigator.vibrate([8, 30, 8]); /* fast in the middle of the journey, slow at both ends */
      setTimeout(function () { var t = $("#mb-toast"), r = o.st.getBoundingClientRect(); if (!H.classList.contains("mb-onpage") || H.classList.contains("mb-land")) return; t.style.top = Math.round(r.bottom + 18) + "px"; t.classList.add("mb-lore");
        t.innerHTML = '<div class="pf-title" style="margin:0">' + esc(ev[1]) + '</div><div class="mb-lore-t">' + esc(ev[2]) + '</div>'; t.classList.add("on"); if (navigator.vibrate) navigator.vibrate(30);
        setTimeout(function () { t.classList.remove("on"); setTimeout(function () { t.classList.remove("mb-lore"); }, 400); }, 5600); }, at - now + 250); } /* the lore, as a little popup under the calendar */
    function calAnim(now, el) { var o = calScene(el); if (!o) return; var s = now / 1000, r0 = el.getBoundingClientRect(), vis = Math.abs(r0.left) < innerWidth * 0.5;
      if (vis) { if (now - o.seen > 1500 && now > o.busy) { o.tears.push({ off: -1, t0: now + 650, dur: 1050, dir: Math.random() < 0.5 ? -1 : 1, sp: 1 }); o.cur = 0; } o.seen = now; } /* arriving here: yesterday is torn off */
      var lift = Math.sin(s * 0.9) * 6, px = 170 + tilt.y * 6, py = 62 - lift + tilt.x * 5, y0 = py + 22, g = o.cv.getContext("2d"), D = o.D, sx = 1.5 + tilt.y * 0.8;
      g.setTransform(D, 0, 0, D, 0, 90 * D); g.clearRect(0, -90, 340, 420); var tw = -0.075 + tilt.y * 0.05; g.translate(170, 180); g.transform(1 - Math.abs(tw) * 0.6, tw, 0, 1, 0, 0); g.rotate(-0.035); g.scale(1.13, 1.13); g.translate(-170, -180); /* turned a little, not looking straight at us */
      for (var k = 8; k >= 1; k--) { g.fillStyle = k % 2 ? "#a59e93" : "#bdb6aa"; g.fillRect(px - CSW / 2 + k * sx, y0 + k * 1.5, CSW, CSH - 6); } /* the pad: the edges of the sheets below */
      var drop = o.drop, dy = 0; if (drop && now >= drop.t0) { var q = Math.min(1, (now - drop.t0) / 700); dy = q < 0.72 ? -300 * (1 - Math.pow(q / 0.72, 2)) : -Math.sin((q - 0.72) / 0.28 * Math.PI) * 10; if (q >= 1) { o.drop = null; o.cur = 0; o.evOff = null; o.sc = {}; } }
      g.drawImage(calSheet(o.cur), px - CSW / 2, y0, CSW, CSH); /* the sheet of the day */
      if (drop && now >= drop.t0) g.drawImage(calSheet(0), px - CSW / 2, y0 + dy, CSW, CSH); /* today's sheet falls back onto the pad */
      for (var n0 = 0; n0 < o.tears.length; n0++) if (o.tears[n0].t0 > now) { g.drawImage(calSheet(o.tears[n0].off), px - CSW / 2, y0, CSW, CSH); break; } /* the next sheet to go still lies on top */
      g.fillStyle = "#bdb6aa"; g.beginPath(); g.moveTo(px - CSW / 2, y0); for (var z = 0; z <= 19; z++) g.lineTo(px - CSW / 2 + z * 10, y0 + (z % 2 ? 7 : 3)); g.lineTo(px + CSW / 2, y0); g.closePath(); g.fill(); /* what is left of the torn sheets */
      var bgr = g.createLinearGradient(0, py, 0, py + 26); bgr.addColorStop(0, "#5a5752"); bgr.addColorStop(1, "#2c2a27"); g.fillStyle = bgr; g.beginPath(); g.roundRect ? g.roundRect(px - CSW / 2 - 7, py, CSW + 14, 26, 6) : g.rect(px - CSW / 2 - 7, py, CSW + 14, 26); g.fill(); /* the binding on top */
      [-52, 52].forEach(function (hx) { g.fillStyle = "#141312"; g.beginPath(); g.arc(px + hx, py + 12, 6, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#9a958c"; g.lineWidth = 3; g.beginPath(); g.arc(px + hx, py + 7, 7, Math.PI, Math.PI * 2); g.stroke(); });
      for (var n = 0; n < o.tears.length; n++) { var t = o.tears[n], q2 = (now - t.t0) / t.dur; if (q2 < 0) continue; if (q2 >= 1) { o.tears.splice(n, 1); n--; continue; } /* still waiting: it lies on top */
        var fa = Math.min(1, q2 / 0.5), al = (fa < .5 ? 2 * fa * fa : 1 - Math.pow(-2 * fa + 2, 2) / 2) * 2.1, sy = Math.cos(al), kk = Math.max(0, (q2 - 0.3) / 0.7), tx = t.dir * kk * 130 * t.sp, ty = -kk * kk * 60 - kk * 20, rot = t.dir * (0.08 * Math.min(1, q2 / 0.2) + kk * 0.8);
        g.save(); g.globalAlpha = Math.max(0, 1 - Math.pow(kk, 0.9)); g.translate(px + tx, y0 + ty); g.rotate(rot); g.scale(1 - 0.12 * kk, Math.abs(sy) < 0.02 ? 0.02 : sy); g.drawImage(sy >= 0 ? calSheet(t.off) : o.bk, -CSW / 2, 0, CSW, CSH); g.restore(); } /* torn off: the sheet folds up over the binding and flies away */
      if (!o.dm) { o.dm = document.createElement("canvas"); o.dm.width = 85; o.dm.height = 105; } var dg = o.dm.getContext("2d"); dg.clearRect(0, 0, 85, 105); dg.drawImage(o.cv, 0, 0, 85, 105); var dd2 = dg.getImageData(0, 0, 85, 105).data;
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, 340, 420); for (var yy = 0; yy < 105; yy++) for (var xx = 0; xx < 85; xx++) { var q4 = (yy * 85 + xx) * 4, a4 = dd2[q4 + 3]; if (a4 < 100) continue; var m4 = Math.min(1, a4 / 190);
        g.fillStyle = "rgb(" + (dd2[q4] * m4 | 0) + "," + (dd2[q4 + 1] * m4 | 0) + "," + (dd2[q4 + 2] * m4 | 0) + ")"; g.fillRect(xx * 4 + 0.4, yy * 4 + 0.4, 3.2, 3.2); } /* Dot Matrix */
      var sw = 210 * (1 - lift * 0.01); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.55 + lift * 0.02).toFixed(2); o.sh.style.transform = "translate(" + (170 - sw / 2).toFixed(1) + "px,320px)"; }

    /* Data Export: a grey coin with the download sign. Coming to the page, small coins of the Top 200 fall in from above the screen, from all sides, and vanish into it; it grows with each one.
       Full, it lifts a little and clicks down like a lock closing, pulses once and goes back to its normal size */
    var dxS = null, DXCW = 420, DXCH = 700, DXX = 210, DXY = 545, DXB = 0.72;
    function dxTex() { var c = document.createElement("canvas"), n = 192, h = n / 2; c.width = c.height = n; var g = c.getContext("2d");
      var gr = g.createRadialGradient(h * 0.7, h * 0.6, 10, h, h, h); gr.addColorStop(0, "#c3c7cc"); gr.addColorStop(1, "#9a9ea4"); g.fillStyle = gr; g.beginPath(); g.arc(h, h, h, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#eef0f2"; g.fillStyle = "#eef0f2"; g.lineWidth = 15; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath(); g.moveTo(h, 42); g.lineTo(h, 112); g.stroke(); g.beginPath(); g.moveTo(h - 32, 84); g.lineTo(h, 116); g.lineTo(h + 32, 84); g.stroke(); /* the arrow down */
      g.beginPath(); g.moveTo(h - 48, 118); g.lineTo(h - 48, 142); g.lineTo(h + 48, 142); g.lineTo(h + 48, 118); g.stroke(); /* the tray */
      try { return txCoinTex(c, "DL"); } catch (e) { return null; } }
    function dxScene(el) { if (dxS) return dxS; var st = $(".mb-dxs", el); if (!st) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st); cv.width = Math.round(DXCW * D); cv.height = Math.round(DXCH * D);
      var big = document.createElement("canvas"), mini = document.createElement("canvas"); mini.width = mini.height = Math.round(60 * D);
      dxS = { st: st, cv: cv, D: D, sh: $(".mb-dsh", st), big: big, mini: mini, T: dxTex(), tex: {}, minis: [], seen: 0, sc: 0.72, v: 0, tgt: 0.72, bump: 0, lock: 0, pulse: 0, ph: Math.random() * 6 }; return dxS; }
    function dxTexOf(c) { var o = dxS, S = c.symbol; if (!o.tex[S]) { var f = null; try { var k = document.createElement("canvas"); k.width = k.height = 96; var g = k.getContext("2d"), hu = 0; for (var i = 0; i < S.length; i++) hu = (hu * 31 + S.charCodeAt(i)) % 360;
        g.fillStyle = "hsl(" + hu + ",55%,45%)"; g.beginPath(); g.arc(48, 48, 48, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "900 52px Inter, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(S).charAt(0).toUpperCase(), 48, 52); f = txCoinTex(k, S); } catch (e) {}
      o.tex[S] = { t: f }; txCoinLoad(c).then(function (t) { if (t) o.tex[S].t = t; }); } return o.tex[S].t; } /* its logo; until it is there, a coloured coin with its first letter */
    function dxStart(now) { var o = dxS, list = (typeof coins !== "undefined" && coins.length ? coins : displayCoins || []).slice(0, 200), n = 112; o.minis = []; o.arrived = 0; o.lock = 0; o.pulse = 0; o.tgt = DXB; o.sc = DXB; o.v = 0; o.glow = 0; /* 1 % per coin: 1.01^112 = about 3x */
      for (var k = 0; k < n && list.length; k++) { var c = list[k % list.length], side = Math.random(), sx = side < 0.6 ? Math.random() * DXCW : side < 0.8 ? -30 : DXCW + 30, sy = side < 0.6 ? -30 - Math.random() * 60 : 120 + Math.random() * 300;
        o.minis.push({ c: c, t0: now + 300 + k * 190 + Math.random() * 90, dur: 4800 + Math.random() * 2200, sx: sx, sy: sy, cx: (sx + DXX) / 2 + (Math.random() - 0.5) * 320, cy: (sy + DXY) / 2 + (Math.random() - 0.5) * 160, sz: 50 + Math.random() * 10, sp: (Math.random() - 0.5) * 0.6, /* only a slight turn: the logo never shows its mirrored back */ in: false }); if (k < 60) dxTexOf(c); } /* about 20 s in all: one after the other, each on its own curve */
      o.total = n; }
    var dxSpr = {}; function dxSprite(c, ay, MW) { var T = dxTexOf(c), q = Math.round(ay * 24), k = c.symbol + "|" + q + "|" + MW, e = dxSpr[k]; if (e && e.T === T) return e.cv;
      var cv = e ? e.cv : document.createElement("canvas"); cv.width = cv.height = MW; dxMini(cv.getContext("2d"), MW, c, q / 24, TX_POSE[1]); dxSpr[k] = { cv: cv, T: T }; return cv; } /* drawn once, then only copied: no frame drops with many coins */
    function dxMini(mg, MW, c, ay, ax) { mg.clearRect(0, 0, MW, MW); var T = dxTexOf(c); txDrawCoin(mg, MW, 20, T, ay, ax, false, true); mg.globalCompositeOperation = "source-atop"; mg.fillStyle = "rgba(20,20,22,0.45)"; mg.fillRect(0, 0, MW, MW); mg.globalCompositeOperation = "source-over"; txDrawCoin(mg, MW, 20, T, ay, ax); } /* solid: no see-through gaps */
    var dxPre = null; (function () { var a0 = asLoad; asLoad = function (c, r) { if (dxPre && c && dxPre.c.symbol === c.symbol && dxPre.r === r) { var p = dxPre.p; dxPre = null; return p; } return a0.apply(this, arguments); }; })(); /* the Coin Of The Day: its chart is loaded before the window shows */
    if (typeof AS_R !== "undefined" && AS_R[0] && AS_R[0][0] === "today") AS_R[0][1] = "Today";
    function dxCotdPick() { var L = (typeof coins !== "undefined" ? coins : []).slice(0, 200).filter(function (c) { return !(typeof pfStable === "function" && pfStable(String(c.symbol).toUpperCase())); }); if (!L.length) return null;
      var d = dxToday(), h = 0; for (var i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) % 100003; return L[h % L.length]; } /* random, the same one all day */
    function dxHold(q) { var o = dxS; if (!o || o.gim) return; var n0 = performance.now(); o.drift = o.minis.filter(function (m) { var p = (n0 - m.t0) / m.dur; return !m.in && p > 0 && p < 1; }).map(function (m) { var p = (n0 - m.t0) / m.dur, e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, q = 1 - e;
        return { c: m.c, x: q * q * m.sx + 2 * q * e * m.cx + e * e * DXX, y: q * q * m.sy + 2 * q * e * m.cy + e * e * DXY, z: m.sz * (1 - Math.max(0, (p - 0.85) / 0.15) * 0.3), ay: TX_POSE[0] + m.sp * p, vx: (Math.random() - 0.5) * 7, vy: (Math.random() - 0.5) * 5, d: Math.random() * 260 }; }); /* the coins still in the air stay where they are and drift */
      o.gim = n0; o.out = []; o.gn = 0; o.win = 0; o.ready = 0; o.minis = []; o.lock = 0; o.glow = 0; o.tgt = o.sc = DXB; o.v = 0; o.bump = 0; if (navigator.vibrate) navigator.vibrate(20);
      o.pts = null; o.shot = 0; o.spAt = 0; o.warm = ((typeof coins !== "undefined" && coins.length ? coins : displayCoins || []).slice(0, 60)).slice();
      if (q && q.quiet) { o.pts = []; o.cotd = null; return; } /* the export: the gimmick alone, no Coin Of The Day window */
      var c = dxCotdPick(); if (!c) { o.pts = []; return; } var cs = Object.assign({}, c, { _cotd: 1, _snap: Date.now() }); o.cotd = cs; /* the snapshot the window will show, loaded now */
      Promise.all([asLoad(cs, "today"), txCoinLoad(c)]).then(function (a) { o.pts = a[0] || []; }, function () { o.pts = []; }); setTimeout(function () { if (!o.pts) o.pts = []; }, 9000); }
    function dxShotDone(cs) { try { return Object.keys(tokShots).some(function (k) { return k.indexOf("as|" + cs.symbol + "|today") === 0 && tokShots[k].cv; }); } catch (er) { return true; } }
    function dxCotd(c) { if (!c) return; asC = c; asR = "today"; asOpen(2); var ov = document.getElementById("as-sh"), bx = ov && $(".pf-sh-box", ov); if (!bx) return; ov.classList.add("mb-cotdo"); bx.classList.add("mb-cotd"); var b = $(".pf-sh-head b", bx); if (b) b.textContent = "Coin Of The Day";
      setTimeout(function () { ov.classList.remove("mb-cotdo"); }, 900); }
    function dxGim(o, g, now, s) { var t = now - o.gim, D = o.D, list = (typeof coins !== "undefined" && coins.length ? coins : displayCoins || []).slice(0, 200), LIE = 1.08, FL = 118; /* the floor: right on its shadow */
      var cx = DXX, cy = DXY, ay = TX_POSE[0], ax = TX_POSE[1], lay = 0;
      if (t < 650) { var f = t / 650, hop = Math.sin(Math.min(1, f / 0.35) * Math.PI / 2) * (1 - Math.max(0, (f - 0.35) / 0.65)); cy = DXY - 26 * hop + FL * Math.pow(Math.max(0, (f - 0.35) / 0.65), 2); lay = f * f; ax = TX_POSE[1] + lay * (LIE - TX_POSE[1]); ay = TX_POSE[0] * (1 - lay * 0.85) + f * 0.6; } /* a little hop, then it falls over */
      else if (!o.up) { var w = (t - 650) / 1000, dmp = Math.exp(-w * 2.6), wob = t < 2100 ? dmp : 0; cy = DXY + FL - Math.abs(Math.sin(w * 15)) * 7 * dmp * dmp; ax = LIE - Math.abs(Math.sin(w * 13)) * 0.32 * wob; ay = TX_POSE[0] * 0.15 + Math.sin(w * 17) * 0.4 * wob; cx = DXX + Math.sin(w * 6) * 14 * wob; lay = 1; } /* on the ground: it rattles, rolls a little and settles on its back */
      if (o.up) { var u = Math.min(1, (now - o.up) / 800), eu = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; lay = 1 - eu; cy = DXY + FL * lay; ax = TX_POSE[1] + lay * (LIE - TX_POSE[1]); ay = TX_POSE[0] * (1 - lay * 0.85); } /* stands up again */
      var LS = o.drift && o.drift.length ? 2900 : 2100, size = 150 * DXB;
      if (o.warm && o.warm.length) for (var wi = 0; wi < 3 && o.warm.length; wi++) dxSprite(o.warm.shift(), TX_POSE[0], o.mini.width); /* the coins it will shoot: drawn ahead, a few per frame */
      if (t > LS && !o.shot && o.pts) { o.shot = now; if (o.cotd && o.pts.length > 1) { asC = o.cotd; asR = "today"; asPts = o.pts; try { asFrame(0, 1); } catch (er) {} } } /* the export picture is built while the coin lies still */
      if (o.shot && !o.spAt && (!o.cotd || !o.pts.length || dxShotDone(o.cotd) || now - o.shot > 6000)) o.spAt = now + 120;
      var SP = o.spAt ? o.spAt - o.gim : 1e9, ts = t - SP; if (ts > 0 && ts < 3000 && !o.up) { var vb = Math.min(1, ts / 200) * Math.min(1, (3000 - ts) / 300); cx += Math.sin(now * 0.09) * 0.7 * vb + (Math.random() - 0.5) * 0.5 * vb; cy += Math.sin(now * 0.13 + 1) * 0.5 * vb; ax += Math.sin(now * 0.07) * 0.012 * vb; ay += Math.sin(now * 0.11) * 0.012 * vb; } /* it shakes a little from the force while it spits */
      list = list.slice(0, 60); if (ts > 0 && ts < 3000 && list.length) while (o.gn < ts / 32) { o.gn++; o.out.push({ c: list[Math.floor(Math.random() * list.length)], t0: now, ox: cx, oy: cy, vx: (Math.random() - 0.5) * 190, vy: -(620 + Math.random() * 330), sz: 36 + Math.random() * 16, sp: 0 }); } /* then it spits the coins out, back out of the top */
      var bw = 56 * Math.max(2, Math.round(size * D / 56)); if (o.big.width !== bw) o.big.width = o.big.height = bw; var bg = o.big.getContext("2d"); bg.clearRect(0, 0, bw, bw);
      txDrawCoin(bg, bw, 56, o.T, ay, ax, false, true); bg.globalCompositeOperation = "source-atop"; bg.fillStyle = "rgba(20,20,22,0.6)"; bg.fillRect(0, 0, bw, bw); bg.globalCompositeOperation = "source-over"; txDrawCoin(bg, bw, 56, o.T, ay, ax);
      var MW = o.mini.width; if (o.drift && o.drift.length) o.drift = o.drift.filter(function (m) { var dt = (now - o.gim) / 1000, x = m.x + m.vx * dt, y = m.y + m.vy * dt, z = m.z, k = (t - 2150 - m.d) / 520;
        if (k >= 1) return false; if (k > 0) { var e2 = k * k * k; x += (cx - x) * e2; y += (cy - y) * e2; z *= 1 - 0.7 * e2; } g.drawImage(dxSprite(m.c, m.ay, MW), x - z / 2, y - z / 2, z, z); return true; }); /* the coin lies still: it sucks them in, then it shoots */
      g.drawImage(o.big, cx - size / 2, cy - size / 2, size, size);
      var mg = o.mini.getContext("2d"); o.out = o.out.filter(function (m) { var p = (now - m.t0) / 1000, x = m.ox + m.vx * p, y = m.oy - 6 + m.vy * p + 120 * p * p; if (y < -70 || (p > 1 && y > DXCH + 70)) return false;
        var z = m.sz * Math.min(1, 0.25 + p * 5); g.drawImage(dxSprite(m.c, TX_POSE[0] + m.sp, MW), x - z / 2, y - z / 2, z, z); return true; });
      if (!o.win && ts > 3000 && (!o.out.length || ts > 7000)) { o.win = now; dxCotd(o.cotd); } /* the window only once the shooting is over and the last coin has left the top */
      if (!o.up && o.win && now - o.win > 900) o.up = now;
      var sw = size * 0.78 * (1 + lay * 0.15); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.5 + lay * 0.2).toFixed(2); o.sh.style.transform = "translate(" + (170 - sw / 2 + (cx - DXX)).toFixed(1) + "px,300px)";
      if (o.up && now - o.up > 850) { o.gim = 0; o.up = 0; o.out = []; dxStart(now); } }
    /* Dami 12-18: where a card stands. 3 = just arrived (start fresh), 2 = there, 1 = on its way out but still partly on the screen (keeps playing, nothing vanishes mid-swipe),
       0 = gone from the screen or only on its way in (at rest). o.seen is the last moment it was there */
    function tpVis(o, el, now) { var r = el.getBoundingClientRect(), at = el._cap || (Math.abs(r.left - paneX()) < 3 && !(hs && hs.lock === "x")), gone = r.right <= paneX() || r.left >= innerWidth, was = o.seen && now - o.seen < 1500;
      var v = at ? (was ? 2 : 3) : (!gone && was ? 1 : 0); o.seen = v ? now : 0; return v; }
    function dxAnim(now, el) { var o = dxScene(el); if (!o) return; var s = now / 1000, v = o.gim ? 2 : tpVis(o, el, now);
      if (!v) { o.minis = []; o.lock = 0; o.scL = 0; o.sc = o.tgt = DXB; o.v = 0; o.bump = 0; } /* Dami 12-12: on the way to its card, no coins fly; Dami 12-18: they only go once the card has left the screen, never mid-swipe */
      if (v === 3) dxStart(now); /* arriving here: the coins fall in again */
      var g = o.cv.getContext("2d"), D = o.D; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, DXCW, DXCH); if (o.gim) { o.seen = now; dxGim(o, g, now, s); return; }
      var dy = 0, mul = 1; o.glow = 0; o.v += ((o.tgt - o.sc) * 60 - o.v * 11) / 60; o.sc += o.v / 60; o.bump *= 0.86; /* a small pop with every coin that falls in */
      if (o.lock) { var t = now - o.lock; if (t > 0) { if (!o.scL) o.scL = o.sc; o.glow = Math.min(1, t / 900);
        if (t > 1250) { var k2 = Math.min(1, (t - 1250) / 380); mul = 1 - k2 * k2 * k2; o.sc = o.scL; o.v = 0; o.bump = 0; } /* full: the pixels turn white from the middle out, then the white ball implodes */
        if (t > 1630) { o.glow = 0; var k3 = Math.max(0, (t - 1900) / 1300); o.sc = o.tgt = DXB; mul = k3 <= 0 ? 0 : Math.max(1 / 150, 1 + 2.2 * Math.pow(k3 - 1, 3) + 1.2 * Math.pow(k3 - 1, 2)); } /* a new one: from one pixel to its size */
        if (t > 3200) { dxStart(now); mul = 1; } } } else o.scL = 0;
      var lift = Math.sin(s * 0.9 + o.ph) * 5, cx = DXX + tilt.y * 6, size = 150 * o.sc * mul * (1 + o.bump), cy = DXY + 75 * DXB - 75 * o.sc - lift + tilt.x * 5 + dy; /* grows upwards, its foot stays over the shadow */
      var mg = o.mini.getContext("2d"), MW = o.mini.width, fly = []; for (var k = 0; k < o.minis.length; k++) { var m = o.minis[k], p = (now - m.t0) / m.dur; if (p < 0 || m.in) continue;
        var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, q = 1 - e, x = q * q * m.sx + 2 * q * e * m.cx + e * e * cx, y = q * q * m.sy + 2 * q * e * m.cy + e * e * cy;
        var z = m.sz * (1 - Math.max(0, (p - 0.85) / 0.15) * 0.3);
        if (p >= 1 || (p > 0.3 && Math.hypot(x - cx, y - cy) + z * 0.4 < size * 0.36)) { m.in = true; o.arrived++; o.bump = 0.035; o.tgt = DXB * Math.pow(1.01, o.arrived); if (o.arrived === o.total) o.lock = now + 200; continue; } /* it flies in behind the coin and counts once it is fully hidden behind it: 1 % bigger, right then */ /* flown in on a calm curve, smaller as it goes in */
        fly.push([m, p, x, y, z]); }
      if (o.lock && now > o.lock + 370 && !o.clk) { o.clk = 1; if (navigator.vibrate) navigator.vibrate(12); } if (!o.lock) o.clk = 0;
      var BW = 56 * Math.max(2, Math.round(size * D / 56)); if (o.big.width !== BW) o.big.width = o.big.height = BW; /* whole pixels per cell, then scaled to its size: it grows smoothly, never in cell steps */ var bg = o.big.getContext("2d"); bg.clearRect(0, 0, o.big.width, o.big.height);
      var ay = TX_POSE[0] + Math.sin(s * 0.8 + o.ph) * 0.12 + tilt.y * 0.5, ax = TX_POSE[1] + Math.sin(s * 1.0 + o.ph) * 0.06 - tilt.x * 0.4;
      txDrawCoin(bg, o.big.width, 56, o.T, ay, ax, false, true); bg.globalCompositeOperation = "source-atop"; bg.fillStyle = "rgba(20,20,22,0.6)"; bg.fillRect(0, 0, o.big.width, o.big.height); bg.globalCompositeOperation = "source-over";
      txDrawCoin(bg, o.big.width, 56, o.T, ay, ax); /* solid underneath: the gaps between the pixels are dark coin, never see-through */
      if (o.glow > 0) { var cl = o.big.width / 56, gp = cl >= 3 ? Math.max(1, Math.round(cl * 0.1)) : 0, wr = Math.ceil(o.glow * 30); bg.globalCompositeOperation = "source-atop"; bg.fillStyle = "#fff";
        for (var yy = 0; yy < 56; yy++) for (var xx = 0; xx < 56; xx++) { var dd = Math.hypot(xx - 27.5, yy - 27.5); if (dd < wr) bg.fillRect(xx * cl + gp, yy * cl + gp, cl - gp, cl - gp); }
        bg.globalCompositeOperation = "source-over"; } /* only the pixels turn white, cell by cell from the middle out; no light around it */
      fly.forEach(function (f) { g.drawImage(dxSprite(f[0].c, TX_POSE[0] + f[0].sp * f[1], MW), f[2] - f[4] / 2, f[3] - f[4] / 2, f[4], f[4]); }); /* the minis fly in behind it */
      if (size > 0.5) g.drawImage(o.big, cx - size / 2, cy - size / 2, size, size);
      var sw = size * (0.78 - lift * 0.01); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.5 - lift * 0.02).toFixed(2); o.sh.style.transform = "translate(" + (170 - sw / 2).toFixed(1) + "px,300px)"; }

    /* Staking (Dami 12-13): a Polygon token in the tab's lavender, floating over its shadow. Every second it pulses once and a chunk breaks off, like a stone hit with a hammer:
       rough pieces of all sizes, with the coin's thickness on their side, flying a good way out and hovering there, each its own way; the token itself stays whole.
       At ten they fly up to the right, meet and fuse with a soft white pulse into a new token half as wide; it flies into the big one and is swallowed: a pop and the pulse again.
       One round is 14 s exactly, so the card's GIF loops. Held: chunks break off faster and faster, every ten a token, until the whole screen is full of tokens at
       different depths; then they all go into the big one, it swells, breaks apart, the pieces shoot away, come back together with a white boom: the token as it was */
    var stkS = null, STK = { W: 420, H: 700, OX: 40, OY: 380, MX: 170, MY: 196, MS: 150, SX: 262, SY: 10, MZ: 112, N: 10, E0: 400, EV: 1000, PB: 140, GA: 11000, GF: 900, GS: 22, HOLD: 12700, IN: 1150, CYC: 15000, PU: 720, PK: 420 };
    STK.FU = STK.GA + STK.GF + (STK.N - 1) * STK.GS; /* every piece has arrived: they fuse */
    STK.SW = STK.HOLD + STK.IN * 0.86; /* the moment the new token is hidden in the big one */
    function stkTex() { var c = document.createElement("canvas"), n = 192, h = n / 2; c.width = c.height = n; var g = c.getContext("2d");
      var gr = g.createLinearGradient(0, 0, n, n); gr.addColorStop(0, "#b9a3fb"); gr.addColorStop(1, "#8b62ef"); g.fillStyle = gr; g.beginPath(); g.arc(h, h, h, 0, Math.PI * 2); g.fill(); /* the lavender of the Staking tab, a little deeper: Polygon purple */
      try { var P = new Path2D("M29,10.2c-0.7-0.4-1.6-0.4-2.4,0L21,13.5l-3.8,2.1l-5.5,3.3c-0.7,0.4-1.6,0.4-2.4,0L5,16.3c-0.7-0.4-1.2-1.2-1.2-2.1v-5c0-0.8,0.4-1.6,1.2-2.1l4.3-2.5c0.7-0.4,1.6-0.4,2.4,0L16,7.2c0.7,0.4,1.2,1.2,1.2,2.1v3.3l3.8-2.2V7c0-0.8-0.4-1.6-1.2-2.1l-8-4.7c-0.7-0.4-1.6-0.4-2.4,0L1.2,5C0.4,5.4,0,6.2,0,7v9.4c0,0.8,0.4,1.6,1.2,2.1l8.1,4.7c0.7,0.4,1.6,0.4,2.4,0l5.5-3.2l3.8-2.2l5.5-3.2c0.7-0.4,1.6-0.4,2.4,0l4.3,2.5c0.7,0.4,1.2,1.2,1.2,2.1v5c0,0.8-0.4,1.6-1.2,2.1L29,28.8c-0.7,0.4-1.6,0.4-2.4,0l-4.3-2.5c-0.7-0.4-1.2-1.2-1.2-2.1V21l-3.8,2.2v3.3c0,0.8,0.4,1.6,1.2,2.1l8.1,4.7c0.7,0.4,1.6,0.4,2.4,0l8.1-4.7c0.7-0.4,1.2-1.2,1.2-2.1V17c0-0.8-0.4-1.6-1.2-2.1L29,10.2z"), k = 112 / 38.4;
        g.save(); g.translate(h - 38.4 * k / 2, h - 33.5 * k / 2); g.scale(k, k); g.fillStyle = "#f6f2ff"; g.fill(P); g.restore(); } catch (e) {} /* the Polygon mark, white */
      try { return txCoinTex(c, "POL"); } catch (e) { return null; } }
    function stkPulse(g, W, N, age, dur, amp) { dur = dur || STK.PU; amp = amp || 0.4; if (age < 0 || age >= dur) return; /* white over the pixels, from the middle out, then it fades */
      var cl = Math.max(1, Math.floor(W / N)), off = Math.floor((W - cl * N) / 2), gp = cl >= 3 ? Math.max(1, Math.round(cl * 0.1)) : 0, m = (N - 1) / 2, R = N * 0.64, rise = dur * 0.42, wr = N * 0.1 + R * Math.min(1, age / rise), env = amp * (age < rise ? 1 : 1 - (age - rise) / (dur - rise));
      g.globalCompositeOperation = "source-atop"; for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) { var dd = Math.hypot(xx - m, yy - m); if (dd > wr) continue;
        g.fillStyle = "rgba(255,255,255," + (env * (1 - 0.55 * dd / R) * Math.min(1, (wr - dd) / (N * 0.07))).toFixed(3) + ")"; g.fillRect(off + xx * cl + gp, off + yy * cl + gp, cl - gp, cl - gp); }
      g.globalCompositeOperation = "source-over"; }
    function stkChunk(o, sz) { /* a rough chunk of the coin, as square cells: a blob, a long shard or a flat slab, the face lit from the top left, its thickness showing down to the left in the rim's bands, maybe a bit of the white mark */
      var D = o.D, c = Math.max(2, Math.round(2.6 * D)), r = Math.max(2.6, sz * D / c / 2), ty = Math.random(), K, asp, vs = [], i, rt = Math.random() * Math.PI;
      if (ty < 0.4) { K = 5 + Math.floor(Math.random() * 4); asp = 0.75 + Math.random() * 0.5; } else if (ty < 0.72) { K = 3 + Math.floor(Math.random() * 2); asp = 1.6 + Math.random() * 0.9; } else { K = 4; asp = 1.2 + Math.random() * 0.6; } /* blob, shard, slab */
      for (i = 0; i < K; i++) { var a = (i + (ty >= 0.72 ? 0.5 : 0.15 + Math.random() * 0.7)) / K * Math.PI * 2, rr = r * (ty < 0.4 ? 0.55 + Math.random() * 0.45 : 0.8 + Math.random() * 0.25), lx = Math.cos(a) * rr * asp / Math.sqrt(asp), ly = Math.sin(a) * rr / Math.sqrt(asp);
        vs.push([lx * Math.cos(rt) - ly * Math.sin(rt), lx * Math.sin(rt) + ly * Math.cos(rt)]); }
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; vs.forEach(function (v) { x0 = Math.min(x0, v[0]); y0 = Math.min(y0, v[1]); x1 = Math.max(x1, v[0]); y1 = Math.max(y1, v[1]); });
      var dep = Math.max(2, Math.round(Math.min(x1 - x0, y1 - y0) * 0.32 + Math.random())), n = Math.ceil(Math.max(x1 - x0, y1 - y0)) + dep + 3; vs.forEach(function (v) { v[0] += -x0 + 1 + dep + (n - dep - 3 - (x1 - x0)) / 2; v[1] += -y0 + 1 + (n - dep - 3 - (y1 - y0)) / 2; }); /* the side needs room down to the left */
      var inP = function (x, y) { var hit = false; for (var i = 0, j = K - 1; i < K; j = i++) { var a = vs[i], b = vs[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit; } return hit; };
      var B = o.T ? o.T.base : [167, 139, 250], rA = B.map(function (v) { return v * 0.62 + 255 * 0.38; }), rB = B.map(function (v) { return v * 0.5; }), mk = Math.random() < 0.4, ma = Math.random() * Math.PI, mo = (Math.random() - 0.5) * r * 0.6, W2 = c >= 3 ? 1 : 0, h = n / 2;
      var cv = document.createElement("canvas"); cv.width = cv.height = n * c; var g = cv.getContext("2d");
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var px = x + 0.5, py = y + 0.5, col = null;
        if (inP(px, py)) { var lt = 0.92 + 0.3 * (1 - (px + py) / (2 * n)) + (Math.random() - 0.5) * 0.08, edge = !inP(px - 1, py) || !inP(px, py - 1), cc = B;
          if (mk && Math.abs((px - h) * Math.sin(ma) - (py - h) * Math.cos(ma) - mo) < 1.1) { cc = [244, 240, 255]; lt = Math.min(lt, 1); } /* a piece of the white Polygon mark */
          if (edge) lt *= 1.12; col = cc.map(function (v) { return v * lt; }); } /* the top left edge catches the light */
        else for (var s = 1; s <= dep && !col; s++) if (inP(px + s, py - s)) col = (s % 2 ? rA : rB).map(function (v) { return v * (1 - s / (dep + 1) * 0.35); }); /* the thickness of the coin: light and dark bands, darker further back */
        if (!col) continue; g.fillStyle = "rgb(" + col.map(function (v) { return Math.min(255, v | 0); }).join(",") + ")"; g.fillRect(x * c + (W2 >> 1), y * c + (W2 >> 1), c - W2, c - W2); }
      return { cv: cv, w: n * c / D }; }
    function stkScene(el) { if (stkS) return stkS; var st = $(".mb-stk", el); if (!st) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st); cv.width = Math.round(STK.W * D); cv.height = Math.round(STK.H * D);
      var T = stkTex(), mini = document.createElement("canvas"), MW = 56 * Math.max(2, Math.round(STK.MZ * D / 56)); mini.width = mini.height = MW; /* whole pixels per cell */ var mg = mini.getContext("2d"); /* the new token: half as wide as the big one */
      txDrawCoin(mg, MW, 56, T, TX_POSE[0], TX_POSE[1], false, true); mg.globalCompositeOperation = "source-atop"; mg.fillStyle = "rgba(20,20,22,0.5)"; mg.fillRect(0, 0, MW, MW); mg.globalCompositeOperation = "source-over"; txDrawCoin(mg, MW, 56, T, TX_POSE[0], TX_POSE[1]);
      var mp = document.createElement("canvas"); mp.width = mp.height = MW;
      var ov = document.createElement("canvas"); ov.className = "mb-stkov"; el.insertBefore(ov, el.firstChild); /* the hold gimmick: the whole screen */
      stkS = { el: el, st: st, cv: cv, D: D, sh: $(".mb-dsh", st), T: T, big: document.createElement("canvas"), mini: mini, mp: mp, ov: ov, pc: [], t0: 0, n: 0, gim: null, pool: [] }; stkRoll(stkS); return stkS; }
    function stkRoll(o) { o.pc = []; for (var k = 0; k < STK.N; k++) { var th = -Math.PI * 1.15 + (k + 0.15 + Math.random() * 0.7) / STK.N * Math.PI * 1.3, hx = 0, hy = 0, ok = false; /* they break off round the top and the sides */
        for (var tr = 0; tr < 60 && !ok; tr++) { hx = 18 + Math.random() * 304; hy = -230 + Math.random() * 480; ok = Math.hypot((hx - STK.MX) / 1.1, hy - STK.MY) > 100 && Math.hypot(hx - STK.SX, hy - STK.SY) > 80 && hy < 262 && o.pc.every(function (q) { return Math.hypot(q.hx - hx, q.hy - hy) > 52; }); } /* anywhere above the title, spread out, never on the token */
        var bx = STK.MX + Math.cos(th) * STK.MS * 0.36, by = STK.MY + Math.sin(th) * STK.MS * 0.28;
        o.pc.push({ th: th, hx: hx, hy: hy, kx: (bx + hx) / 2 + (Math.random() - 0.5) * 120, ky: Math.min(by, hy) - 30 - Math.random() * 90, fl: 950 + Math.random() * 450, ax: 4 + Math.random() * 6, ay: 3 + Math.random() * 6, fx: 0.6 + Math.random() * 0.7, fy: 0.5 + Math.random() * 0.8, px: Math.random() * 6.3, py: Math.random() * 6.3, r0: (Math.random() - 0.5) * 0.8, sp: (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 3), rw: 0.1 + Math.random() * 0.15, ch: stkChunk(o, 14 + Math.random() * 16) }); } }
    function stkStart(o, now) { o.t0 = now; o.n = 0; stkRoll(o); }
    function stkIO(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
    function stkBig(o, size, ay, ax, pulse) { var D = o.D, BW = 56 * Math.max(2, Math.round(size * D / 56)); if (o.big.width !== BW) o.big.width = o.big.height = BW; var bg = o.big.getContext("2d"); bg.clearRect(0, 0, BW, BW);
      txDrawCoin(bg, BW, 56, o.T, ay, ax, false, true); bg.globalCompositeOperation = "source-atop"; bg.fillStyle = "rgba(20,20,22,0.6)"; bg.fillRect(0, 0, BW, BW); bg.globalCompositeOperation = "source-over"; txDrawCoin(bg, BW, 56, o.T, ay, ax);
      if (pulse) stkPulse(bg, BW, 56, pulse[0], pulse[1], pulse[2]); return o.big; }
    function stkPc(g, D, ch, x, y, sc, rot) { var z = ch.w * sc, c = Math.cos(rot) * D, n = Math.sin(rot) * D; g.setTransform(c, n, -n, c, x * D, y * D); g.drawImage(ch.cv, -z / 2, -z / 2, z, z); } /* no save/restore: hundreds a frame */
    function stkPiece(g, ch, x, y, sc, rot, al) { var z = ch.w * sc; g.save(); g.globalAlpha = al == null ? 1 : al; g.translate(x, y); g.rotate(rot); g.drawImage(ch.cv, -z / 2, -z / 2, z, z); g.restore(); }
    function stkAnim(now, el) { var o = stkScene(el); if (!o) return; var r0 = el.getBoundingClientRect(), vis = el._cap || (Math.abs(r0.left) < 3 && !(hs && hs.lock === "x"));
      if (o.gim) { if (vis) { o.seen = now; stkGim(o, now); return; } stkGimEnd(o); }
      var v = tpVis(o, el, now); if (!v) o.t0 = 0; else if (v === 3 || (v === 2 && !o.t0)) stkStart(o, now); /* away from the card: at rest; once you are there it starts fresh; Dami 12-18: mid-swipe the chunks stay until the card has left the screen */
      var el0 = o.t0 ? now - o.t0 : 0, cyc = Math.floor(el0 / STK.CYC), u = el0 - cyc * STK.CYC, g = o.cv.getContext("2d"), D = o.D, s = u / 1000;
      if (o.t0 && cyc !== o.n) { o.n = cyc; stkRoll(o); } /* a new round: other chunks, other spots */
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, STK.W, STK.H); g.translate(STK.OX, STK.OY);
      var lift = Math.sin(s * Math.PI / 3.5) * 5, pa = (u - STK.SW + STK.CYC) % STK.CYC, pulse = null, pop = 0; if (o.t0 && (u >= STK.SW || cyc > 0) && pa < STK.PU) { pulse = [pa]; pop = 0.07 * Math.sin(Math.min(1, pa / 460) * Math.PI) * Math.pow(Math.max(0, 1 - pa / 460), 0.4); } /* swallowed: a small pop */
      for (var k = 0; k < STK.N && o.t0; k++) { var ea = u - (STK.E0 + k * STK.EV); if (ea >= 0 && ea < STK.PK) { pulse = [ea, STK.PK, 0.3]; pop += 0.03 * Math.sin(ea / STK.PK * Math.PI); } } /* it pulses once, then a chunk breaks off */
      var size = STK.MS * (1 + pop), cx = STK.MX + tilt.y * 6, cy = STK.MY - lift + tilt.x * 5, MZ = STK.MZ, MW = o.mini.width;
      var bob = Math.sin(s * Math.PI * 2 / 3.5) * 3, SX = STK.SX + tilt.y * 9, SY = STK.SY + bob + tilt.x * 7, fly = null, front = [], whole = 0;
      if (o.t0) { for (k = 0; k < STK.N; k++) { var t = u - (STK.E0 + k * STK.EV + STK.PB); if (t < 0 || u >= STK.FU) continue; var P = o.pc[k], dx0 = tilt.y * 6, dy0 = -lift + tilt.x * 5, x, y, sc = 1, rot;
          if (t < P.fl) { var b = 1 - Math.pow(1 - t / P.fl, 3), m = 1 - b, bx = cx + Math.cos(P.th) * size * 0.36, by = cy + Math.sin(P.th) * size * 0.28; x = m * m * bx + 2 * m * b * (P.kx + dx0) + b * b * (P.hx + dx0); y = m * m * by + 2 * m * b * (P.ky + dy0) + b * b * (P.hy + dy0); sc = 0.55 + 0.45 * b; rot = P.r0 + P.sp * (1 - b); } /* it breaks off and shoots out, slowing down until it hangs where it lands */
          else { var tt = (t - P.fl) / 1000, hz = Math.min(1, tt / 1.4); hz = hz * hz * (3 - 2 * hz); x = P.hx + dx0 + Math.sin(tt * P.fx * 2 + P.px) * P.ax * hz - Math.sin(P.px) * P.ax * hz; y = P.hy + dy0 + Math.cos(tt * P.fy * 2 + P.py) * P.ay * hz - Math.cos(P.py) * P.ay * hz; rot = P.r0 + Math.sin(tt * 1.3) * P.rw * hz; } /* then it hovers there, each its own way, easing in: no jump */
          var gt = u - (STK.GA + k * STK.GS); if (gt > 0) { var ge = stkIO(Math.min(1, gt / STK.GF)), q = 1 - ge, kx = (x + SX) / 2 + (k % 2 ? 26 : -18), ky = Math.min(y, SY) - 30 - (k % 3) * 12; x = q * q * x + 2 * q * ge * kx + ge * ge * SX + Math.cos(P.th) * 10 * ge; y = q * q * y + 2 * q * ge * ky + ge * ge * SY + Math.sin(P.th) * 8 * ge; sc = sc * (1 - 0.2 * ge); rot = rot * q; } /* ten: they all fly up to the right and meet */
          front.push([P.ch, x, y, sc, rot, Math.min(1, t / 80)]); }
        if (u >= STK.FU && u < STK.HOLD) whole = 1;
        if (u >= STK.HOLD && u < STK.SW) { var fp = Math.min(1, (u - STK.HOLD) / STK.IN), fe = stkIO(fp), q2 = 1 - fe, kx2 = SX + 40, ky2 = cy - 150; fly = [q2 * q2 * SX + 2 * q2 * fe * kx2 + fe * fe * cx, q2 * q2 * SY + 2 * q2 * fe * ky2 + fe * fe * cy, 1 - 0.5 * fe]; } } /* whole: it flies into the big token, behind its face */
      if (whole) { var dk = u - STK.FU, sp = 1 + 0.1 * Math.sin(Math.min(1, dk / 300) * Math.PI), zz = MZ * sp, im = o.mini; if (dk < STK.PU) { var pg = o.mp.getContext("2d"); pg.clearRect(0, 0, MW, MW); pg.drawImage(o.mini, 0, 0); stkPulse(pg, MW, 56, dk); im = o.mp; } g.drawImage(im, SX - zz / 2, SY - zz / 2, zz, zz); } /* fused: one token, with the soft pulse */
      if (fly) { var fz = MZ * fly[2]; g.drawImage(o.mini, fly[0] - fz / 2, fly[1] - fz / 2, fz, fz); }
      front.filter(function (f) { return f[2] > cy + 8; }).forEach(function (f) { stkPiece(g, f[0], f[1], f[2], f[3], f[4], f[5]); });
      var ay = TX_POSE[0] + Math.sin(s * Math.PI / 3.5) * 0.12 + tilt.y * 0.5, ax = TX_POSE[1] + Math.sin(s * Math.PI * 2 / 7) * 0.06 - tilt.x * 0.4;
      g.drawImage(stkBig(o, size, ay, ax, pulse), cx - size / 2, cy - size / 2, size, size);
      o.live = o.t0 && u < STK.FU ? front : []; /* the chunks out right now: a hold takes them over */
      front.filter(function (f) { return f[2] <= cy + 8; }).forEach(function (f) { stkPiece(g, f[0], f[1], f[2], f[3], f[4], f[5]); }); /* the chunks at the sides and on top, in front */
      stkShadow(o, size, lift); }
    function stkShadow(o, size, lift) { var sw = Math.min(260, size * (0.74 - lift * 0.01)); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.55 - lift * 0.02).toFixed(2); o.sh.style.transform = "translate(" + (170 - sw / 2 + tilt.y * 3).toFixed(1) + "px," + (STK.MY + STK.MS * 0.42 + 12).toFixed(1) + "px)"; }
    /* ---- the hold gimmick ---- */
    function stkHold() { var o = stkS; if (!o || o.gim || !o.t0) return; var now = performance.now(), er = o.el.getBoundingClientRect(), VW = er.width, VH = er.height, D = o.D;
      o.ov.width = Math.round(VW * D); o.ov.height = Math.round(VH * D); o.ov.style.display = "block";
      if (!o.pool.length) for (var i = 0; i < 18; i++) o.pool.push(stkChunk(o, 12 + Math.random() * 18));
      if (!o.lay) { o.lay = [60, 80, 100, 124].map(function (z, k) { var mk = function (age) { var c = document.createElement("canvas"), W = Math.round(z * D); c.width = c.height = W; var g = c.getContext("2d"); g.drawImage(o.mini, 0, 0, W, W); if (age != null) stkPulse(g, W, 56, age); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(14,14,16," + [0.5, 0.34, 0.18, 0][k] + ")"; g.fillRect(0, 0, W, W); return c; };
        var pf = []; for (var a = 0; a < 9; a++) pf.push(mk(a / 9 * STK.PU)); return { cv: mk(null), pf: pf, z: z }; }); } /* the tokens at four depths, further back smaller and darker; their pulse drawn once, ahead */
      var spots = [], HX = 62, HY = 54; for (var y = -14, r = 0; y < VH + 30; y += HY, r++) for (var x = (r % 2 ? HX / 2 : 0) - 14; x < VW + 30; x += HX) spots.push({ x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10, k: 2, ph: Math.random() * 6.3 }); /* a honeycomb of tokens: every spot of the screen covered, to the very bottom */
      var nb = spots.length; for (var e2 = 0; e2 < nb * 0.3; e2++) spots.push({ x: Math.random() * VW, y: Math.random() * VH, k: Math.random() < 0.5 ? 3 : Math.floor(Math.random() * 2), ph: Math.random() * 6.3 }); /* and more on top and behind: layers */
      for (var i2 = spots.length - 1; i2 > 0; i2--) { var j2 = Math.floor(Math.random() * (i2 + 1)), tmp = spots[i2]; spots[i2] = spots[j2]; spots[j2] = tmp; } /* in any order: they shoot everywhere at once */
      o.gim = { t0: now, last: now, acc: 0, spots: spots, next: 0, grp: null, pieces: [], grps: [], toks: [], ph: "rain", pz: null, big: 1, shards: null };
      var sr0 = o.st.getBoundingClientRect(), ox = sr0.left - er.left, oy = sr0.top - er.top, G = o.gim; (o.live || []).forEach(function (f) { if (!G.grp || G.grp.n >= 10) G.grp = { sp: spots[G.next++], n: 0, got: 0, arr: [] }; G.grps.push(G.grp); G.grp.n++; var sp = G.grp.sp, x = ox + f[1], y = oy + f[2];
        G.pieces.push({ ch: f[0], sx: x, sy: y, io: 1, t0: now, dur: 1300 + Math.random() * 400, grp: G.grp, kx: (x + sp.x) / 2 + (Math.random() - 0.5) * 100, ky: (y + sp.y) / 2 + (Math.random() - 0.5) * 100, r: f[4], sc0: f[3] }); }); o.live = []; /* the chunks already out go on: they make the first token */
      if (navigator.vibrate) navigator.vibrate(20); }
    function stkGimEnd(o) { o.gim = null; o.ov.style.display = "none"; o.t0 = 0; }
    function stkGim(o, now) { var G = o.gim, D = o.D, t = now - G.t0, dt = Math.min(0.05, (now - G.last) / 1000); G.last = now; var cg = o.cv.getContext("2d"); cg.setTransform(1, 0, 0, 1, 0, 0); cg.clearRect(0, 0, o.cv.width, o.cv.height); /* all of it: the card's own chunks are on the big canvas now */
      var er = o.el.getBoundingClientRect(), sr = o.st.getBoundingClientRect(), VW = er.width, VH = er.height, s = now / 1000, lift = Math.sin(s * 1.1) * 4, mx = sr.left - er.left + STK.MX + tilt.y * 6, my = sr.top - er.top + STK.MY - lift + tilt.x * 5;
      var g = o.ov.getContext("2d"); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, VW, VH); var pulse = G.pz && now - G.pz[0] < G.pz[1] ? [now - G.pz[0], G.pz[1], G.pz[2]] : null, size = STK.MS * G.big, draw = true, back = [], fore = [], top = [];
      if (G.ph === "rain") { var rate = Math.min(700, Math.pow(2.05, t / 1000)); G.acc += rate * dt; /* faster and faster: 1, 2, 3, 5, 8 ... chunks a second */
        while (G.acc >= 1 && (G.next < G.spots.length || (G.grp && G.grp.n < 10))) { G.acc--; if (!G.grp || G.grp.n >= 10) { G.grp = { sp: G.spots[G.next++], n: 0, got: 0, arr: [] }; G.grps.push(G.grp); } G.grp.n++; var a = Math.random() * Math.PI * 2, sp = G.grp.sp;
          G.pieces.push({ ch: o.pool[Math.floor(Math.random() * o.pool.length)], a: a, t0: now, dur: 450 + Math.random() * 300, grp: G.grp, kx: (mx + sp.x) / 2 + (Math.random() - 0.5) * 140, ky: (my + sp.y) / 2 + (Math.random() - 0.5) * 140, r: (Math.random() - 0.5) * 6 });
          if (rate < 4) G.pz = [now, STK.PK, 0.3]; }
        if (G.next >= G.spots.length && (!G.grp || G.grp.n >= 10) && !G.pieces.length) { G.ph = "full"; G.tf = now; } }
      G.pieces = G.pieces.filter(function (p) { var q = Math.min(1, (now - p.t0) / p.dur), e = p.io ? stkIO(q) : 1 - Math.pow(1 - q, 3), m = 1 - e, sx = p.sx != null ? p.sx : mx + Math.cos(p.a) * size * 0.42, sy = p.sx != null ? p.sy : my + Math.sin(p.a) * size * 0.34, x = m * m * sx + 2 * m * e * p.kx + e * e * p.grp.sp.x, y = m * m * sy + 2 * m * e * p.ky + e * e * p.grp.sp.y;
        if (q >= 1) { var gp = p.grp; if (++gp.got >= 10) { G.toks.push({ sp: gp.sp, t0: now }); gp.arr = null; } else gp.arr.push({ ch: p.ch, x: x, y: y, r: p.r, ph: Math.random() * 6.3 }); return false; } /* it waits where its group meets until the tenth comes: then the token appears with its pulse, the chunks are gone in the same moment */
        var s0 = p.sc0 || 0.7; top.push(function () { stkPc(g, D, p.ch, x, y, s0 + (1 - s0) * e, p.r * (p.sx != null ? 1 : e)); }); return true; });
      G.grps = G.grps.filter(function (gq) { return gq.arr; }); G.grps.forEach(function (gq) { gq.arr.forEach(function (w) { top.push(function () { stkPc(g, D, w.ch, w.x + Math.sin(s * 3 + w.ph) * 1.5, w.y + Math.cos(s * 2.6 + w.ph) * 1.5, 1, w.r); }); }); });
 /* shot out from the edge: fast, then slowing down where its group meets */ /* each chunk flies to where its group meets; the tenth makes a token */
      if (G.ph === "full" && now - G.tf > 700) { G.ph = "suck"; G.ts = now; G.toks.forEach(function (k) { k.d0 = now + Math.random() * 350; k.in = 0; }); G.n0 = G.toks.length; G.got = 0; }
      G.toks.forEach(function (k) { var L = o.lay[k.sp.k], a0 = Math.min(1, (now - k.t0) / STK.PU), z = L.z * (1 + 0.12 * Math.sin(Math.min(1, (now - k.t0) / 300) * Math.PI)), x = k.sp.x + Math.sin(s * 0.7 + k.sp.ph) * 3 * (k.sp.k + 1) / 2, y = k.sp.y + Math.cos(s * 0.6 + k.sp.ph) * 3 * (k.sp.k + 1) / 2;
        if (G.ph === "suck") { var q = Math.max(0, Math.min(1, (now - k.d0) / 900)), e = q * q * q; x += (mx - x) * e; y += (my - y) * e; z *= 1 - 0.6 * e; if (q >= 1) { if (!k.in) { k.in = 1; G.got++; G.big = 1 + 1.5 * G.got / G.n0; G.pz = [now, 300, 0.25]; } return; } var fs = function () { g.drawImage(L.cv, x - z / 2, y - z / 2, z, z); }; fs.k = k.sp.k; fore.push(fs); return; }
        var f = function () { g.drawImage(a0 < 1 ? L.pf[Math.min(8, Math.floor(a0 * 9))] : L.cv, x - z / 2, y - z / 2, z, z); }; /* each new one fuses with the soft pulse */
        f.k = k.sp.k; fore.push(f); }); /* every token in front of the big one: it stays behind them all and shows again once they have gone into it */
      var byK = function (a, b) { return a.k - b.k; }; back.sort(byK); fore.sort(byK); /* layer on layer: far ones first */ /* the far ones behind the big token, the near ones in front */
      if (G.ph === "suck" && G.got >= G.n0) { G.ph = "huge"; G.th = now; G.toks = []; } /* all inside */
      if (G.ph === "huge") { var hq = (now - G.th) / 500; size *= 1 + Math.sin(Math.min(1, hq) * Math.PI * 3) * 0.03; if (hq >= 1) { G.ph = "burst"; G.tb = now; G.shards = []; var Rb = STK.MS * G.big * 0.36; for (var i = 0; i < 46; i++) { var a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * Rb, far = Math.min(VW, VH) * (0.38 + Math.random() * 0.5);
            G.shards.push({ ch: i < 18 ? o.pool[i] : stkChunk(o, 26 + Math.random() * 30), x0: mx + Math.cos(a) * rr, y0: my + Math.sin(a) * rr * 0.85, x1: mx + Math.cos(a) * far, y1: my + Math.sin(a) * far, r: (Math.random() - 0.5) * 8 }); } if (navigator.vibrate) navigator.vibrate([20, 30, 20]); } } /* swollen: it shakes, then breaks apart */
      if (G.ph === "burst") { draw = false; var bt = now - G.tb, out = 750, hang = 250, home = 850;
        G.shards.forEach(function (h) { var x, y, sc = 1, ro; if (bt < out) { var e = 1 - Math.pow(1 - bt / out, 3); x = h.x0 + (h.x1 - h.x0) * e; y = h.y0 + (h.y1 - h.y0) * e; ro = h.r * e; } else if (bt < out + hang) { x = h.x1; y = h.y1; ro = h.r; } else { var q = Math.min(1, (bt - out - hang) / home), e2 = q * q * q; x = h.x1 + (mx - h.x1) * e2; y = h.y1 + (my - h.y1) * e2; ro = h.r * (1 - e2); sc = 1 - 0.5 * e2; }
          fore.push(function () { stkPiece(g, h.ch, x, y, sc, ro); }); }); /* the pieces shoot away, hang there a moment, then come back to the middle */
        if (bt >= out + hang + home) { G.ph = "boom"; G.tm = now; G.big = 1; G.pz = [now, 900, 0.95]; if (navigator.vibrate) navigator.vibrate(40); } } /* together again: a white boom */
      if (G.ph === "boom") { var bq = (now - G.tm) / 900; size = STK.MS * Math.max(1 / 150, bq < 0.25 ? 0.6 + 0.5 * Math.sin(bq / 0.25 * Math.PI / 2) : 1 + 0.1 * Math.cos((bq - 0.25) / 0.75 * Math.PI / 2)); if (bq >= 1.1) { stkGimEnd(o); o.t0 = now; o.n = 0; stkRoll(o); return; } }
      back.forEach(function (f) { f(); });
      if (draw) { var ay = TX_POSE[0] + Math.sin(s * 0.9) * 0.12 + tilt.y * 0.5, ax = TX_POSE[1] + Math.sin(s * 1.1) * 0.06 - tilt.x * 0.4; g.drawImage(stkBig(o, size, ay, ax, pulse), mx - size / 2, my - size / 2, size, size); }
      fore.forEach(function (f) { f(); }); top.forEach(function (f) { f(); }); stkShadow(o, draw ? size : 10, lift); }

    /* ---- Dami 12-10: Transactions keeps ONE wallet in the Portfolio Manager. The saved wallets lose the fromTx mark, so it is also found by its name; extra copies (each counted the coins again) are removed ---- */
    function txIsW(x) { return x && x.manual && (x.fromTx || x.name === "From Transactions" || x.name === "Transactions"); }
    function txWallet() { if (typeof pfWallets === "undefined") return null; var all = pfWallets.filter(txIsW); if (!all.length) return null; var keep = all[all.length - 1]; keep.fromTx = true; /* the newest one has the latest coins */
      if (all.length > 1) { for (var i = pfWallets.length - 1; i >= 0; i--) if (txIsW(pfWallets[i]) && pfWallets[i] !== keep) pfWallets.splice(i, 1); try { pfWalletsSave(); } catch (er) {} } return keep; }
    try { if (typeof pfWallets !== "undefined" && pfWallets.filter(txIsW).length > 1) { txWallet(); setTimeout(function () { try { pfLoadAll(); } catch (er) {} }, 0); } } catch (er) {} /* duplicates made before this fix: gone on the next start */
    /* ==== Dami 12-11: ONE coin picker everywhere (a search bar + the main list's rows, in the bottom popup): Add Transaction, the Transactions filter, the coin export ==== */
    /* Dami 12-20: the same picker for every list of single things (Staking assets and providers, Transactions to share, the Calendar's events, Share Individual Coins):
       o.items() = [{k, text, html, sec}] instead of coins, o.ph = search placeholder, o.lim = most picks, o.okL(n)/o.okNeed/o.allL = the buttons under a multi list, o.back = a Back button, o.kind = extra class */
    var CPK = (function () {
      var box = document.createElement("div"); box.className = "mb-cpk"; box.innerHTML = '<div class="mb-cpk-hr"><button type="button" class="gear mb-cpk-bk" hidden>\u2039 Back</button><div class="mb-cpk-h"></div></div><input id="mb-cpq" class="mb-cpq" type="search" placeholder="Search a coin" autocomplete="off" spellcheck="false" enterkeyhint="search"><div class="mb-cpk-l"></div><div class="mb-cpk-f"></div>'; park.appendChild(box);
      var q = $("#mb-cpq", box), L2 = $(".mb-cpk-l", box), F = $(".mb-cpk-f", box), BK = $(".mb-cpk-bk", box), cur = null, U = function (x) { return String(x || "").toUpperCase(); };
      function keyOf(c) { return cur.key ? cur.key(c) : U(c.symbol); }
      function offs() { if (!cur || !cur.lim) return; var full = Object.keys(cur.sel).length >= cur.lim; [].forEach.call(L2.querySelectorAll("[data-mbcp]"), function (r) { r.classList.toggle("off", full && !cur.sel[r.dataset.mbcp]); }); }
      function list() { if (!cur) return; var s2 = q.value.trim().toLowerCase();
        if (cur.items) { var h = "", sec = null, n = 0; cur.items().forEach(function (it) { if (s2 && (it.text || "").toLowerCase().indexOf(s2) < 0) return; n++;
            if (it.sec && it.sec !== sec) { h += '<div class="mb-cpk-sec">' + esc(it.sec) + '</div>'; sec = it.sec; } h += it.html; });
          L2.innerHTML = n ? '<div class="al-list">' + h + '</div>' : '<div class="mb-cpk-none">' + esc(cur.none || "Nothing found") + '</div>';
          if (cur.multi) [].forEach.call(L2.querySelectorAll("[data-mbcp]"), function (r) { r.classList.toggle("on", !!cur.sel[r.dataset.mbcp]); }); offs(); return; }
        var src = cur.coins ? cur.coins() : (coins || []).slice(0, 200);
        var l = src.filter(function (c) { return !s2 || String(c.symbol).toLowerCase().indexOf(s2) === 0 || String(c.name).toLowerCase().indexOf(s2) > -1; });
        L2.innerHTML = l.length ? assetRowsHtml(l, ["data-mbcp", keyOf], cur.multi ? function (c) { return !!cur.sel[keyOf(c)]; } : null) : '<div class="mb-cpk-none">' + (cur.none ? esc(cur.none) : (coins || []).length ? "No coin found" : "The coin list is still loading") + '</div>'; offs(); }
      function foot() { var n = Object.keys(cur.sel).length, allL = cur.allL === undefined ? "All Coins" : cur.allL; F.hidden = !cur.multi; F.classList.toggle("mb-cpk-f1", !allL);
        F.innerHTML = cur.multi ? (allL ? '<button type="button" class="gear mb-cpk-all"' + (n ? '' : ' disabled') + '>' + esc(allL) + '</button>' : '') + '<button type="button" class="gear mb-cpk-ok"' + (cur.okNeed && !n ? ' disabled' : '') + '>' + esc(cur.okL ? cur.okL(n) : n ? "Show " + n + (n === 1 ? " Coin" : " Coins") : "Done") + '</button>' : ""; }
      q.addEventListener("input", list);
      q.addEventListener("keydown", function (e) { if (e.key !== "Enter" || !cur || cur.multi) return; var f = $("[data-mbcp]", L2); if (f) { e.preventDefault(); f.click(); } });
      box.addEventListener("click", function (e) { if (!cur) return; var r = e.target.closest("[data-mbcp]");
        if (r) { var S = r.dataset.mbcp; if (cur.multi) { if (cur.sel[S]) delete cur.sel[S]; else if (!cur.lim || Object.keys(cur.sel).length < cur.lim) cur.sel[S] = 1; r.classList.toggle("on", !!cur.sel[S]); offs(); foot(); if (cur.onChange) cur.onChange(Object.keys(cur.sel)); return; } var o = cur; cur = null; q.blur(); BS.close(); o.onPick(S); return; }
        if (e.target.closest(".mb-cpk-bk")) { var ob = cur; cur = null; q.blur(); BS.close(true); ob.back(); return; }
        if (e.target.closest(".mb-cpk-all")) { cur.sel = {}; list(); foot(); if (cur.onChange) cur.onChange([]); return; }
        var okb = e.target.closest(".mb-cpk-ok"); if (okb && !okb.disabled) { var o2 = cur, ks = Object.keys(cur.sel); BS.close(); if (o2.onDone) o2.onDone(ks); } });
      function open(o) { var sel = {}; (o.sel || []).forEach(function (S) { sel[o.items || o.key ? S : U(S)] = 1; }); cur = Object.assign({}, o, { sel: sel }); $(".mb-cpk-h", box).textContent = o.title || "Pick a Coin"; BK.hidden = !o.back;
        box.className = "mb-cpk" + (o.kind ? " " + o.kind : ""); q.placeholder = o.ph || "Search a coin"; q.value = ""; if (q._qx) q._qx.hidden = true; list(); foot();
        BS.open(box, { home: park, cls: "mb-bs-cpk", max: 0.75, onClose: function () { cur = null; q.blur(); } }); $(".mb-cpk-l", box).scrollTop = 0; }
      return { open: open, el: box, is: function (k) { return !!cur && BS.is(box) && cur.kind === k; } };
    })();
    /* one row of such a list, laid out as the coin rows: left (rank or #), logo + name + small line, right value, far right muted value */
    function cpkRow(k, o) { return '<button type="button" class="al-row' + (o.cls ? " " + o.cls : "") + '" data-mbcp="' + esc(k) + '"><span class="al-n">' + (o.n || "") + '</span><span class="al-c">' + (o.logo || "") + '<span class="mb-cpk-t"><b>' + o.b + '</b>' + (o.i ? '<i>' + o.i + '</i>' : '') + '</span></span><span class="al-p">' + (o.p || "") + '</span><span class="al-m">' + (o.m || "") + '</span>' + (o.ck ? '<span class="al-ck"></span>' : '') + '</button>'; }
    /* Data Export Staking (Dami 12-20): the asset, then its provider, in this picker; the card's "Providers" button comes back here */
    if (typeof stkShareOpen === "function" && typeof stakeData !== "undefined") stkShareOpen = function (sym) { var sk = document.getElementById("sk-pk"); if (sk) sk.hidden = true;
      var st = sym && stakeData[sym], c = sym && stkCoin(sym);
      if (st && c) { CPK.open({ title: "Staking \u00b7 " + c.name, kind: "mb-cpk-pv", ph: "Search a provider", none: "No provider found", back: function () { stkShareOpen(null); },
          items: function () { return st.list.filter(function (x) { return x.apy != null; }).map(function (x) { return { k: x.name, text: x.name + " " + x.kind, html: cpkRow(x.name, { b: esc(x.name), i: esc(x.kind), p: esc(stkRateTxt(x)) }) }; }); },
          onPick: function (P) { stkShareCard(sym, P); } }); return; }
      var have = Object.keys(stakeData).filter(function (S) { return stakeData[S] && stakeData[S].list && stakeData[S].list.some(function (x) { return x.apy != null; }); });
      CPK.open({ title: "Export Staking", none: have.length ? "No coin found" : "No staking data loaded yet", coins: function () { return have.map(stkCoin).filter(Boolean); }, onPick: function (S) { stkShareOpen(S); } }); };
    /* Data Export Transactions (Dami 12-20): newest first, a search for when there are many, up to three picked, then Uncensored or Censored */
    if (typeof txPickOpen === "function" && typeof txList !== "undefined") txPickOpen = function () { var tp = document.getElementById("tx-pk"); if (tp) tp.hidden = true;
      var all = txList.slice().sort(function (a, b) { return a.t < b.t ? -1 : 1; }).map(function (t, i) { return [t, i + 1]; }).reverse();
      CPK.open({ title: "Export a Transaction", kind: "mb-cpk-tx", ph: "Search a transaction", none: txList.length ? "No transaction found" : "No transactions yet. Add them in the Transactions tab.", multi: true, lim: TX_SH_MAX, allL: null, okNeed: true,
        okL: function (n) { return "Confirm Selection" + (n ? " (" + n + ")" : ""); },
        items: function () { return all.map(function (x) { var t = x[0], w = txWhen(t.t), S = String(t.sym).toUpperCase(), c = txCoin(t.sym), ty = txTypeName(t.type), amt = (txOut(t.type) ? "\u2212" : "+") + pfAmt(+t.amt || 0) + " " + S;
          return { k: t.id, text: "#" + x[1] + " " + ty + " " + S + " " + (c && c.name || "") + " " + w.d + " " + amt, html: cpkRow(t.id, { n: "#" + x[1], logo: logoHtml(c), b: esc(ty) + " " + esc(S), i: esc(amt) + (t.usd != null ? " \u00b7 " + esc(price(+t.usd)) : ""), p: esc(w.d), ck: true }) }; }); },
        onDone: function (ids) { var ms = ids.map(function (id) { return txShareModel(txList.filter(function (x) { return x.id === id; })[0]); }).filter(Boolean); if (!ms.length) return;
          setTimeout(function () { txShareMenu(document.body, ms[0]); var m = document.getElementById("tx-share-m"); if (m) m._more = ms.slice(1); }, 60); } }); };
    /* Share Individual Coins of the Portfolio (Data Export, Portfolio Manager): the coins in this picker, all picked at first; the image keeps its own window */
    if (typeof pfCoinsOpen === "function" && typeof pfRows === "function") { var pfCoinsOpenM = pfCoinsOpen; pfCoinsOpen = function (step) { if (step === 2) return pfCoinsOpenM.apply(this, arguments);
      pfShareMenu(false); if (!pfShareOk()) return; var co = document.getElementById("pf-co"); if (co) co.hidden = true;
      var rows = pfRows(), byC = function (c) { var r = rows.filter(function (q) { return q.c === c; })[0]; return r ? r.h.sym : ""; };
      if (!pfCoinsSel) { pfCoinsSel = {}; rows.forEach(function (r) { pfCoinsSel[r.h.sym] = 1; }); }
      CPK.open({ title: "Share Individual Coins", kind: "mb-cpk-pf", multi: true, allL: null, okNeed: true, sel: Object.keys(pfCoinsSel), key: byC, none: "No coin found",
        coins: function () { return rows.map(function (r) { return r.c; }); }, okL: function () { return "Show Image"; },
        onChange: function (a) { pfCoinsSel = {}; a.forEach(function (S) { pfCoinsSel[S] = 1; }); },
        onDone: function (a) { pfCoinsSel = {}; a.forEach(function (S) { pfCoinsSel[S] = 1; }); setTimeout(function () { pfCoinsOpenM(2); }, 60); } }); }; }
    if (typeof txCpSet === "function") document.addEventListener("click", function (e) { var v = e.target.closest && e.target.closest("#tx-ov .tx-cpv"); if (!v) return; e.stopImmediatePropagation(); e.preventDefault(); var cp = v.closest(".tx-cp"), lb = cp.closest(".tx-f"), sp = lb && $("span", lb);
      CPK.open({ title: sp ? sp.textContent : "Coin", onPick: function (S) { txCpSet(cp, S); } }); }, true); /* Add Transaction: the coin fields open the picker */
    if (typeof asOpen === "function") { var asOpenM = asOpen; asOpen = function (step) { if (step === 2) return asOpenM.apply(this, arguments); var ov = document.getElementById("as-sh"); if (ov) ov.hidden = true; /* the coin export: pick the coin in the picker, then straight to its export */
      CPK.open({ title: "Export a Coin", onPick: function (S) { var c = (coins || []).filter(function (x) { return String(x.symbol).toUpperCase() === S; })[0]; if (!c) return; asC = c; asR = "today"; asOpenM(2); var bx = $("#as-sh .pf-sh-box"); if (bx) bx.classList.add("mb-nob"); } }); }; }

    /* ---- the Transactions filter (Dami 12-11): a bottom popup, full-width buttons, the types and Sort By Coin (the picker, only the coins in your transactions) ---- */
    if (typeof txPanelRender === "function") (function () {
      var sel = {}, fb = document.createElement("div"), pb = document.createElement("div"), plOpen = null, plEdit = null; fb.className = "mb-txf"; pb.className = "mb-txf mb-txpl"; park.appendChild(fb); park.appendChild(pb);
      var U = function (x) { return String(x || "").toUpperCase(); }, tyOn = function () { return Object.keys(txF.ty).filter(function (k) { return txF.ty[k]; }); };
      var CAR = '<span class="tx-car" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>';
      function fDraw() { var cs = Object.keys(sel), n = tyOn().length + (cs.length ? 1 : 0);
        fb.innerHTML = '<div class="mb-txf-h">Transaction Type</div><div class="mb-txf-g">' + TX_TYPES.map(function (q) { return '<button type="button" class="mb-txf-b' + (txF.ty[q[0]] ? ' on' : '') + '" data-mbtxft="' + q[0] + '">' + q[1] + '</button>'; }).join("") + '</div>' +
          '<div class="mb-txf-h">Coins</div><button type="button" class="mb-txf-b mb-txf-coin' + (cs.length ? ' on' : '') + '" data-mbtxfc="1"><span>Sort By Coin</span><i>' + (cs.length ? esc(cs.length > 4 ? cs.length + " coins" : cs.join(", ")) : "All coins") + '</i></button>' +
          '<button type="button" class="gear mb-txf-clr" data-mbtxfclr="1"' + (n ? '' : ' disabled') + '>Reset Filter</button>'; }
      function planOn(P) { return !P.off && (!P.until || Date.parse(P.until + "T23:59:59") > Date.now()); }
      var D = function (d) { return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); };
      function pDraw() { var A = txPlans.filter(planOn), E = txPlans.filter(function (P) { return !planOn(P); });
        var item = function (P) { var S = U(P.sym), c = txCoin(P.sym), mine = txList.filter(function (t) { return t.plan === P.id; }), spent = mine.reduce(function (a, t) { return a + (+t.usd || 0); }, 0), got = mine.reduce(function (a, t) { return a + (+t.amt || 0); }, 0), open = plOpen === P.id;
          var st = new Date(P.t), en = P.off ? new Date(P.off) : P.until ? new Date(P.until + "T12:00") : null, dd = en ? Math.max(0, Math.round((en - st) / 864e5)) : null;
          var row = function (k, v) { return v == null || v === "" ? "" : '<span>' + k + '</span><b>' + v + '</b>'; };
          var det = !open ? "" : '<div class="mb-pl-d"><div class="tx-dg">' + row("Coin", esc(c.name) + " (" + esc(S) + ")") + row("Each buy", price(+P.usd)) + row("Buy frequency", "Every " + TXP_F[P.freq]) + row("Started", D(st)) +
            row("Ends", en ? D(en) + (P.off ? " (stopped)" : "") : "No end date") + row("Runs", en ? dd + (dd === 1 ? " day" : " days") : "Until you end it") + row("Buys so far", String(mine.length)) + row("Spent so far", price(spent)) + row("Coins so far", got ? pfAmt(got) + " " + esc(S) : "") + row("Exchange or wallet", esc(P.ex || "")) + row("Fee per buy", P.fusd ? price(+P.fusd) : "") + '</div>' +
            (plEdit === P.id ? '<label class="tx-f mb-pl-until"><span>Ends</span><input type="date" data-mbplu="1" value="' + esc(P.until || "") + '"></label><div class="mb-pl-note">The plan buys up to this day. Leave it empty for no end date.</div><div class="tx-da"><button class="gear" type="button" data-mbpla="cancel">Cancel</button><button class="gear tx-save" type="button" data-mbpla="save">Save</button></div>'
              : '<div class="tx-da"><button class="gear" type="button" data-mbpla="edit">Edit</button><button class="gear" type="button" data-mbpla="del">Delete</button></div>') + '</div>';
          return '<div class="mb-pl' + (open ? ' open' : '') + '" data-mbpl="' + esc(P.id) + '"><div class="mb-pl-h" data-mbpla="tog" role="button" tabindex="0" aria-expanded="' + open + '">' + logoHtml(c) + '<span class="mb-pl-t"><b>' + price(+P.usd) + ' of ' + esc(S) + '</b><i>Every ' + TXP_F[P.freq] + ' · since ' + D(st) + '</i></span>' +
            '<button type="button" class="tx-rs" data-mbpla="share" title="Share" aria-label="Share">' + PF_SHARE_IC + '</button>' + CAR + '</div>' + det + '</div>'; };
        pb.innerHTML = '<div class="mb-txf-h">Active Purchasing Plans</div>' + (A.length ? A.map(item).join("") : '<div class="mb-cpk-none">No active plan.</div>') + (E.length ? '<div class="mb-txf-h">Ended</div>' + E.map(item).join("") : ""); }
      var PR0 = txPanelRender; txPanelRender = function () { txFOpen = false; txF.coin = ""; txF.sort = "new"; PR0.apply(this, arguments); var p = document.getElementById("tx-panel"); if (!p) return; var cs = Object.keys(sel);
        if (cs.length) { var vis = 0; $$(".tx-r[data-id]", p).forEach(function (r) { var x = txList.filter(function (q) { return q.id === r.dataset.id; })[0], ok = !!x && !!sel[U(x.sym)]; r.style.display = ok ? "" : "none"; if (ok) vis++; });
          var cn = $(".tx-ph > span", p); if (cn) cn.textContent = (vis !== txList.length ? vis + " of " : "") + txList.length; if (!vis && !$(".tx-none", p)) { var tl = $(".tx-list", p); if (tl) tl.insertAdjacentHTML("beforeend", '<div class="tx-none">No transaction matches the filter.</div>'); } }
        var fbt = $("[data-txfbtn]", p); if (fbt) { var k = tyOn().length + (cs.length ? 1 : 0); fbt.classList.toggle("on", !!k); var ii = $("i", fbt); if (ii) ii.textContent = k || ""; }
        var pl = $(".tx-plans", p); if (pl) { var na = txPlans.filter(planOn).length; pl.outerHTML = '<button type="button" class="gear mb-txplb" data-mbtxpl="1">Show Active Purchasing Plans<i>' + na + '</i></button>'; }
        if (BS.is(fb)) fDraw(); if (BS.is(pb)) pDraw(); };
      document.addEventListener("click", function (e) { var t = e.target; if (!t.closest) return;
        if (t.closest("#tx-panel [data-txfbtn]")) { e.stopImmediatePropagation(); fDraw(); BS.open(fb, { home: park, cls: "mb-bs-txf", btn: t.closest("[data-txfbtn]") }); return; }
        if (t.closest("#tx-panel [data-mbtxpl]")) { e.stopImmediatePropagation(); plOpen = plEdit = null; pDraw(); BS.open(pb, { home: park, cls: "mb-bs-txf", max: 0.75 }); return; }
        var ft = t.closest(".mb-txf [data-mbtxft]"); if (ft) { var k = ft.dataset.mbtxft; txF.ty[k] = !txF.ty[k]; txPanelRender(); return; }
        if (t.closest(".mb-txf [data-mbtxfclr]")) { txF.ty = {}; sel = {}; txPanelRender(); return; }
        if (t.closest(".mb-txf [data-mbtxfc]")) { var have = {}; txList.forEach(function (x) { have[U(x.sym)] = 1; });
          CPK.open({ title: "Sort By Coin", multi: true, sel: Object.keys(sel), coins: function () { return Object.keys(have).map(function (S) { return txCoin(S); }); }, onChange: function (a) { sel = {}; a.forEach(function (S) { sel[S] = 1; }); txPanelRender(); }, onDone: function () { setTimeout(function () { fDraw(); BS.open(fb, { home: park, cls: "mb-bs-txf" }); }, 60); } }); return; }
        var pa = t.closest(".mb-txpl [data-mbpla]"); if (!pa) return; var P = txPlans.filter(function (q) { return q.id === pa.closest("[data-mbpl]").dataset.mbpl; })[0]; if (!P) return; var A = pa.dataset.mbpla;
        if (A === "share") { e.stopPropagation(); txShareMenu(pa, txPlanModel(P)); return; }
        if (A === "tog") { plOpen = plOpen === P.id ? null : P.id; plEdit = null; pDraw(); return; }
        if (A === "edit") { plEdit = P.id; pDraw(); return; } if (A === "cancel") { plEdit = null; pDraw(); return; }
        if (A === "save") { var iu = $("[data-mbplu]", pb), v = iu ? iu.value : ""; P.until = v || ""; if (P.off && (!v || Date.parse(v + "T23:59:59") > Date.now())) delete P.off; txPlansSave(); plEdit = null; try { txRunPlans(); } catch (er) {} txPanelRender(); return; }
        if (A === "del") { BS.close(); var pid = P.id, nb = txList.filter(function (q) { return q.plan === pid; }).length;
          txConfirm("Delete Purchasing Plan", "The plan of " + price(P.usd) + " of " + esc(P.sym) + " every " + TXP_F[P.freq] + " stops and is deleted.", nb ? '<label class="tx-cfx"><input type="checkbox" data-cfx> Also delete the ' + nb + (nb === 1 ? " buy" : " buys") + ' it added</label>' : "", function (all) {
            if (all) txList = txList.filter(function (q) { return q.plan !== pid; }); txPlans = txPlans.filter(function (q) { return q.id !== pid; }); txPlansSave(); txSave(); txPanelRender(); }); } }, true);
      document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#tx-share-m [data-shm]") && BS.is(pb)) BS.close(); }); /* the export window takes over from the plans popup */
      try { txPanelRender(); } catch (er) {}
    })();
    if (typeof TX_TYPES !== "undefined") { var TXO = ["buy", "swap", "sell", "transfer", "plan"]; TX_TYPES.sort(function (a, b) { return TXO.indexOf(a[0]) - TXO.indexOf(b[0]); }); } /* Transfer in line 1, Purchasing Plan alone and last in line 2 */
    /* the Transactions tab: Add Transaction and "Move Data to Portfolio Manager" on top; the window to add one slides up from the bottom */
    (function () { var pb = document.getElementById("portfolio-container"); if (!pb || typeof txList === "undefined") return;
      function bar() { if (!H.classList.contains("mb-txtab")) return; var card = $(".pf-card", pb), tp = document.getElementById("tx-panel"); if (!card || !tp) return;
        var b = $(".mb-txbar", card); if (!b) { card.insertAdjacentHTML("afterbegin", '<div class="mb-txbar"><button type="button" class="gear mb-txadd">+ Add Transaction</button><button type="button" class="gear mb-txmove">Move Data to Portfolio Manager</button></div><div class="pf-msg mb-txnone">No transactions yet. Add your first one above.</div>'); b = $(".mb-txbar", card); }
        $(".mb-txmove", card).disabled = !txList.length; $(".mb-txnone", card).hidden = !!(txList.length || (typeof txPlans !== "undefined" && txPlans.length)); }
      new MutationObserver(bar).observe(pb, { childList: true, subtree: true }); new MutationObserver(bar).observe(H, { attributes: true, attributeFilter: ["class"] });
      /* the Add window slides up once, in the same frame it is drawn: no flash of it before the slide (Dami 12-11) */
      var txOpenM = txOpen; txOpen = function () { var r = txOpenM.apply(this, arguments), ov = document.getElementById("tx-ov"); if (ov && !ov.hidden) { ov.classList.remove("mb-up"); void ov.offsetWidth; ov.classList.add("mb-up"); clearTimeout(ov._upT); ov._upT = setTimeout(function () { ov.classList.remove("mb-up"); }, 500); } return r; };
      document.addEventListener("click", function (e) { var t = e.target;
        if (t && t.id === "tx-ov") { e.stopImmediatePropagation(); return; } /* a tap beside the window does not close it: only X or Cancel */
        if (t.closest(".mb-txadd")) { var o = document.getElementById("pf-tx-open"); if (o) { o.click(); } t.closest(".mb-txadd").blur(); return; }
        if (t.closest(".mb-txmove")) txToWallet(t.closest(".mb-txmove")); }, true);
      function slideLeft(fn) { /* the Portfolio Manager sits left of Transactions: the page moves out to the right and the Manager comes in from the left */
        var el = document.getElementById("portfolio-container"), ttl = document.getElementById("mb-tsub"), els = [el, ttl].filter(Boolean), E1 = "cubic-bezier(.55,0,1,.45)", E2 = "cubic-bezier(.22,1,.36,1)";
        els.forEach(function (x) { x.style.transition = "transform .26s " + E1 + ", opacity .26s"; x.style.transform = "translateX(" + (x === el ? 60 : 40) + "%)"; x.style.opacity = "0"; });
        setTimeout(function () { els.forEach(function (x) { x.style.transition = "none"; x.style.transform = "translateX(-" + (x === el ? 60 : 40) + "%)"; }); fn(); requestAnimationFrame(function () { requestAnimationFrame(function () { els.forEach(function (x) { x.style.transform = "translateX(-" + (x === el ? 60 : 40) + "%)"; void x.offsetWidth; x.style.transition = "transform .46s " + E2 + ", opacity .34s"; x.style.transform = ""; x.style.opacity = ""; setTimeout(function () { x.style.transition = ""; }, 480); }); }); }); }, 260); }
      function txToWallet(btn) { /* every transaction, added up: what you hold of each coin now and what it cost you on average */
        var q = {}, c = {}, U = function (x) { return String(x || "").toUpperCase(); }, sub = function (S, n) { if (!q[S]) return; var f = Math.min(1, n / q[S]); c[S] = (c[S] || 0) * (1 - f); q[S] = Math.max(0, q[S] - n); };
        txList.slice().sort(function (a, b) { return a.t < b.t ? -1 : 1; }).forEach(function (t) { var S = U(t.sym), amt = +t.amt || 0, usd = t.usd != null ? +t.usd : amt * (+t.px || 0);
          if (t.type === "buy" || t.type === "plan") { q[S] = (q[S] || 0) + amt; c[S] = (c[S] || 0) + usd; }
          else if (t.type === "sell") sub(S, amt);
          else if (t.type === "swap") { if (t.psym) sub(U(t.psym), +t.pamt || 0); q[S] = (q[S] || 0) + amt; c[S] = (c[S] || 0) + usd; } }); /* transfers only move coins between your wallets */
        var syms = Object.keys(q).filter(function (S) { return q[S] > 1e-12; }); if (!syms.length) { btn.textContent = "Nothing left to move"; setTimeout(function () { btn.textContent = "Move Data to Portfolio Manager"; }, 1800); return; }
        var w = txWallet(); if (!w) { w = { manual: true, fromTx: true, id: "m" + Date.now(), def: pfNextManual(), name: "From Transactions", on: true, holdings: [] }; pfWallets.push(w); } if (w.name === "Transactions") w.name = "From Transactions";
        w.on = true; w.holdings = syms.map(function (S) { return { sym: S, amount: +q[S].toPrecision(10), chains: [] }; }); pfWalletsSave();
        var k = pfKey(); pfAvg[k] = pfAvg[k] || {}; syms.forEach(function (S) { if (!pfStable(S) && c[S] > 0) pfAvg[k][S] = +(c[S] / q[S]).toPrecision(8); }); pfSaveAvg();
        try { pfLoadAll(); } catch (er) {} btn.textContent = "Move Data to Portfolio Manager";
        var pt = (typeof TABS !== "undefined" ? TABS : []).filter(function (x) { return x.btn && x.btn.id === "pf-btn"; })[0]; if (!pt) return; slideLeft(function () { H.classList.remove("mb-txtab"); var pj = TABS.indexOf(pt); if (pj > -1 && window.CoinAtlasMobile && window.CoinAtlasMobile.page) window.CoinAtlasMobile.page(pj < L ? pj : pj + 1); tabEnter(pt); }); /* X then lands on the Portfolio Manager preview */ /* straight to the Portfolio Manager, on the new wallet */
        var k2 = -2; (function find() { var el = $$("#portfolio-container *").filter(function (n) { return !n.children.length && n.textContent.trim() === w.name && n.offsetParent; })[0];
          if (!el || k2 < 0) { if (++k2 < 30) setTimeout(find, 150); return; } var row = el.closest(".pf-row, .pf-wl-row, .pf-wallet, li, tr") || el; row.scrollIntoView({ block: "center", behavior: "smooth" }); row.classList.add("mb-hl"); setTimeout(function () { row.classList.add("mb-hlo"); }, 1200); setTimeout(function () { row.classList.remove("mb-hl", "mb-hlo"); }, 2400); })(); }
    })();

    /* TOTAL 200: one big coin that slowly grows and shrinks. Held: a coinflip. Big, it is heavy: on landing the screen shakes and a little dust flies up. Small, it is so light it spins three times as long */
    var t2S = null;
    function t2Scene(el) { if (t2S) return t2S; var st = $(".mb-t2", el); if (!st || typeof t2Tex !== "function") return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st), S0 = 230; cv.width = cv.height = Math.round(S0 * D); cv.style.width = cv.style.height = S0 + "px";
      t2S = { el: el, st: st, cv: cv, sh: $(".mb-dsh", st), dust: $(".mb-dust", st), S0: S0, T: t2Tex(), face: 0, flip: null, sc: 1, ph: Math.random() * 6 }; return t2S; }
    function t2Anim(now, el) { var o = t2Scene(el); if (!o) return; var s = now / 1000, f = o.flip, lift = 0, spin = 0;
      var dt = Math.min(0.05, (now - (o.last || now)) / 1000); o.last = now; if (!f) { o.ts = (o.ts || 0) + dt; o.sc = 0.42 + 0.92 * (0.5 + 0.5 * Math.sin(o.ts * 0.5 + o.ph)); } /* grows and shrinks, slowly; it holds its size while in the air */
      if (f) { var p = Math.min(1, (now - f.t0) / f.dur), ez = 1 - Math.pow(1 - p, 3); spin = f.from + (f.to - f.from) * ez; lift = Math.sin(p * Math.PI) * f.hi;
        if (p >= 1) { o.flip = null; spin = o.face * Math.PI; if (f.big) t2Land(o); } }
      var z = o.S0 * o.sc, cx = 170, cy = 175; o.cv.style.transform = "translate(" + (cx - o.S0 / 2 + tilt.y * 8).toFixed(1) + "px," + (cy - o.S0 / 2 - lift + tilt.x * 6).toFixed(1) + "px) scale(" + o.sc.toFixed(3) + ")";
      var sw = z * 0.72 * (1 - Math.min(0.6, lift / 260)); o.sh.style.width = sw.toFixed(1) + "px"; o.sh.style.opacity = (0.75 - Math.min(0.5, lift / 300)).toFixed(2); o.sh.style.transform = "translate(" + (cx - sw / 2).toFixed(1) + "px," + (cy + z * 0.42 + 10).toFixed(1) + "px)";
      var ay = TX_POSE[0] + (f ? spin : o.face * Math.PI) + Math.sin(s * 0.8 + o.ph) * 0.08 * (f ? 0 : 1) + tilt.y * 0.5, ax = TX_POSE[1] + Math.sin(s * 1.1 + o.ph) * 0.05 - tilt.x * 0.4;
      var g = o.cv.getContext("2d"); g.clearRect(0, 0, o.cv.width, o.cv.height); txDrawCoin(g, o.cv.width, 56, o.T, ay, ax); }
    function t2Flip(q) { var o = t2S; if (!o || o.flip) return; var tails = Math.random() < 0.5, big = o.sc >= 1, small = o.sc <= 0.7, turns = big ? 2 + Math.floor(Math.random() * 2) : (4 + Math.floor(Math.random() * 2)) * (small ? 3 : 1), dur = small ? 3600 : big ? 1000 : 2000; /* the big coin is heavy: short and low */
      o.flip = { t0: performance.now(), dur: dur, from: o.face * Math.PI, to: turns * 2 * Math.PI + (tails ? Math.PI : 0), hi: small ? 170 : big ? 55 : 120, big: big }; o.face = tails ? 1 : 0;
      if (q && q.quiet) return; if (navigator.vibrate) navigator.vibrate([10, 40, 10]); var r = o.el.getBoundingClientRect(), st = o.st.getBoundingClientRect(); flipToast(tails, dur - 50, Math.max(r.top + 30, st.top + 175 - o.S0 * o.sc / 2 - 26)); } /* the toast sits above the coin, never on it */
    function t2Land(o) { var tp = o.el; tp.classList.remove("mb-shake"); void tp.offsetWidth; tp.classList.add("mb-shake"); setTimeout(function () { tp.classList.remove("mb-shake"); }, 520); if (navigator.vibrate) navigator.vibrate(45); /* the impact */
      var z = o.S0 * o.sc, y = 175 + z * 0.42 + 14; o.dust.innerHTML = ""; for (var k = 0; k < 18; k++) { var d = document.createElement("i"), side = k % 2 ? 1 : -1, dx = side * (z * 0.25 + Math.random() * z * 0.45), dy = -(8 + Math.random() * 34), r = 3 + Math.random() * 6;
        d.style.cssText = "left:" + (170 + side * z * 0.18 + (Math.random() - 0.5) * 20).toFixed(1) + "px;top:" + y.toFixed(1) + "px;width:" + r.toFixed(1) + "px;height:" + r.toFixed(1) + "px;--dx:" + dx.toFixed(1) + "px;--dy:" + dy.toFixed(1) + "px;animation-delay:" + (Math.random() * 60).toFixed(0) + "ms"; o.dust.appendChild(d); }
      setTimeout(function () { o.dust.innerHTML = ""; }, 1300); }
    /* Bitcoin Network (Dami 12-18): a press at the top in the middle, a conveyor belt across the middle of the screen, a little downhill from left to right.
       The belt brings grey cubes; under the press it stops, the press slams down and the cube turns into a Bitcoin block (a random one of all blocks mined so far), then the belt carries it off.
       Held: the machine runs faster and faster, then one glowing orange cube comes. The press hits it hard and out comes a block from Bitcoin's history with the message it carries,
       as the Calendar's days in history do. Every message below was read from the block itself (coinbase or OP_RETURN, via mempool.space) */
    var BNEV = [[0, "2009-01-03", "The Genesis Block", "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks", "Satoshi Nakamoto mines the first block and leaves a newspaper headline in it: proof of the date, and a hint at why Bitcoin was made."],
      [1, "2009-01-09", "Block 1", "", "Six days after the Genesis Block the chain moves on. Its 50 BTC are the first coins that can ever be spent: the Genesis reward never could."],
      [170, "2009-01-12", "The first transaction", "", "Satoshi sends 10 BTC to Hal Finney, the first payment from one person to another."],
      [32256, "2009-12-30", "Harder for the first time", "", "The difficulty rises for the first time. More people are mining now."],
      [57043, "2010-05-22", "Bitcoin Pizza Day", "", "Laszlo Hanyecz pays 10,000 BTC for two pizzas, the first time bitcoin buys something real."],
      [74638, "2010-08-15", "184 billion BTC", "", "A bug lets one transaction create 184 billion bitcoin. Within hours a fix and a new chain undo it."],
      [91842, "2010-11-14", "The same coinbase twice", "", "This block's reward is an exact copy of block 91,812's. Only one of the two can ever be spent, and Bitcoin later added a rule (BIP 30) so it cannot happen again."],
      [100000, "2010-12-29", "Block 100,000", "", "The chain reaches six figures, not two years after the Genesis Block."],
      [140676, "2011-08-12", "Forgiveness", "I forgive all who have injured me, and ask pardon of all whom I have injured.", "The Eligius pool writes prayers into its blocks that summer, a line at a time."],
      [141055, "2011-08-15", "A prayer in the blocks", "... we humbly pray, and do Thou, O Prince of the Heavenly Host, ...", "Eligius again, a few hundred blocks later: a prayer to the archangel Michael."],
      [141640, "2011-08-19", "The Lord's Prayer in Latin", "... debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo.", "Eligius again: \"and lead us not into temptation, but deliver us from evil\", in Latin."],
      [197971, "2012-09-09", "The game master", "EclipseMC: Roll 1D2 For Save", "The EclipseMC pool signs its blocks like a tabletop game master."],
      [199603, "2012-09-20", "Hi!", "kobaja says hi xD", "A miner just says hi. Forever."],
      [206957, "2012-11-08", "A Ponzi called out", "eco@PIRATE SUCKS", "A miner's verdict on \"Pirate\", the man behind Bitcoin Savings & Trust, a Ponzi scheme that collapsed that summer."],
      [210000, "2012-11-28", "The first Halving", "/P2SH/ /slush/", "Mined by Slush Pool: the reward drops from 50 to 25 BTC."],
      [225430, "2013-03-11", "The accidental fork", "/P2SH/ /stratumPool/", "This large block was valid for new nodes and invalid for older ones, so the chain split. Miners went back to the old chain within hours."],
      [227931, "2013-03-25", "Blocks learn their height", "CoinLab /P2SH/", "From here on every block must write its own height into its coinbase (BIP 34)."],
      [250000, "2013-08-03", "Block 250,000", "", "A quarter of a million blocks."],
      [267132, "2013-10-31", "A dedication", "For Pierce and Paul", "A dedication a miner wrote into block after block that autumn."],
      [282851, "2014-01-28", "Another dedication", "For Aime, Izzy & Jack", "Another miner's dedication, kept on the chain for good."],
      [323083, "2014-09-29", "A miner's motto", "NOTHING BIG CAME OUT OF SOMETHING SMALL", "One of the mottos a miner put into its blocks in 2014 and 2015."],
      [336106, "2014-12-27", "Morpheus says hello", "Welcome to the real world.", "Morpheus, The Matrix. Miners of the time loved the film."],
      [336119, "2014-12-27", "Sweat memories", "...BUT SWEAT MEMORIES REMAIN", "A BitFury block, thirteen blocks after the one above."],
      [336472, "2014-12-29", "Good advice", "SMILE TO LIFE AND LIFE WILL SMILE BACK AT YOU", "BitFury's good advice, two days before New Year."],
      [338428, "2015-01-11", "No spoon", "The truth is that there is no spoon", "The Matrix again, word for word."],
      [339029, "2015-01-15", "Morpheus again", "Time is always against us.", "Morpheus once more, from The Matrix Reloaded."],
      [339485, "2015-01-18", "What is the Banking?", "What is the Banking? Control.", "BitFury rewrites a line of The Matrix: \"What is the Matrix? Control.\""],
      [339932, "2015-01-21", "Wake up, Neo", "Follow the white rabbit.", "A BitFury block, and the first message Neo gets in The Matrix."],
      [350849, "2015-04-05", "Another motto", "HE WHO IS GIVEN EVERYTHING HAS NOTHING", "One more of the mottos of 2015."],
      [363725, "2015-07-04", "BIP 66 and a fork", "Mined by AntPool bj5", "Stricter signatures become the rule. Hours later some miners build on an invalid block without checking it, and the chain forks for a while."],
      [364901, "2015-07-11", "Off to Pluto", "New Horizons is 3121482 km to Pluto.", "F2Pool counts down the kilometres as NASA's probe nears Pluto."],
      [388381, "2015-12-14", "CHECKLOCKTIMEVERIFY", "/BIP100/ /BTCC/", "Coins can now be locked until a set time (BIP 65). In the coinbase: a vote in the block size debate."],
      [396062, "2016-02-01", "Amelie was born", "Amelie was born, love Uliasha", "A birth announcement, kept on the chain for good."],
      [408218, "2016-04-20", "The block size war", "BW Support 8M", "The block size war: pools write their side into every block. BW Pool wants 8 MB."],
      [419328, "2016-07-04", "Relative timelocks", "/Kano /BEBOP/", "CSV activates (BIP 68, 112, 113), one of the bricks of the Lightning Network."],
      [420000, "2016-07-09", "The second Halving", "Chandler Guo loves YangYang Jin.", "The reward drops from 25 to 12.5 BTC, and the miner leaves a love note in the block."],
      [457336, "2017-03-15", "Pi Day", "3.1415926535898...", "The 1Hash pool writes Pi into a block, a day after Pi Day."],
      [478558, "2017-08-01", "The last block together", "/BTC.COM/NYA/", "The last block Bitcoin and Bitcoin Cash share. The next one splits them. NYA: the New York Agreement."],
      [481824, "2017-08-24", "SegWit activates", "/BTCC/ Support /NYA/", "Segregated Witness is live, after two years of the block size war."],
      [500000, "2017-12-18", "Block 500,000", "/BTC.COM/", "Half a million blocks, one day after the 2017 top near $20,000."],
      [501726, "2017-12-30", "The block that paid nothing", "", "Its miner claimed no reward at all: 12.5 BTC that will never exist."],
      [629999, "2020-05-11", "The Fed in the blockchain", "NYTimes 09/Apr/2020 With $2.3T Injection, Fed's Plan Far Exceeds 2008 Rescue", "F2Pool answers the Genesis Block, eleven years later, in the last block before the third Halving."],
      [630000, "2020-05-11", "The third Halving", "Mined by AntPool119", "The reward drops from 12.5 to 6.25 BTC."],
      [666666, "2021-01-18", "Block 666,666", "Do not be overcome by evil, but overcome evil with good - Romans 12:21", "Someone made sure the devil's number carries a verse from the Bible."],
      [709632, "2021-11-14", "Taproot", "/F2Pool/", "Taproot activates, the biggest upgrade since SegWit."],
      [767430, "2022-12-14", "The first Inscription", "Foundry USA Pool #dropgold", "Inscription 0 of the Ordinals is written into this block: pictures on Bitcoin begin."],
      [774628, "2023-02-01", "The 4 MB block", "Powered by Luxor Tech", "Taproot Wizards fill almost a whole block, 3.96 MB, with a single picture."],
      [818087, "2023-11-23", "The expensive mistake", "Mined by AntPool959", "Paxos pays a fee of nearly 20 BTC by mistake; this block's fees come to 85 BTC."],
      [840000, "2024-04-20", "The fourth Halving", "/ViaBTC/Mined by buzz120/", "Runes launch with the Halving: 37.6 BTC in fees, more than the 3.125 BTC reward twelve times over."],
      [900000, "2025-06-06", "Block 900,000", "/ViaBTC/Mined by ndv1/", "Nine hundred thousand blocks."]];
    var bnS = null, BN = { W: 420, H: 700, OX: 40, OY: 380, PX: 170, BY: 64, SL: 0, SP: 205, CZ: 40, BZ: 58, BD: 10, P: 3200, MV: 400, DN: 1100, HIT: 1300, HOLD: 110, UP: 2000, RH: 118, DY: 90, HP: 260, HN: 7 }; /* RH: how high the press head rests over the belt */
    function bnCu() { return document.documentElement.style.getPropertyValue("--mbcu").trim() || "#c9a45c"; } /* the UI colour: copper, silver or quartz */
    function bnY(x) { return BN.BY + (x - BN.PX) * BN.SL; } /* the belt: straight (Dami 12-20: the slope looked crooked) */
    function bnTip() { return 925000 + Math.max(0, Math.floor((Date.now() - Date.UTC(2025, 10, 24, 13, 48)) / 600000)); } /* about how many blocks there are now, without asking the network: one every ten minutes since block 925,000 */
    function bnScene(el) { if (bnS) return bnS; var st = $(".mb-bn", el); if (!st) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st); cv.width = Math.round(BN.W * D); cv.height = Math.round(BN.H * D);
      var dt = document.createElement("canvas"); dt.width = dt.height = 4; var dg = dt.getContext("2d"); dg.fillStyle = "rgba(255,255,255,.13)"; dg.beginPath(); dg.arc(2, 2, 0.9, 0, 7); dg.fill(); /* the dots on the blocks of the tab */
      bnS = { el: el, st: st, cv: cv, D: D, dot: cv.getContext("2d").createPattern(dt, "repeat"), m: 0, last: 0, seen: 0, L: 1e9, seed: Math.random() * 1000, parts: [], hit: -1, shk: null, gim: null, spec: null }; return bnS; }
    function bnRnd(o, j) { var x = Math.sin(((((j % o.L) + o.L) % o.L) + o.seed) * 12.9898) * 43758.5453; return x - Math.floor(x); }
    function bnIO(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
    function bnBox(g, o, w, h, d, c, txt, tc, glow) { /* a block as in the tab: the face, its top and its right side with the dots, drawn from its foot (0,0) */
      if (glow) { g.save(); g.shadowColor = glow; g.shadowBlur = 26; g.fillStyle = c[0]; g.fillRect(-w / 2, -h, w, h); g.restore(); }
      [[c[1], [[-w / 2, -h], [-w / 2 + d, -h - d], [w / 2 + d, -h - d], [w / 2, -h]]], [c[2], [[w / 2, -h], [w / 2 + d, -h - d], [w / 2 + d, -d], [w / 2, 0]]], [c[0], [[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]]]].forEach(function (f) {
        g.beginPath(); f[1].forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = f[0]; g.fill(); g.fillStyle = o.dot; g.fill(); });
      if (txt && h > 20) { g.fillStyle = tc || "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; var fs = Math.min(12, w / (txt.length * 0.62)); g.font = "700 " + fs.toFixed(1) + "px Inter, Arial, sans-serif"; g.fillText(txt, 0, -h / 2 + 1); } }
    var BNC = { cube: ["#55524d", "#7a766f", "#393733"], blk: ["#2f6fb3", "#3d90e9", "#204b7a"], gold: ["#c9971c", "#f2c94c", "#8a6410"], hot: ["#e8851a", "#ffb04d", "#a35a0c"] };
    function bnItem(g, o, x, it, now) { var y = bnY(x), a = Math.atan(BN.SL); g.save(); g.translate(x, y); g.rotate(a);
      if (it.k === "cube") bnBox(g, o, BN.CZ * it.sx, BN.CZ * it.sy, BN.BD * 0.8, it.mix ? bnMix(it.mix) : BNC.cube, "", "", it.mix ? "rgba(247," + (147 + 60 * it.mix | 0) + ",26," + (0.3 + 0.5 * it.mix).toFixed(2) + ")" : null);
      else { var gd = it.gold, w = BN.BZ * it.s, h = BN.BZ * it.s * it.sy; bnBox(g, o, w, h, BN.BD * it.s, gd ? BNC.gold : BNC.blk, it.h.toLocaleString("en-US"), gd ? "#fff8e1" : "#fff", gd ? "rgba(245,200,66,.5)" : null);
        if (it.fl > 0) { g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,255,255," + (it.fl * 0.8).toFixed(3) + ")"; g.fillRect(-w / 2, -h, w, h); g.globalCompositeOperation = "source-over"; } } /* just pressed: it glows white and fades to blue */
      g.restore(); }
    function bnPress(g, yH, k, lc) { var X = BN.PX, a = Math.atan(BN.SL); /* the frame, its cylinder, the rod and the head; yH = the bottom of the head */
      var st = function (x0, x1, c0, c1, c2) { var gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, c0); gr.addColorStop(0.45, c1); gr.addColorStop(1, c2); return gr; };
      g.fillStyle = st(X - 34, X + 34, "#2c2c2e", "#4b4b4f", "#242426"); g.fillRect(X - 30, -156, 60, 46); /* the cylinder */
      g.fillStyle = "#1c1c1e"; g.fillRect(X - 34, -112, 68, 7);
      g.fillStyle = st(X - 11, X + 11, "#77797e", "#e6e8ec", "#5d5f63"); g.fillRect(X - 10, -105, 20, Math.max(0, yH - 30 + 105)); /* the chrome rod */
      g.save(); g.translate(X, yH); g.rotate(a); g.fillStyle = st(-48, 48, "#3a3a3d", "#5e5e63", "#2c2c2f"); g.beginPath(); g.roundRect ? g.roundRect(-48, -32, 96, 26, 4) : g.rect(-48, -32, 96, 26); g.fill();
      g.fillStyle = lc; g.fillRect(-48, -20, 96, 2.5); /* the copper line of CoinAtlas: orange during the gimmick */ g.fillStyle = "#1d1d1f"; g.fillRect(-44, -6, 88, 6); /* the hard face that hits */
      if (k > 0) { g.fillStyle = "rgba(255,190,110," + (k * 0.55).toFixed(3) + ")"; g.fillRect(-44, -6, 88, 6); } g.restore(); }
    function bnFrame(g, o, now, c, lc) { var X = BN.PX, x0 = -140, x1 = 540, T = -216, B = -158; /* Dami 12-20: no posts, no foot; one steel beam across the top that runs off the screen left and right, where it is mounted, the press hangs from it */
      var fl = function (y0, h, c0, c1) { var q = g.createLinearGradient(0, y0, 0, y0 + h); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(x0, y0, x1 - x0, h); };
      fl(T, 11, "#5c5c61", "#36363a"); fl(B - 11, 11, "#47474c", "#2a2a2d"); /* the flanges of the I-beam */
      fl(T + 11, B - T - 22, "#2a2a2d", "#1f1f21"); g.fillStyle = o.dot; g.fillRect(x0, T + 11, x1 - x0, B - T - 22); /* its web, dotted like the blocks */
      g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(x0, T, x1 - x0, 1); g.fillStyle = lc; g.fillRect(x0, B - 4, x1 - x0, 2); /* a lit edge on top, the copper line of CoinAtlas under it */
      for (var r = -120; r < 540; r += 34) { if (Math.abs(r - X) < 150) continue; [T + 5.5, B - 5.5].forEach(function (y) { g.fillStyle = "#1b1b1d"; g.beginPath(); g.arc(r, y, 2.2, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.18)"; g.beginPath(); g.arc(r - .6, y - .6, .9, 0, 7); g.fill(); }); } /* rivets */
      bnLed(g, o, now, lc, X, (T + B) / 2); /* Dami 12-20: no beacon */
      g.fillStyle = "#26262a"; g.beginPath(); g.moveTo(X - 52, B); g.lineTo(X + 52, B); g.lineTo(X + 36, B + 6); g.lineTo(X - 36, B + 6); g.closePath(); g.fill(); } /* the mount of the cylinder */
    function bnLed(g, o, now, lc, cx, cy) { /* a Dot Matrix bar on the beam, no numbers (Dami 12-20): it fills up while you hold, then glows with the gimmick */
      var gm = o.gim, ch = t2Hold && t2Hold.bn && !t2Hold.done ? Math.min(1, (now - t2Hold.t) / 480) : 0, P = 3, R = 2.1, cols = 89, w = cols * P, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - 3.5 * P);
      g.fillStyle = "#0d0d0e"; g.fillRect(x0 - 6, y0 - 5, w + 12, 7 * P + 10); g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 1; g.strokeRect(x0 - 5.5, y0 - 4.5, w + 11, 7 * P + 9);
      var on = gm ? cols : Math.round(cols * ch), a = 1; if (gm && gm.hm && !gm.hd) { var ph = ((now - gm.hm) % BN.HP) / BN.HP; a = 0.55 + 0.45 * (1 - ph); } /* each blow makes it flare */
      g.fillStyle = "rgba(255,255,255,.05)"; for (var X = on; X < cols; X++) for (var Y = 0; Y < 7; Y++) g.fillRect(x0 + X * P, y0 + Y * P, R, R); /* the dots that are off */
      if (on) { var col = gm ? (gm.hd ? "#f2c94c" : lc) : "#ff9a2e"; g.save(); g.globalAlpha = gm ? a : 0.75; g.shadowColor = col; g.shadowBlur = 6; g.fillStyle = col; for (var X2 = 0; X2 < on; X2++) for (var Y2 = 0; Y2 < 7; Y2++) g.fillRect(x0 + X2 * P, y0 + Y2 * P, R, R); g.restore(); } }
    function bnBelt(g, o, off) { var x0 = -140, x1 = 540, y = BN.BY, gp = 22, s0 = ((off % gp) + gp) % gp; /* Dami 12-20: a thick rolling belt (Core Keeper), plates on top and underneath moving */
      var sh = g.createLinearGradient(0, y + 46, 0, y + 110); sh.addColorStop(0, "rgba(0,0,0,.5)"); sh.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = sh; g.fillRect(x0, y + 46, x1 - x0, 64); /* its shadow, no floor */
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + 10, y - 10); g.lineTo(x1 + 10, y - 10); g.lineTo(x1, y); g.closePath(); var tg = g.createLinearGradient(0, y - 10, 0, y); tg.addColorStop(0, "#2c2c2f"); tg.addColorStop(1, "#48484c"); g.fillStyle = tg; g.fill(); /* the top of the belt, where the cubes ride */
      g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1.5; for (var x = x0 - gp + s0; x < x1 + gp; x += gp) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 10, y - 10); g.stroke(); } /* the seams between its plates, moving with it */
      g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1; for (var x3 = x0 - gp + s0 + 11; x3 < x1 + gp; x3 += gp) { g.beginPath(); g.moveTo(x3 - 3, y - 2); g.lineTo(x3 + 3, y - 5); g.lineTo(x3 - 1, y - 8); g.stroke(); } /* a little ridge on each plate */
      var ig = g.createLinearGradient(0, y, 0, y + 46); ig.addColorStop(0, "#2a2a2d"); ig.addColorStop(0.5, "#323236"); ig.addColorStop(1, "#242427"); g.fillStyle = ig; g.fillRect(x0, y, x1 - x0, 46); g.fillStyle = o.dot; g.fillRect(x0, y + 9, x1 - x0, 30); /* its side: dark grey, filled; no rollers (Dami 12-20) */
      var plate = function (yt, h, ph, c0, c1) { var q = g.createLinearGradient(0, yt, 0, yt + h); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(x0, yt, x1 - x0, h); g.fillStyle = "rgba(0,0,0,.6)"; for (var x2 = x0 - gp + ph; x2 < x1 + gp; x2 += gp) g.fillRect(x2 - 0.75, yt, 1.5, h); };
      plate(y, 9, s0, "#3e3e42", "#242426"); plate(y + 39, 8, gp - s0, "#2c2c2f", "#18181a"); /* the plates on top roll right, the ones underneath come back left */
      g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(x0, y, x1 - x0, 1); }
    function bnBurst(o, now, big) { var X = BN.PX, y = bnY(X); for (var k = 0; k < (big ? 46 : 16); k++) { var sp = k % 3 === 0, s = (Math.random() < 0.5 ? -1 : 1);
        o.parts.push({ t0: now, dur: sp ? 420 + Math.random() * 300 : 650 + Math.random() * 400, x: X + s * (14 + Math.random() * 16), y: y - 4 - Math.random() * 10, vx: s * (sp ? 160 + Math.random() * 260 : 40 + Math.random() * 90) * (big ? 1.6 : 1), vy: -(sp ? 120 + Math.random() * 220 : 20 + Math.random() * 50) * (big ? 1.5 : 1), r: sp ? 1.6 + Math.random() * 1.4 : 4 + Math.random() * 7, sp: sp || (big && Math.random() < 0.5) }); } }
    function bnCyc(o, now) { /* where the machine is: the cycle, the time in it, the belt and the press */
      var P = BN.P, n = Math.floor(o.m / P), u = o.m - n * P, mv = u < BN.MV ? bnIO(u / BN.MV) : 1, yC = bnY(BN.PX), rest = yC - BN.RH, sq = 0.6, yH = rest;
      if (u >= BN.MV && u < BN.DN) yH = rest - 10 * Math.sin((u - BN.MV) / (BN.DN - BN.MV) * Math.PI / 2); /* it draws back a little */
      else if (u >= BN.DN && u < BN.HIT) { var p = (u - BN.DN) / (BN.HIT - BN.DN); yH = rest - 10 + (yC - BN.CZ * sq - rest + 10) * p * p * p; } /* and slams down */
      else if (u >= BN.HIT && u < BN.HIT + BN.HOLD) yH = yC - BN.CZ * sq;
      else if (u >= BN.HIT + BN.HOLD && u < BN.UP) { var p2 = (u - BN.HIT - BN.HOLD) / (BN.UP - BN.HIT - BN.HOLD); yH = yC - BN.CZ * sq + (rest - yC + BN.CZ * sq) * (1 - Math.pow(1 - p2, 3)); } /* back up, slowing down */
      return { n: n, u: u, mv: mv, yH: yH }; }
    function bnHex(a, b, t) { var p = function (h) { h = String(h).trim(); if (h[0] !== "#" || h.length < 7) return [201, 164, 92]; return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }, x = p(a), y = p(b); return "rgb(" + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t); }).join(",") + ")"; }
    function bnMix(t) { var c = BNC.cube, h = BNC.hot, d = BNC.gold; return [0, 1, 2].map(function (i) { return t < 0.55 ? bnHex(c[i], h[i], t / 0.55) : bnHex(h[i], d[i], (t - 0.55) / 0.45); }); } /* grey, orange, gold: the cube under the hammering */
    function bnX(o, j) { return BN.PX + (o.m - j * BN.P - BN.HIT) * BN.SP / BN.P; } /* Dami 12-20: the belt never stops; each cube is right under the press when it comes down */
    function bnAnim(now, el) { var o = bnScene(el); if (!o) return; var v = o.gim ? 2 : tpVis(o, el, now), dt = o.last ? Math.min(60, Math.max(0, now - o.last)) : 0; o.last = now;
      if (o.gim && !el._cap) { var r0 = el.getBoundingClientRect(); if (Math.abs(r0.left) > 3 || (hs && hs.lock === "x")) bnGimEnd(o); else o.seen = now; }
      if (!v) { o.m = 0; o.parts = []; o.shk = null; o.spec = null; } else if (v === 3) { o.m = 0; o.parts = []; } /* away: at rest; arriving: it starts fresh */
      var gm = o.gim, P = BN.P, hold = BN.HIT + BN.HOLD, rate = gm && ((gm.hm && !gm.hd) || gm.show) ? 0 : 1;
      o.gk = (o.gk || 0) + ((gm ? 1 : 0) - (o.gk || 0)) * Math.min(1, dt / 160); var lc = bnHex(bnCu(), "#ff7a1a", o.gk); /* the copper line turns orange in the gimmick */
      if (v) o.m += dt * rate;
      if (gm && !gm.hm && o.m >= gm.sn * P + BN.HIT) { gm.hm = now; gm.k = -1; o.m = gm.sn * P + BN.HIT; o.hit = gm.sn; } /* the press reaches the chosen cube: now it hammers it, many times */
      var c = bnCyc(o, now), hk = 0;
      if (gm && gm.hm && !gm.hd) { var ht = now - gm.hm, k = Math.floor(ht / BN.HP);
        if (k >= BN.HN) { gm.hd = now; hk = 1; bnBurst(o, now, true); o.shk = { t0: now, a: 7, d: 420 }; o.flash = now; if (!gm.quiet && navigator.vibrate) navigator.vibrate([25, 40, 60]); } /* the last blow: it is gold */
        else { var ph = (ht - k * BN.HP) / BN.HP, top = 30 + 6 * Math.sin(k); hk = k / BN.HN; c.yH -= top * (ph < 0.55 ? Math.sin(ph / 0.55 * Math.PI / 2) : 1 - Math.pow((ph - 0.55) / 0.45, 2));
          if (k > gm.k) { gm.k = k; if (k) { bnBurst(o, now, false); o.shk = { t0: now, a: 2.4 + k * 0.5, d: 200 }; if (!gm.quiet && navigator.vibrate) navigator.vibrate(12); } } } } /* up and slam, again and again; every blow dust and a shake */
      if (gm && gm.sn && c.n === gm.sn && c.u >= BN.UP + 150 && !gm.show) { gm.show = now; o.m = gm.sn * P + BN.UP + 150; c = bnCyc(o, now); bnLore(o, gm); } /* the gold block is out: it comes forward */
      if (v && o.hit !== c.n && c.u >= BN.HIT) { o.hit = c.n; bnBurst(o, now, false); o.shk = { t0: now, a: 2.4, d: 170 }; } /* the hit: dust, sparks, the card shakes a little */
      var g = o.cv.getContext("2d"), D = o.D, sx = 0, sy = 0; if (o.shk) { var q = (now - o.shk.t0) / o.shk.d; if (q >= 1) o.shk = null; else { sy = Math.sin(q * 40) * o.shk.a * (1 - q); sx = Math.cos(q * 31) * o.shk.a * 0.4 * (1 - q); } }
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, BN.W, BN.H); g.translate(BN.OX + sx + tilt.y * 4, BN.OY + BN.DY + sy + tilt.x * 3); /* DY: the machine a little lower, the belt in the middle of the screen */
      bnFrame(g, o, now, c, lc); bnBelt(g, o, o.m * BN.SP / P);
      var lift = null, lx = 0;
      for (var j = c.n - 3; j <= c.n + 2; j++) { var x = bnX(o, j); if (x < -90 || x > 440) continue;
        var sp = o.spec && o.spec.j === j, it = { h: sp ? o.spec.ev[0] : Math.floor(bnRnd(o, j) * bnTip()), gold: sp, s: 1, sy: 1, fl: 0 };
        if (j > c.n || (j === c.n && c.u < BN.HIT)) { it.k = "cube"; it.sx = 1; it.sy = 1; } /* not pressed yet */
        else if (j === c.n && c.u < hold) { it.k = "cube"; it.sy = 0.6; it.sx = 1.25; if (sp && gm && gm.hm) it.mix = hk; } /* squashed under the press, turning gold under the hammer */
        else { it.k = "blk"; if (j === c.n) { var t = c.u - hold, gr = Math.min(1, t / 420), gap = (bnY(BN.PX) - c.yH) / BN.BZ; it.sy = Math.min(1 + 0.12 * Math.sin(gr * Math.PI) * (1 - gr), Math.max(0.42, 0.42 + 0.58 * (1 - Math.pow(1 - gr, 3))), Math.abs(x - BN.PX) < 70 ? gap : 9); it.fl = Math.max(0, 1 - t / 650); } /* out it comes, white, and grows up under the rising press */
          if (sp && gm && gm.show && j === c.n) { lift = it; lx = x; continue; } }
        bnItem(g, o, x, it, now); }
      if (gm && gm.show) { var lt0 = now - gm.show, u0 = bnIO(Math.min(1, lt0 / 700)) * (1 - bnIO(gm.back ? Math.min(1, (now - gm.back) / 650) : 0)); c.yH -= 36 * u0; } /* the press pulls back to make room */
      bnPress(g, c.yH, c.u >= BN.HIT && c.u < hold + 120 ? 1 - Math.max(0, c.u - hold) / 120 : 0, lc);
      o.parts = o.parts.filter(function (p) { var q = (now - p.t0) / p.dur; if (q >= 1 || q < 0) return q < 0; var t = (now - p.t0) / 1000, x = p.x + p.vx * t, y = p.y + p.vy * t + (p.sp ? 520 : 60) * t * t;
        if (p.sp) { g.fillStyle = "rgba(255," + (180 + 60 * (1 - q) | 0) + ",90," + (1 - q).toFixed(3) + ")"; g.fillRect(x - p.r / 2, y - p.r / 2, p.r, p.r); } else { g.fillStyle = "rgba(150,146,140," + (0.35 * (1 - q)).toFixed(3) + ")"; g.beginPath(); g.arc(x, y, p.r * (1 + q * 1.6), 0, 7); g.fill(); } return true; }); /* sparks and dust */
      if (o.flash) { var fq = (now - o.flash) / 700; if (fq >= 1) o.flash = 0; else { var fg = g.createRadialGradient(BN.PX, bnY(BN.PX) - 20, 0, BN.PX, bnY(BN.PX) - 20, 260); fg.addColorStop(0, "rgba(255,236,200," + (0.85 * (1 - fq)).toFixed(3) + ")"); fg.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = fg; g.fillRect(-60, -300, 460, 560); } } /* the last blow: a flash of light */
      if (lift) { var lt = now - gm.show, out = gm.back ? Math.min(1, (now - gm.back) / 650) : 0, up = bnIO(Math.min(1, lt / 700)) * (1 - bnIO(out)), bob = Math.sin(lt / 520) * 3 * up; /* it lifts off the belt and comes forward, big; then back onto the belt */
        if (gm.back && out >= 1) { bnGimEnd(o); } var x2 = lx + (BN.PX - lx) * up, sc = 1 + 0.75 * up; g.save(); g.translate(x2, bnY(x2) - 26 * up + bob); g.rotate(Math.sin(lt / 900) * 0.04 * up); g.scale(sc, sc); g.translate(-x2, -bnY(x2)); lift.s = 1; lift.fl = Math.max(0, 1 - lt / 650); bnItem(g, o, x2, lift, now); g.restore(); if (!gm.back && lt > gm.hold) gm.back = now; } }
    function bnLore(o, gm) { var ev = gm.ev; if (gm.quiet) return; var t = $("#mb-toast"), r = o.st.getBoundingClientRect(); if (!H.classList.contains("mb-onpage") || H.classList.contains("mb-land")) return; /* the message, under the machine, as the Calendar's history */
      var dp = ev[1].split("-").map(Number), ds = new Date(dp[0], dp[1] - 1, dp[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      t.style.top = Math.round(r.bottom + 18) + "px"; t.classList.add("mb-lore"); t.innerHTML = '<div class="mb-bnh">Block ' + ev[0].toLocaleString("en-US") + ' · ' + ds + '</div><div class="pf-title" style="margin:0">' + esc(ev[2]) + '</div>' + (ev[3] ? '<q class="mb-bnq">' + esc(ev[3]) + '</q>' : '') + '<div class="mb-lore-t">' + esc(ev[4]) + '</div>';
      t.classList.add("on"); clearTimeout(o.ltm); o.ltm = setTimeout(function () { t.classList.remove("on"); setTimeout(function () { t.classList.remove("mb-lore"); }, 400); }, gm.hold - 300); }
    function bnHold(q) { var o = bnS; if (!o || o.gim) return; var ev, k = 0; do { ev = BNEV[Math.floor(Math.random() * BNEV.length)]; } while (o.lastEv === ev && ++k < 5); o.lastEv = ev; /* never the same one twice in a row */
      var n = Math.floor(o.m / BN.P), u = o.m - n * BN.P, sn = u < BN.DN ? n : n + 1; /* the next cube the press comes down on */
      o.gim = { t0: performance.now(), ev: ev, sn: sn, quiet: q && q.quiet, hold: (q && q.hold) || 7000 }; o.spec = { j: sn, ev: ev };
      if (!o.gim.quiet) { o.shk = { t0: o.gim.t0, a: 3, d: 260 }; if (navigator.vibrate) navigator.vibrate([8, 30, 8]); } } /* a jolt right away: it started */
    function bnGimEnd(o) { var gm = o.gim; if (!gm) return; o.gim = null; if (!gm.hd) o.spec = null; if (gm.hm && !gm.hd) o.m = gm.sn * BN.P + BN.HIT; if (gm.show) o.m = Math.max(o.m, gm.sn * BN.P + BN.UP + 150); if (!gm.quiet) { clearTimeout(o.ltm); var t = $("#mb-toast"); if (t.classList.contains("mb-lore")) { t.classList.remove("on"); setTimeout(function () { t.classList.remove("mb-lore"); }, 400); } } } /* the gold block stays on the belt and rides off */
    /* Snapshots (Dami 12-20): a dataset of our page in the middle: Bitcoin, Fear and Greed, TOTAL 200, Dominance, the Ratio, the Top coins, Staking. A viewfinder closes in on it,
       click, a white boom: a photo of it, a Polaroid with a dark grey frame and its date. A grey pipe comes down from the top of the screen and sucks the photo up; the dataset
       slides out to the right while the next one slides in from the left. The data is the Snapshot of 9 Dec 2026, frozen into the file: nothing is asked for, nothing lags.
       Held: burst mode, the whole database: the datasets run through faster and faster, every one shot and sucked up; the pipe swells, shakes, a white boom, and it goes back up */
    var SNAPD = /*SNAPD*/null, snpS = null, SNP = { W: 420, H: 820, OX: 40, OY: 380, CX: 170, CY: 205, CW: 250, CH: 150, P: 3800, BR: 300, CLK: 1100, PD0: 980, PD: 520, SK0: 1480, SK: 640, SL0: 1650, SL: 800, UP0: 2600, UP: 600, MY: 22, HY: -430, SW: 390, LW: 160, BW: 128, LH: 36 };
    function snpSets() { var S = SNAPD; if (!S) return []; var A = [], P = PREV5 || [], btc = P.filter(function (c) { return c.s === "BTC"; })[0];
      if (btc && btc.p) A.push({ k: "line", t: "Bitcoin", v: pvUsd(btc.p[btc.p.length - 1]), p: btc.p, c: "#f7931a", logo: btc.logo });
      A.push({ k: "fg", t: "Fear and Greed", v: S.fg, p: S.fgh });
      if (S.t200 && S.t200.length) A.push({ k: "line", t: "TOTAL 200", v: "$" + (S.total / 1e12).toFixed(2) + "T", p: S.t200, c: "#e0b04f" });
      A.push({ k: "dom", t: "Dominance", v: S.dom });
      if (S.rt && S.rt.length > 2) A.push({ k: "line", t: "BTC|ETH Ratio", v: S.ratio.toFixed(2), p: S.rt, c: "#9db4ff" });
      A.push({ k: "top", t: "Top Coins", v: S.coins });
      if (S.stk && S.stk.length) A.push({ k: "stk", t: "Staking", v: S.stk });
      return A; }
    function snpDate() { var p = SNAPD.d.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
    function snpRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function snpCard(o, i) { /* the dataset as a small card of the page, drawn once */ var c = o.cache[i]; if (c) return c; var d = o.sets[i], W = SNP.CW, H = SNP.CH, K = o.D * 1.25, FF = o.ff;
      c = o.cache[i] = document.createElement("canvas"); c.width = Math.round(W * K); c.height = Math.round(H * K); var g = c.getContext("2d"); g.scale(K, K);
      g.fillStyle = "#1d1d1b"; snpRR(g, 0, 0, W, H, 12); g.fill(); g.strokeStyle = "rgba(255,255,255,.09)"; g.lineWidth = 1; snpRR(g, 0.5, 0.5, W - 1, H - 1, 11.5); g.stroke();
      g.textBaseline = "alphabetic"; g.textAlign = "left"; g.fillStyle = "#e8e2da"; g.font = "700 13px " + FF; g.fillText(d.t, 14, 24);
      g.textAlign = "right"; g.fillStyle = "rgba(232,226,218,.5)"; g.font = "600 10.5px " + FF; g.fillText(snpDate(), W - 14, 24); g.textAlign = "left";
      function line(p, x, y, w, h, col) { var lo = Math.min.apply(null, p), hi = Math.max.apply(null, p), r = hi - lo || 1; g.beginPath(); p.forEach(function (v, k) { var px = x + k / (p.length - 1) * w, py = y + h - (v - lo) / r * h; if (k) g.lineTo(px, py); else g.moveTo(px, py); });
        g.strokeStyle = col; g.lineWidth = 1.8; g.lineJoin = "round"; g.stroke(); g.lineTo(x + w, y + h + 6); g.lineTo(x, y + h + 6); g.closePath(); var gr = g.createLinearGradient(0, y, 0, y + h + 6); gr.addColorStop(0, col + "55"); gr.addColorStop(1, col + "00"); g.fillStyle = gr; g.fill(); }
      if (d.k === "line") { var lx = 14; if (d.logo) { if (o.img[d.logo] && o.img[d.logo].width) { g.drawImage(o.img[d.logo], 14, 38, 22, 22); lx = 42; } else if (!o.img[d.logo]) { var im = o.img[d.logo] = new Image(); im.onload = function () { o.cache = []; }; im.src = d.logo; } }
        g.fillStyle = "#fff"; g.font = "700 21px " + FF; g.fillText(d.v, lx, 57); line(d.p, 14, 72, W - 28, 58, d.c); }
      else if (d.k === "fg") { var v = d.v, z = v < 25 ? "Extreme Fear" : v < 45 ? "Fear" : v < 56 ? "Neutral" : v < 76 ? "Greed" : "Extreme Greed", zc = v < 25 ? "#f0716a" : v < 45 ? "#f2a35b" : v < 56 ? "#e0c25a" : "#4cc27a", cx = 62, cy = 112, R = 44;
        for (var a = 0; a < 40; a++) { var t0 = a / 40, t1 = (a + 0.8) / 40, hue = t0 * 125; g.beginPath(); g.arc(cx, cy, R, Math.PI + t0 * Math.PI, Math.PI + t1 * Math.PI); g.strokeStyle = "hsl(" + hue.toFixed(0) + ",62%,58%)"; g.lineWidth = 9; g.stroke(); }
        var an = Math.PI + v / 100 * Math.PI; g.strokeStyle = "#fff"; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(an) * (R - 12), cy + Math.sin(an) * (R - 12)); g.stroke(); g.lineCap = "butt"; g.fillStyle = "#fff"; g.beginPath(); g.arc(cx, cy, 3.5, 0, 7); g.fill();
        g.fillStyle = "#fff"; g.font = "700 30px " + FF; g.fillText(String(v), 124, 82); g.fillStyle = zc; g.font = "700 12.5px " + FF; g.fillText(z, 124, 100); if (d.p && d.p.length > 2) line(d.p, 124, 110, W - 138, 22, zc); }
      else if (d.k === "dom") { var L = [["BTC", "#f7931a"], ["ETH", "#8c9eff"], ["Stablecoins", "#4cc27a"], ["Alts", "#c9a45c"]], x = 14, tot = d.v.reduce(function (s, q) { return s + q; }, 0);
        d.v.forEach(function (q, k) { var w = (W - 28) * q / tot; g.fillStyle = L[k][1]; g.fillRect(x, 40, Math.max(0, w - 2), 16); x += w; });
        d.v.forEach(function (q, k) { var col = k % 2, row = k >> 1, px = 14 + col * 118, py = 82 + row * 32; g.fillStyle = L[k][1]; g.beginPath(); g.arc(px + 5, py - 4, 4, 0, 7); g.fill(); g.fillStyle = "rgba(232,226,218,.7)"; g.font = "600 11px " + FF; g.fillText(L[k][0], px + 15, py); g.fillStyle = "#fff"; g.font = "700 14px " + FF; g.fillText(q.toFixed(1) + "%", px + 15, py + 17); }); }
      else if (d.k === "top") { d.v.forEach(function (r, k) { var y = 50 + k * 25, lg = PVLOGO[r[0]]; if (lg) { if (o.img[lg] && o.img[lg].width) g.drawImage(o.img[lg], 14, y - 13, 16, 16); else if (!o.img[lg]) { var im2 = o.img[lg] = new Image(); im2.onload = function () { o.cache = []; }; im2.src = lg; } }
          g.textAlign = "left"; g.fillStyle = "#fff"; g.font = "700 12px " + FF; g.fillText(r[0], 38, y); g.textAlign = "right"; g.fillStyle = "rgba(232,226,218,.85)"; g.font = "600 12px " + FF; g.fillText(pvUsd(r[1]), 162, y); g.fillStyle = "rgba(232,226,218,.5)"; g.fillText("$" + (r[2] / 1e9).toFixed(1) + "B", W - 14, y);
          if (k < 3) { g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(14, y + 8, W - 28, 1); } }); g.textAlign = "left"; }
      else if (d.k === "stk") { var mx = Math.max.apply(null, d.v.map(function (q) { return q[1]; })); d.v.forEach(function (q, k) { var y = 48 + k * 30, lg = PVLOGO[q[0]];
          g.fillStyle = "#fff"; g.font = "700 12px " + FF; g.fillText(q[0], 14, y + 4); g.fillStyle = "rgba(255,255,255,.07)"; snpRR(g, 58, y - 6, W - 130, 12, 6); g.fill(); g.fillStyle = "#b9a3fb"; snpRR(g, 58, y - 6, Math.max(12, (W - 130) * q[1] / mx), 12, 6); g.fill();
          g.textAlign = "right"; g.fillStyle = "#4cc27a"; g.font = "700 12.5px " + FF; g.fillText(q[1].toFixed(2) + "%", W - 14, y + 4); g.textAlign = "left"; }); g.fillStyle = "rgba(232,226,218,.5)"; g.font = "600 10.5px " + FF; g.fillText("Best APY", 14, H - 14); }
      return c; }
    function snpPhoto(o, i) { /* the same card as a Polaroid: a dark grey frame, the date under it */ var key = "p" + i, c = o.cache[key]; if (c) return c; var card = snpCard(o, i), W = SNP.CW + 16, H = SNP.CH + 34, K = o.D * 1.25;
      c = o.cache[key] = document.createElement("canvas"); c.width = Math.round(W * K); c.height = Math.round(H * K); var g = c.getContext("2d"); g.scale(K, K);
      g.fillStyle = "#34332f"; snpRR(g, 0, 0, W, H, 6); g.fill(); g.strokeStyle = "rgba(255,255,255,.1)"; g.lineWidth = 1; snpRR(g, 0.5, 0.5, W - 1, H - 1, 5.5); g.stroke();
      g.save(); g.beginPath(); g.rect(8, 8, SNP.CW, SNP.CH); g.clip(); g.fillStyle = "#1d1d1b"; g.fillRect(8, 8, SNP.CW, SNP.CH); g.drawImage(card, 8, 8, SNP.CW, SNP.CH); g.restore(); /* square corners in the photo */
      g.fillStyle = "#e8e2da"; g.font = "700 11px " + o.ff; g.textAlign = "left"; g.fillText("Snapshot", 12, H - 10); g.textAlign = "right"; g.fillStyle = "rgba(232,226,218,.55)"; g.font = "600 10.5px " + o.ff; g.fillText(snpDate(), W - 12, H - 10); return c; }
    function snpScene(el) { if (snpS) return snpS; var st = $(".mb-snp", el); if (!st || !SNAPD) return null; var D = Math.min(2, window.devicePixelRatio || 1), cv = $("canvas", st); cv.width = Math.round(SNP.W * D); cv.height = Math.round(SNP.H * D);
      var sets = snpSets(); snpS = { el: el, st: st, cv: cv, D: D, sets: sets, cache: [], img: {}, ff: getComputedStyle(document.body).fontFamily, m: 0, last: 0, seen: 0, ds0: Math.floor(Math.random() * sets.length), L: 1e9, gim: null, boom: 0 }; return snpS; }
    function snpIdx(o, n) { var N = o.sets.length; return ((o.ds0 + (((n % o.L) + o.L) % o.L)) % N + N) % N; }
    function snpJit(n) { var x = Math.sin(n * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); }
    function snpFrame(g, o, a) { /* the viewfinder: four copper corners around the card */ if (a.al <= 0) return; var w = SNP.CW / 2 + a.pad, h = SNP.CH / 2 + a.pad, L = 20, x = SNP.CX, y = SNP.CY, cu = bnCu();
      g.save(); g.globalAlpha = a.al; g.strokeStyle = cu; g.lineWidth = 2.6; g.lineCap = "round"; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { g.beginPath(); g.moveTo(x + s[0] * w, y + s[1] * (h - L)); g.lineTo(x + s[0] * w, y + s[1] * h); g.lineTo(x + s[0] * (w - L), y + s[1] * h); g.stroke(); });
      if (a.rec) { g.fillStyle = "#f0716a"; g.globalAlpha = a.al * a.rec; g.beginPath(); g.arc(x - w + 12, y - h - 10, 3.2, 0, 7); g.fill(); } g.restore(); }
    function snpPh(g, o, i, x, y, sx, sy, r, wf) { /* a photo at (x, y), its size sx/sy, turned by r; wf: still white from the flash */ var c = snpPhoto(o, i), W = SNP.CW + 16, H = SNP.CH + 34; g.save(); g.translate(x, y); g.rotate(r); g.scale(sx, sy);
      g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 16; g.shadowOffsetY = 6; g.drawImage(c, -W / 2, -H / 2 + 9, W, H); g.shadowColor = "transparent";
      if (wf > 0) { g.globalAlpha = Math.min(1, wf); g.fillStyle = "#fff"; snpRR(g, -W / 2, -H / 2 + 9, W, H, 6); g.fill(); } g.restore(); }
    function snpSuck(p, x0, y0) { /* a photo on its way up: p 0..1, from the card to inside the pipe; slow at first, then pulled in */ var e = p * p * (3 - 2 * p) * 0.35 + p * p * p * 0.65, top = SNP.MY - 120;
      return { x: x0 + (SNP.CX - x0) * e, y: y0 + (top - y0) * e, sx: 1 - 0.6 * Math.min(1, e * 1.7), sy: (1 - 0.6 * Math.min(1, e * 1.7)) * (1 + 0.22 * Math.sin(Math.min(1, e) * Math.PI)), r: 0.06 * Math.sin(p * 9) * (1 - p) }; }
    function snpPipe(g, o, my, bul, fat, glow, now) { /* the pipe, hanging down from the top of the screen, its wide lip at the bottom: CoinAtlas grey */ if (my < SNP.HY + 2) return; var cx = SNP.CX, top = -SNP.OY - 20, lb = my, lt = my - SNP.LH, bw = SNP.BW / 2 + 6 * fat, lw = SNP.LW / 2 + 6 * fat;
      function shade(x0, x1, a, b) { var gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, a ? "#3a3833" : "#3f3d38"); gr.addColorStop(0.22, a ? "#6b6860" : "#5f5c55"); gr.addColorStop(0.32, a ? "#5a5750" : "#4f4d47"); gr.addColorStop(0.78, a ? "#3e3c37" : "#383631"); gr.addColorStop(1, a ? "#2a2925" : "#262521"); return gr; }
      g.save(); g.fillStyle = shade(cx - bw - 14, cx + bw + 14, 0); g.beginPath(); var L = [], R = []; for (var y = top; y <= lt + 1; y += 4) { var w = bw; bul.forEach(function (b) { var d = (y - b.y) / 20; w += b.a * 14 * Math.exp(-d * d); }); L.push([cx - w, y]); R.push([cx + w, y]); }
      if (L.length) { g.moveTo(L[0][0], L[0][1]); L.forEach(function (q) { g.lineTo(q[0], q[1]); }); R.reverse().forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); g.fill(); }
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(cx - bw, lt - 6, bw * 2, 6); /* the lip's shadow on the pipe */
      g.fillStyle = shade(cx - lw, cx + lw, 1); snpRR(g, cx - lw, lt, lw * 2, SNP.LH, 5); g.fill(); g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 1.2; snpRR(g, cx - lw + 0.6, lt + 0.6, lw * 2 - 1.2, SNP.LH - 1.2, 4.5); g.stroke();
      g.fillStyle = "#121211"; g.beginPath(); g.ellipse(cx, lb - 1, lw - 8, 5, 0, 0, 7); g.fill(); /* the dark opening at its mouth */
      if (glow > 0) { g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,255,255," + (0.9 * glow).toFixed(3) + ")"; g.fillRect(cx - lw - 30, top, lw * 2 + 60, lb - top + 4); g.globalCompositeOperation = "source-over"; } g.restore(); }
    function snpWind(g, my, a, now) { /* the pull of the pipe: light streaks rising into its mouth */ if (a <= 0) return; g.save(); g.strokeStyle = "rgba(232,226,218,1)"; g.lineCap = "round"; g.lineWidth = 1.4;
      for (var k = 0; k < 7; k++) { var ph = ((now / 520 + k / 7) % 1), x = SNP.CX + (k - 3) * 22 * (1 - ph * 0.7), y = my + 150 - ph * 140; g.globalAlpha = a * 0.28 * Math.sin(ph * Math.PI); g.beginPath(); g.moveTo(x, y); g.lineTo(x + (SNP.CX - x) * 0.12, y - 22); g.stroke(); } g.restore(); }
    function snpBoom(g, x, y, a, R) { if (a <= 0) return; var gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, "rgba(255,255,255," + a.toFixed(3) + ")"); gr.addColorStop(0.35, "rgba(255,255,255," + (a * 0.55).toFixed(3) + ")"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    function snpCardAt(g, o, i, x, s, al) { if (x < -SNP.CW / 2 - SNP.OX - 10 || x > SNP.W + SNP.CW / 2) return; var cy = SNP.CY + Math.sin(s * 0.9) * 3; g.save(); g.globalAlpha = al; g.translate(x, cy); g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 18; g.shadowOffsetY = 6; g.drawImage(snpCard(o, i), -SNP.CW / 2, -SNP.CH / 2, SNP.CW, SNP.CH); g.restore(); }
    function snpAnim(now, el) { var o = snpScene(el); if (!o || !o.sets.length) return; var v = o.gim ? 2 : tpVis(o, el, now), dt = o.last ? Math.min(60, Math.max(0, now - o.last)) : 0; o.last = now;
      if (o.gim && !el._cap) { var r0 = el.getBoundingClientRect(); if (Math.abs(r0.left) > 3 || (hs && hs.lock === "x")) snpGimEnd(o); else o.seen = now; }
      if (!v || v === 3) o.m = 0; else if (!o.gim) o.m += dt; /* away: the dataset at rest in the middle, no pipe; arriving: it starts from there */
      var g = o.cv.getContext("2d"), D = o.D, P = SNP.P, n = Math.floor(o.m / P), u = o.m - n * P, s = now / 1000, gm = o.gim; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, SNP.W, SNP.H); g.translate(SNP.OX + tilt.y * 4, SNP.OY + tilt.x * 3);
      var my = SNP.HY, bul = [], fat = 0, glow = 0, wind = 0, ph = [], cards = [], fr = { al: 0, pad: 30, rec: 0 }, flash = null, shake = 0;
      if (gm) { var tau = now - gm.t0, B = 3200; gm.last = gm.last || now; var gdt = Math.min(60, now - gm.last); gm.last = now;
        var rate = tau < B ? 1 / (1100 - 960 * Math.pow(Math.min(1, tau / B), 0.55)) : 1 / 700; /* faster and faster: from one in 1.1 s to one in 0.14 s */
        if (!gm.stop) { var nf = gm.f + gdt * rate; if (tau >= B && Math.floor(nf) > Math.floor(gm.f)) { nf = Math.floor(nf); gm.stop = now; } gm.f = nf; }
        while (!gm.stop && gm.f >= gm.k + 1) { gm.k++; gm.shots.push({ t: now, i: snpIdx(o, gm.k), b: 0 }); if (!gm.quiet && navigator.vibrate) navigator.vibrate(6); } /* a dataset in the middle: click */
        for (var k = Math.floor(gm.f) - 1; k <= Math.floor(gm.f) + 1; k++) cards.push([snpIdx(o, k), SNP.CX + (gm.f - k) * SNP.SW, 1]);
        my = SNP.HY + (SNP.MY - SNP.HY) * bnIO(Math.min(1, tau / 320)); wind = Math.min(1, tau / 300);
        gm.shots.forEach(function (q) { var a = now - q.t, p = a / 460; if (p < 1) { var ps = snpSuck(p, SNP.CX, SNP.CY); ph.push([q.i, ps, a < 90 ? 0.7 * (1 - a / 90) : 0]); } else if (!q.b) { q.b = now; gm.n++; } }); /* each shot goes up at once */
        gm.shots.forEach(function (q) { if (q.b) { var bp = (now - q.b) / 520; if (bp < 1) bul.push({ y: SNP.MY - SNP.LH - bp * (SNP.MY - SNP.LH + SNP.OY + 40), a: 1 - bp * 0.4 }); } }); fat = Math.min(1, gm.n / 14);
        if (!gm.stop) { var cur = gm.shots[gm.shots.length - 1], ca = cur ? now - cur.t : 999; fr = { al: Math.min(1, tau / 150), pad: 4 + 6 * Math.min(1, ca / 120), rec: 0.5 + 0.5 * Math.sin(now / 90) }; if (ca < 110) flash = { a: 0.35 * (1 - ca / 110), x: SNP.CX, y: SNP.CY, R: 190 }; }
        else { var st = now - gm.stop; fr = { al: Math.max(0, 1 - st / 250), pad: 10, rec: 0 }; wind = Math.max(0, 1 - st / 300);
          if (st > 350 && !gm.boom) { var sh = Math.min(1, (st - 350) / 800); glow = sh * sh; shake = Math.sin(now / 22) * 2.4 * sh; fat = Math.min(1, fat + 0.3 * sh); } /* full: it swells, shakes and whitens */
          if (st >= 1150 && !gm.boom) { gm.boom = now; if (!gm.quiet && navigator.vibrate) navigator.vibrate([20, 30, 50]); }
          if (gm.boom) { var bq = (now - gm.boom) / 900; flash = { a: Math.max(0, 1 - bq * 1.2), x: SNP.CX, y: SNP.MY - 30, R: 300 }; glow = Math.max(0, 1 - bq * 2.5); fat = 0; my = SNP.HY + (SNP.MY - SNP.HY) * (1 - bnIO(Math.min(1, Math.max(0, bq - 0.15) / 0.75))); if (bq >= 1) snpGimEnd(o); } } } /* the boom, and it goes back up */
      else { var i = snpIdx(o, n), j = snpIdx(o, n + 1), e = u < SNP.SL0 ? 0 : bnIO(Math.min(1, (u - SNP.SL0) / SNP.SL)); /* the shot one goes out to the right, the next comes in from the left */
        cards.push([i, SNP.CX + SNP.SW * e, 1]); if (e > 0) cards.push([j, SNP.CX - SNP.SW + SNP.SW * e, 1]);
        if (u >= SNP.BR && u < SNP.CLK) { var kk = bnIO(Math.min(1, (u - SNP.BR) / (SNP.CLK - SNP.BR - 220))); fr = { al: kk, pad: 34 - 24 * kk, rec: kk * (0.5 + 0.5 * Math.sin(u / 160)) }; }
        else if (u >= SNP.CLK) { var c2 = u - SNP.CLK; fr = { al: Math.max(0, 1 - Math.max(0, c2 - 140) / 280), pad: c2 < 110 ? 10 - 7 * (c2 / 110) : 3, rec: 0 }; flash = { a: Math.max(0, 0.9 * (1 - c2 / 520)), x: SNP.CX, y: SNP.CY, R: 60 + 190 * Math.min(1, c2 / 300) }; } /* click: the white boom */
        var pd = u < SNP.PD0 ? 0 : u < SNP.UP0 ? Math.min(1, (u - SNP.PD0) / SNP.PD) : 1 - Math.min(1, (u - SNP.UP0) / SNP.UP), pe = u < SNP.UP0 ? 1 - Math.pow(1 - pd, 3) * (1 - pd * 0) + (pd < 1 ? 0 : 0) : pd * pd * pd;
        if (u < SNP.UP0 && pd > 0.6) pe += Math.sin((pd - 0.6) / 0.4 * Math.PI) * 0.03; my = SNP.HY + (SNP.MY - SNP.HY) * pe; /* down it comes, a little bounce; later back up */
        if (u >= SNP.CLK && u < SNP.SK0 + SNP.SK) { var lift = Math.min(1, (u - SNP.CLK) / 300), p = u < SNP.SK0 ? 0 : (u - SNP.SK0) / SNP.SK, ps = snpSuck(p, SNP.CX, SNP.CY - 10 * lift); if (!p) { ps.sx = ps.sy = 1 + 0.03 * lift; ps.r = -0.03 * lift; } ph.push([i, ps, Math.max(0, 1 - (u - SNP.CLK) / 260)]); } /* the photo lifts off the dataset, then the pipe takes it */
        wind = u < SNP.SK0 - 200 ? 0 : u < SNP.SK0 + SNP.SK ? Math.min(1, (u - SNP.SK0 + 200) / 250) : Math.max(0, 1 - (u - SNP.SK0 - SNP.SK) / 300);
        var gb = u - SNP.SK0 - SNP.SK; if (gb >= 0 && gb < 560) bul.push({ y: SNP.MY - SNP.LH - gb / 560 * (SNP.MY - SNP.LH + SNP.OY + 40), a: 1 }); } /* a gulp goes up the pipe */
      cards.forEach(function (c) { snpCardAt(g, o, c[0], c[1], s, c[2]); });
      snpFrame(g, o, fr); snpWind(g, my, wind, now);
      ph.forEach(function (f) { snpPh(g, o, f[0], f[1].x, f[1].y, f[1].sx, f[1].sy, f[1].r, f[2]); }); /* the photos: under the pipe, so they vanish into it */
      g.save(); g.translate(shake, 0); snpPipe(g, o, my, bul, fat, glow, now); g.restore(); if (flash) snpBoom(g, flash.x, flash.y, flash.a, flash.R); }
    function snpHold(q) { var o = snpS; if (!o || o.gim) return; var n = Math.floor(o.m / SNP.P), u = o.m - n * SNP.P; if (u >= SNP.CLK) n++; /* already shot: from the next one */
      o.gim = { t0: performance.now(), f: n, k: n - 1, shots: [], n: 0, quiet: q && q.quiet }; }
    function snpGimEnd(o) { var gm = o.gim; if (!gm) return; o.gim = null; o.m = Math.round(gm.f) * SNP.P; } /* back as it was: the dataset in the middle at rest */
    var t2Hold = null; /* held on the TOTAL 200 page: the coin is flipped, the tab does not open */
    document.addEventListener("pointerdown", function (e) { var tp = e.target.closest && e.target.closest(".mb-tp"), t2 = tp && $(".mb-t2", tp), ch = tp && $(".mb-chcard", tp), fg = tp && $(".mb-fgs", tp), cal = tp && $(".mb-cal", tp), dx = tp && $(".mb-dxs", tp), dom = tp && $(".mb-dom", tp), stk = tp && $(".mb-stk", tp), bn = tp && $(".mb-bn", tp), snp = tp && $(".mb-snp", tp); if ((!t2 && !ch && !fg && !cal && !dx && !dom && !stk && !bn && !snp) || H.classList.contains("mb-land")) return;
      var h = t2Hold = { x: e.clientX, y: e.clientY, bn: !!bn, t: performance.now(), tm: setTimeout(function () { if (t2Hold !== h) return; h.done = 1; if (t2) t2Flip(); else if (fg) fgFlip(); else if (cal) calTear(); else if (dx) dxHold(); else if (dom) domGo(performance.now()); else if (stk) stkHold(); else if (bn) bnHold(); else if (snp) snpHold(); else chSweep(); }, 480) }; }); /* Dami 12-12: held on Dominance, a coin blows up at once (as short a hold as the others) */ /* held on Data Export: the coin falls on its back, coins shoot out, the Coin Of The Day */ /* held on Fear and Greed: the arrow runs round, Saturn */ /* held on TOTAL 200: a coinflip; held on Charts: a liquidation sweep */
    document.addEventListener("pointermove", function (e) { if (t2Hold && Math.hypot(e.clientX - t2Hold.x, e.clientY - t2Hold.y) > 10) { clearTimeout(t2Hold.tm); t2Hold = null; } });
    ["pointerup", "pointercancel"].forEach(function (t) { document.addEventListener(t, function () { if (!t2Hold) return; clearTimeout(t2Hold.tm); if (t2Hold.done) t2Eat = Date.now(); t2Hold = null; }, true); });
    var t2Eat = 0;
    /* the Charts card: new candles keep printing on it at random while you look at it */
    var chC = null;
    function chLv() { if (!chC) return null; var L = chC.L, n0 = L.length, hi = -1, lo = -1; for (var i = Math.max(0, n0 - 13); i < n0 - 1; i++) { if (hi < 0 || L[i].h > L[hi].h) hi = i; if (lo < 0 || L[i].l < L[lo].l) lo = i; } return hi < 0 ? null : { hi: hi, lo: lo }; } /* the local high and low of the finished candles on the card */
    function chSweep() { if (!chC || chC.L[chC.L.length - 1].sw) return; var L = chC.L, n0 = L.length, cur = L[n0 - 1], up = Math.random() < 0.5, sp = chC.sp || 160, c0 = chC.c == null ? cur.c : chC.c;
      if (n0 < 40) return; var ix = Math.max(15, n0 - 29 - Math.floor(Math.random() * 10)), tr = Math.floor(Math.random() * 3), TR = [[0.08, 0.2], [0.35, 0.55], [0.85, 1.25]][tr], fr = Math.random(), ext = sp * (TR[0] + fr * (TR[1] - TR[0])), want = up ? c0 + sp / 2 + ext : c0 - sp / 2 - ext, /* three distances by chance: kinda close, medium, very far */ d = want - (up ? L[ix].h : L[ix].l);
      while (ix > 0 && L[ix].sw) ix--; for (var q2 = ix; q2 < n0 - 1; q2++) if (L[q2].sw) want = up ? Math.max(want, L[q2].h + sp * 0.12) : Math.min(want, L[q2].l - sp * 0.12); d = want - (up ? L[ix].h : L[ix].l); /* the old level always lies beyond earlier liquidation wicks */ var bl = function (x) { return Math.exp(-Math.pow(x / 5, 2)) * d; }; if (up ? d > 0 : d < 0) for (var k = Math.max(0, ix - 14); k <= ix + 14 && k < n0 - 14; k++) { var K = L[k], fo = bl(k - 0.5 - ix), fc = bl(k + 0.5 - ix); K.o += fo; K.c += fc; K.h = Math.max(K.h + Math.max(fo, fc), K.o, K.c); K.l = Math.min(K.l + Math.min(fo, fc), K.o, K.c); } /* off screen, the old candles are shaped into a hill (or a dip) whose top is the old high */
      var b = ix; for (k = ix; k < n0 - 1; k++) if (!L[k].sw && (up ? L[k].h > L[b].h : L[k].l < L[b].l)) b = k; /* never the wick of an earlier liquidation */ var lv = up ? L[b].h : L[b].l; /* the real extreme from there to now */
      var to = up ? lv + sp * (0.02 + Math.random() * 0.03) : lv - sp * (0.02 + Math.random() * 0.03), back = cur.c - (to - cur.c) * Math.random() * 0.15;
      var n = { o: cur.c, c: cur.c, h: cur.c, l: cur.c, sw: { up: up, lv: lv, to: to, back: back, k: L[b], tr: tr, fr: fr } }; L.push(n); if (L.length > 60) L.shift(); chC.t0 = performance.now(); chC.dur = 3200; chC.tgt = back; chC.old = { lv: lv, up: up, t0: chC.t0, end: 0, k: L[b] }; if (navigator.vibrate) navigator.vibrate([15, 30, 15]); } /* zoom out to an old high (or low), a wick takes it, zoom back in */
    function chLiq(card, up, tr, fr) { var t = $(".mb-liq", card); if (!t) { card.insertAdjacentHTML("beforeend", '<div class="mb-liq"></div>'); t = $(".mb-liq", card); }
      var AM = [[4e6, 45e6], [45e6, 400e6], [400e6, 3e9]][tr || 0], u = Math.min(1, Math.max(0, (fr == null ? Math.random() : fr) * 0.85 + Math.random() * 0.15)), a = Math.exp(Math.log(AM[0]) + u * (Math.log(AM[1]) - Math.log(AM[0]))), /* the further the old level, the more gets liquidated */ s = a >= 1e9 ? "$" + (a / 1e9).toFixed(2) + "B" : "$" + (a / 1e6).toFixed(1) + "M";
      t.innerHTML = 'Congrats CZ, you just Liquidated<br><b style="color:var(--' + (up ? "down" : "up") + ')">' + s + '</b> worth of ' + (up ? "Shorts" : "Longs") + '!'; t.classList.add("on"); if (navigator.vibrate) navigator.vibrate(40); clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove("on"); }, 2800); }
    function chTick(now, el) { var card = $(".mb-chcard", el), svg = card && $("svg", card); if (!svg) return;
      var mv = function (o) { var big = Math.random() < 0.16; return o + (Math.random() - 0.49) * (big ? 110 : 30); }; /* now and then a big candle, as far as chance takes it: no floor, no ceiling */
      if (!chC) { var v = 100, L = []; for (var k = 0; k < 40; k++) { var o = v; v = mv(o); L.push({ o: o, c: v, h: Math.max(o, v) + Math.random() * 8, l: Math.min(o, v) - Math.random() * 8 }); } chC = { L: L, t0: now, dur: 1300 + Math.random() * 900, tgt: mv(v), c: null, sp: null }; }
      var q = Math.min(1, (now - chC.t0) / chC.dur), cur = chC.L[chC.L.length - 1];
      if (q >= 1 && cur.sw && !cur.sw.done) { cur.sw.done = 1; chLiq(card, cur.sw.up, cur.sw.tr, cur.sw.fr); if (chC.old) chC.old.end = now; } if (q >= 1) { var o2 = cur.c, n = { o: o2, c: o2, h: o2, l: o2 }; chC.L.push(n); if (chC.L.length > 60) chC.L.shift(); chC.t0 = now; chC.dur = 1300 + Math.random() * 900; chC.tgt = mv(o2); cur = n; q = 0; }
      if (cur.sw) { var w = cur.sw, a1 = Math.max(0, Math.min(1, (q - 0.36) / 0.28)), r = Math.max(0, (q - 0.64) / 0.36); cur.c = q < 0.64 ? cur.o + (w.to - cur.o) * (1 - Math.pow(1 - a1, 2)) + (q < 0.36 ? Math.sin(now / 90) * 1.5 : 0) : w.to + (w.back - w.to) * r * r * (3 - 2 * r); } /* first the view zooms out to the old level, then the wick takes it and the candle comes back */ else if (cur.god) { var gq = Math.min(1, q / 0.8), rq = Math.max(0, (q - 0.8) / 0.2); cur.c = cur.o + (chC.tgt - cur.o) * ((1 - Math.pow(1 - gq, 2)) * (1 + cur.rt) - cur.rt * rq * rq * (3 - 2 * rq) - (q < 0.15 ? cur.dp * Math.sin(Math.PI * q / 0.15) : 0)); } else cur.c = cur.o + (chC.tgt - cur.o) * (1 - Math.pow(1 - q, 2)) + Math.sin(now / 90) * 2 * (1 - q); cur.h = Math.max(cur.h, cur.c, cur.o); cur.l = Math.min(cur.l, cur.c, cur.o); /* the newest candle is still being printed */
      var lo = Infinity, hi = -Infinity, last = chC.L.length - 1, gi = -1; chC.L.forEach(function (k, i) { if (k.god && i < last) gi = i; }); chC.L.forEach(function (k, i) { if (i < gi || i === last || i < last - 13) return; var l = i === gi ? k.c : k.sw ? Math.min(k.o, k.c) : k.l, h = i === gi ? k.c : k.sw ? Math.max(k.o, k.c) : k.h; lo = Math.min(lo, l); hi = Math.max(hi, h); }); if (lo > cur.o) lo = cur.o; if (hi < cur.o) hi = cur.o; /* the view is set by the finished candles; after a God Candle only by its close and what came after, so its giant body runs out of the frame with every older candle */
      var swp = cur.sw && !cur.sw.done; var six = swp ? chC.L.indexOf(cur.sw.k) : -1; if (swp) { lo = Math.min(lo, cur.o, cur.sw.to); hi = Math.max(hi, cur.o, cur.sw.to); chC.L.forEach(function (k, i) { if (six > -1 && i >= six && i < last) { lo = Math.min(lo, k.sw ? Math.min(k.o, k.c) : k.l); hi = Math.max(hi, k.sw ? Math.max(k.o, k.c) : k.h); } }); } if (chC.nv == null) chC.nv = 12; var nvT = six > -1 ? Math.max(12, last - six + 3) : 12; chC.nv += (nvT - chC.nv) * (swp ? 0.07 : 0.05); /* the card zooms out in time too: the candles that made the old high come into view, all of them a little thinner */ /* the zoom out to the old level */ var tc = (lo + hi) / 2, ts = Math.max(160, (hi - lo) * 1.12), ez = swp ? 0.07 : 0.035; if (chC.c == null) { chC.c = tc; chC.sp = ts; } chC.c += (tc - chC.c) * ez; chC.sp += (ts - chC.sp) * ez; /* it follows the candles, later and slower than they move */
      var m = chC.sp * 0.06; if (cur.h - cur.l > chC.sp - 2 * m) { chC.sp = (cur.h - cur.l) / 0.88; m = chC.sp * 0.06; } if (cur.h > chC.c + chC.sp / 2 - m) chC.c = cur.h - chC.sp / 2 + m; if (cur.l < chC.c - chC.sp / 2 + m) chC.c = cur.l + chC.sp / 2 - m; /* the candle being formed is always fully in the frame */
      var top = chC.c + chC.sp / 2, Y = function (v) { return 5 + (top - v) / chC.sp * 160; }, n0 = chC.L.length, step = 312 / chC.nv, sx = Math.min(1, (now - chC.t0) / 320), sh = step * (1 - Math.pow(1 - sx, 3)), XA = function (i) { return 304 - (n0 - 1 - i) * step + step - sh; }, cw = Math.max(2, step * 14 / 26), /* the candles slide left only when a new one appears */ g = "", G = chC.sp / 4; if (chC.gA == null) chC.gA = chC.c; /* four grid lines, whatever the zoom */
      for (var gv = chC.gA + Math.ceil((top - chC.sp - chC.gA) / G + 0.001) * G; gv < top - 0.001; gv += G) g += '<line x1="0" x2="320" y1="' + Y(gv).toFixed(1) + '" y2="' + Y(gv).toFixed(1) + '" stroke="rgba(201,164,92,.13)" stroke-width="1"/>'; /* the grid moves with the view */
      /* the local high and low are tracked (chLv) but not drawn */
      var od = chC.old, vl = ""; if (od) { var oa = od.end ? 1 - (now - od.end) / 900 : Math.min(1, (now - od.t0) / 400); if (oa <= 0) chC.old = null; else { var oy = Y(od.lv).toFixed(1), oi = chC.L.indexOf(od.k), ox = (XA(n0 - 1) - cw / 2 - 2).toFixed(1); g += '<line x1="' + (oi > -1 ? Math.max(0, XA(oi)) : 0).toFixed(1) + '" x2="' + ox + '" y1="' + oy + '" y2="' + oy + '" stroke="#e0b04f" stroke-opacity="' + (0.6 * oa).toFixed(2) + '" stroke-width="1" stroke-dasharray="4 3"/>';
          if (!od.hit && (od.up ? cur.h >= od.lv : cur.l <= od.lv)) { od.hit = now; od.hk = cur; } /* Dami 12-18: the moment the wick takes the old high (or low), a vertical dashed line marks the spot, else it is very hard to see */
          if (od.hit) { var hi2 = chC.L.indexOf(od.hk), va = oa * Math.min(1, (now - od.hit) / 180); if (hi2 > -1) { var vx = XA(hi2).toFixed(1); vl = '<line x1="' + vx + '" x2="' + vx + '" y1="0" y2="170" stroke="#e0b04f" stroke-opacity="' + (0.75 * va).toFixed(2) + '" stroke-width="1" stroke-dasharray="4 3"/><circle cx="' + vx + '" cy="' + oy + '" r="2.6" fill="#e0b04f" fill-opacity="' + va.toFixed(2) + '"/>'; } } } } /* the old level, only while it is being taken */
      svg.innerHTML = g + chC.L.map(function (k, i) { var x = XA(i); if (x < -12) return ""; var up = k.c >= k.o, c = up ? "var(--up)" : "var(--down)", t = Y(Math.max(k.o, k.c)), h = Math.max(2, Math.abs(Y(k.o) - Y(k.c)));
        return '<line x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + Y(k.h).toFixed(1) + '" y2="' + Y(k.l).toFixed(1) + '" stroke="' + c + '" stroke-width="1.5"/><rect x="' + (x - cw / 2).toFixed(1) + '" y="' + t.toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + c + '" rx="1"/>'; }).join("") + vl; } /* the break line lies over the candles, so the wick never hides it */
    function sway(now) { var jm = now < jumpTo; $$(".mb-tp").forEach(function (el, i) { if (el._cap) return; if (Math.abs(posOf(i) - page) > 1) { if (!jm) return; var r = el.getBoundingClientRect(); if (r.right <= 0 || r.left >= innerWidth) return; } tpDraw(el, i, now); }); } /* during a long glide the cards passing by are alive too */
    function tpDraw(el, i, now) { var s = now / 1000; if (!$(".mb-board", el)) { if ($(".mb-t2", el)) t2Anim(now, el); else if ($(".mb-fgs", el)) fgAnim(now, el); else if ($(".mb-cal", el)) calAnim(now, el); else if ($(".mb-dxs", el)) dxAnim(now, el); else if ($(".mb-stk", el)) stkAnim(now, el); else if ($(".mb-bn", el)) bnAnim(now, el); else if ($(".mb-snp", el)) snpAnim(now, el); else domAnim(now, el); return; } if ($(".mb-chcard", el)) chTick(now, el); var ry = -16 + Math.sin(s * 0.9 + i) * 9 + tilt.y * 18, rx = 10 + Math.sin(s * 1.3 + i) * 4 - tilt.x * 14, b = $(".mb-board", el);
      b.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(" + (Math.sin(s * 1.1 + i) * 5).toFixed(1) + "px)"; $(".mb-gl", el).style.backgroundPosition = (50 + ry * 3) + "% 0"; $(".mb-floor", el).style.transform = "translateX(" + (-ry * 0.8).toFixed(1) + "px) scaleX(" + (1 - Math.abs(ry) / 90).toFixed(3) + ")"; }
    function homeOk(e) { var cs = document.getElementById("chart-screen"); return !H.classList.contains("mb-land") && !$(".mb-sheet.on") && !BS.on() && (!cs || cs.hidden) && !e.target.closest("#mb-bar, input, .mb-search, #chart-screen, #mb-bs, #mb-bsbg, #mb-favm, .pf-sh, .mb-pfw"); } /* a swipe inside Charts, a sheet or a window never moves the pages behind it */
    document.addEventListener("pointerdown", function (e) { if (!homeOk(e)) return; hs = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, lock: null, id: e.pointerId, tgt: e.target }; });
    document.addEventListener("pointermove", function (e) { if (!hs) return; if (e.pointerType === "mouse" && !e.buttons) return hEnd({ type: "lost" }); var dx = e.clientX - hs.x, dy = e.clientY - hs.y;
      if (!hs.lock && Math.hypot(dx, dy) > 8) { hs.lock = Math.abs(dx) > Math.abs(dy) * 1.5 ? "x" : "y"; if (hs.lock === "x") try { document.documentElement.setPointerCapture(hs.id); } catch (er) {} }
      if (hs.lock !== "x") return; if ((page === 0 && dx > 0) || (page === TABS.length && dx < 0)) dx *= 0.3; hs.dx = dx; lay(dx); });
    function hEnd(e) { if (!hs) return; var s = hs; hs = null;
      if (!s.lock) { var tp = s.tgt.closest && s.tgt.closest(".mb-tp"); if (tp && e.type === "pointerup" && page !== L && Date.now() - t2Eat > 400) { var t = TABS[+tp.dataset.t]; tapEat(); if (t.box) tabEnter(t); else t.btn.click(); } return; }
      if (s.lock !== "x") return; hEnd.at = Date.now(); var W = paneW(), v = s.dx / Math.max(1, performance.now() - s.t);
      if ((s.dx < -W * 0.25 || v < -0.5) && page < TABS.length) page++; else if ((s.dx > W * 0.25 || v > 0.5) && page > 0) page--; lay(0, true); if (navigator.vibrate) navigator.vibrate(8); }
    document.addEventListener("pointerup", hEnd); document.addEventListener("pointercancel", hEnd);
    /* Dami 12-18: a finger tap on a tab card opens the tab on pointerup, but the phone sends its mouse events and the click only after that, to whatever now sits under the finger
       (in Charts: the asset tile under the thumb, which opened ETHUSD or XLMUSD). Everything that belongs to that one tap is eaten, so the tab simply opens. */
    function tapEat() { var t0 = Date.now(), ts = ["mousedown", "mouseup", "click", "dblclick", "touchend"], eat = function (ev) { if (Date.now() - t0 > 700) return off(); if (!ev.isTrusted) return; ev.stopPropagation(); ev.stopImmediatePropagation(); if (ev.cancelable) ev.preventDefault(); if (ev.type === "click") off(); },
      off = function () { ts.forEach(function (x) { window.removeEventListener(x, eat, true); }); }; ts.forEach(function (x) { window.addEventListener(x, eat, true); }); setTimeout(off, 700); }
    function lost() { gEnd(); hEnd({ type: "lost" }); } /* the mouse let go outside the phone, or the window lost focus: no press is left hanging */
    window.addEventListener("blur", lost); document.documentElement.addEventListener("mouseleave", lost); document.addEventListener("visibilitychange", function () { if (document.hidden) lost(); });
    document.addEventListener("click", function (e) { if (e.isTrusted && Date.now() - (hEnd.at || 0) < 50) e.stopPropagation(); }, true);
    var tabCss = document.createElement("style"); document.head.appendChild(tabCss);
    function tabEnter(t) { tabClose(); openTab = t; if (t.btn.classList.contains("active")) t.btn.click(); t.btn.click(); /* laid out again for the phone */
      tabCss.textContent = "html.mob.mb-tab .pinned-col > :not(#mb-top):not(#" + t.box.id + ") { display: none !important; } html.mob.mb-tab #" + t.box.id + " { display: block !important; }";
      $("#mb-ttl").textContent = "CoinAtlas"; $("#mb-tsub").textContent = t.btn.textContent.trim(); brandSync(); /* in a tab: logo + CoinAtlas, the tab's name centred below */ H.classList.remove("mb-coin", "mb-det"); H.classList.add("mb-land", "mb-tab"); col.scrollTop = 0; }
    function tabClose() { if (openTab && openTab.btn.classList.contains("active")) openTab.btn.click(); openTab = null; }
    /* Sentiment Squares: a tap on a square closes the tab, slides over to the list and scrolls to that coin's row, which lights up light grey for a moment */
    document.addEventListener("click", function (e) { var sq = e.target.closest && e.target.closest("#sq-container .sqm-sq"); if (!sq || !H.classList.contains("mb-tab")) return;
      var c = coins[+sq.dataset.i]; if (!c) return; e.stopImmediatePropagation(); e.preventDefault();
      var i = displayCoins.findIndex(function (x) { return x.symbol === c.symbol; }); if (isWide()) { if (i > -1) openCoin(i); return; } closeLand(); page = L; setTimeout(function () { lay(0, true); }, 120);
      setTimeout(function () { var tr = i > -1 && rowsEl.querySelector('tr[data-i="' + i + '"]'); if (!tr) return;
        smoothScrollTo(tr, "center"); Array.prototype.forEach.call(rowsEl.querySelectorAll("tr.mb-hl"), function (r) { r.classList.remove("mb-hl", "mb-hlo"); });
        setTimeout(function () { tr.classList.add("mb-hl"); void tr.offsetWidth; setTimeout(function () { tr.classList.add("mb-hlo"); setTimeout(function () { tr.classList.remove("mb-hl", "mb-hlo"); }, 1300); }, 700); }, 450); }, 600); }, true);
    lay(0);
    window.CoinAtlasMobile = { tabs: TABS.map(function (t) { return t.btn.id; }), open: function (i) { var t = TABS[i]; if (t.box) tabEnter(t); else t.btn.click(); }, page: function (i) { page = i; lay(0); }, coin: function (i) { openCoin(i); }, chart: function () { return typeof chChart !== "undefined" ? chChart : null; }, card: function () { return chC; }, ttFx: function (from, to) { ttWarp(from, to, function () { ttReveal(!!to, function () { var b = document.body; b.classList.toggle("tt-on", !!to); b.classList.toggle("tt-" + ttTone(), !!to); }); }); } }; /* for checking every page at once */
    var pageName = function (i) { var t = tabAt(i); return t ? t.btn.textContent.trim() : "Asset List"; };
    /* ---- the Export button in the bar: every screen has a name (Portfolio Manager, Sentiment Squares, Asset:RENDER); the button opens that screen's own export ---- */
    function screenId() { var cs = document.getElementById("chart-screen"); if (cs && !cs.hidden && cs.offsetParent) return "charts-btn"; if (H.classList.contains("mb-coin")) { var c = CLs()[idx]; return c ? "Asset:" + String(c.symbol).toUpperCase() : "List"; } if (H.classList.contains("mb-tab")) return openTab ? openTab.btn.id : "List"; var tp = tabAt(page); return tp ? "preview:" + tp.btn.id : "List"; }
    function screenName() { var id = screenId(), up = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ""); }; if (/^Asset:/.test(id)) return "ASSET:" + up(id.slice(6)); if (id === "List") return "LIST";
      var pv = /^preview:/.test(id), tb = TABS.filter(function (x) { return x.btn.id === id.replace(/^preview:/, ""); })[0]; return (pv ? "TABPREVIEW:" : "TAB:") + up(tb ? tb.btn.textContent : id); }
    function screenNameOld() { var id = screenId(); if (/^Asset:/.test(id) || id === "List") return id; var t = TABS.filter(function (x) { return x.btn.id === id; })[0]; return t ? t.btn.textContent.trim() : id; }
    function dxRun(id) { expWide = false; dxPending(((DX.filter(function (d) { return d[0] === id; })[0] || [])[1] || "Export") + " Image"); Promise.resolve(dxGo(id, "live", "day")).catch(function () {}); }
    function exportHere() { var id = screenId(); hovOff(); if (/^preview:/.test(id)) { var ti = TABS.map(function (x) { return x.btn.id; }).indexOf(id.slice(8)); if (ti > -1) tpExport(ti); return; } /* on a tab's card: the card itself, still or as a looping GIF */
      if (/^Asset:/.test(id)) { var c = CLs()[idx]; if (c) { asC = c; asR = "today"; asOpen(2); var bx = $("#as-sh .pf-sh-box"); if (bx) bx.classList.add("mb-nob"); } return; } /* straight to this coin: no Back to the coin picker */
      var go = { "t200-btn": t2Share, "dom-btn": domShare, "fg-btn": function () { expWide = false; fgShare(); }, "fomc-btn": fomcShare, "stake-btn": function () { stkShareOpen(null); }, "mb-txtab-btn": function () { txPickOpen(); },
        "btc-btn": function () { dxPending("Bitcoin Network Image", "Loading blocks, release and newsletter…"); dxBtcImg(); }, "sq-btn": function () { dxRun("sq"); }, "ratio-btn": function () { dxRun("ratio"); }, "List": function () { dxRun("default"); },
        "pf-btn": function () { var tile = document.querySelector('#dx-container [data-dxx="portfolio"]'); if (!tile || !tile.offsetParent) { var dt0 = TABS.filter(function (x) { return x.btn.id === "dx-btn"; })[0]; if (dt0) { tabEnter(dt0); setTimeout(function () { var t2 = document.querySelector('#dx-container [data-dxx="portfolio"]'); if (t2) { t2.scrollIntoView({ block: "center" }); t2.click(); } }, 450); } return; } tile.click(); /* the Portfolio tile of Data Export, its four choices */ var m = document.getElementById("dx-pf-m"); if (m && !m.hidden) { var bb = $("#mb-bar").getBoundingClientRect(); m.style.left = Math.max(8, (innerWidth - m.offsetWidth) / 2) + "px"; m.style.top = Math.max(8, bb.top - m.offsetHeight - 10) + "px"; } } }[id];
      if (go) { expWide = false; go(); return; }
      var dt = TABS.filter(function (x) { return x.btn.id === "dx-btn"; })[0]; if (dt && id !== "dx-btn") tabEnter(dt); } /* Charts, Snapshots, Data Export: no export of their own, the Data Export tab */
    /* ---- the export of a tab's card (Dami 12-11): never a recording of the live page. The card's gimmick is played again on its own clock, frame by frame, from a clean start
       (a random variant each time), and laid into a 9:16 share picture: the whole picture in CoinAtlas grey, so it fills a phone screen; logo, title and the gimmick in the middle,
       so the small preview on X shows them too. Calendar: the first frame is today's sheet, drawn when you export (always the right day), then it goes back to a random day in
       history and today drops back onto the pad: the GIF loops without a cut ---- */
    var TP_FPS = 12.5, TPW = 360, TPH = 640, gifE0 = txGifEncode; txGifEncode = function (f, w, h, d, secs) { return gifE0(f, w, h, d, tkC && tkC.tpOnce ? 0.01 : secs); }; /* a card GIF is one run of its gimmick, no repeats inside the file */
    function tpKind(el) { return $(".mb-cal", el) ? "cal" : $(".mb-t2", el) ? "t2" : $(".mb-fgs", el) ? "fg" : $(".mb-dxs", el) ? "dx" : $(".mb-stk", el) ? "stk" : $(".mb-bn", el) ? "bn" : $(".mb-snp", el) ? "snp" : $(".mb-dom", el) ? "dom" : $(".mb-chcard", el) ? "ch" : "soon"; }
    function vAt(v, fn) { var P = window.performance, own = Object.prototype.hasOwnProperty.call(P, "now"), old = P.now, tx = tilt.x, ty = tilt.y; /* the card's code runs on the export's clock, the phone held still */
      try { Object.defineProperty(P, "now", { value: function () { return v; }, configurable: true, writable: true }); } catch (e) {}
      tilt.x = tilt.y = 0; try { return fn(); } finally { try { if (own) P.now = old; else delete P.now; } catch (e) {} tilt.x = tx; tilt.y = ty; } }
    function tpEll(g, x, y, rx, ry, stops) { g.save(); g.translate(x, y); g.scale(rx, ry); var gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); }); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
    function tpComp(st, kind, S) { /* the stage drawn by hand: its canvases, their shadows and the lit floor; nothing of the page around it */
      var sr = st.getBoundingClientRect(), f = sr.width / (st.offsetWidth || sr.width), M = kind === "dom" ? { l: 260, r: 260, t: 300, b: 260 } : { l: 60, r: 60, b: kind === "snp" ? 180 : 60, t: kind === "dx" ? 420 : kind === "t2" ? 230 : kind === "stk" || kind === "bn" || kind === "snp" ? 400 : 110 };
      var c = document.createElement("canvas"); c.width = Math.round((sr.width + M.l + M.r) * S); c.height = Math.round((sr.height + M.t + M.b) * S); var g = c.getContext("2d"); g.scale(S, S); g.translate(M.l, M.t);
      [].forEach.call(st.children, function (n) { var r = n.getBoundingClientRect(); if (!r.width || !r.height) return; var x = r.left - sr.left, y = r.top - sr.top;
        if (n.classList.contains("mb-dsh")) { var op = +(n.style.opacity || getComputedStyle(n).opacity); if (op > 0) { g.save(); g.globalAlpha = Math.min(1, op); tpEll(g, x + r.width / 2, y + r.height / 2, r.width / 2, r.height / 2, [[0, "rgba(0,0,0,.95)"], [.55, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,0)"]]); g.restore(); } }
        else if (n.tagName === "CANVAS") g.drawImage(n, x, y, r.width, r.height); });
      return c; }
    function tpBox(c) { var w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = -1, y1 = -1; /* where something is drawn, the soft edge of a shadow too */
      for (var y = 0; y < h; y += 2) for (var x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      return x1 < 0 ? null : [x0, y0, Math.min(w, x1 + 2), Math.min(h, y1 + 2)]; }
    function tpCrop(c, b) { var k = document.createElement("canvas"); k.width = b[2] - b[0]; k.height = b[3] - b[1]; k.getContext("2d").drawImage(c, -b[0], -b[1]); return k; }
    function tpWrap(g, txt, w) { var out = [], line = ""; String(txt).split(/\s+/).forEach(function (wd) { var t = line ? line + " " + wd : wd; if (g.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; }); if (line) out.push(line); return out; }
    function tpExport(ti) { var t = TABS[ti], el = $$(".mb-tp")[ti], st = el && $(".mb-stage", el); if (!t || !st) return; var name = t.btn.textContent.trim(), bg = getComputedStyle(document.body).backgroundColor || "#121211", kind = tpKind(el), still = kind === "soon";
      dxPending(name + " Preview", "Playing the animation…"); var S = 1.5, SP = 3, DT = 1000 / TP_FPS, V0 = performance.now(), fr = [], poster = null, U = null, end = still ? V0 : V0 + 20000, trig = null, o = null, sw = null, lore = null;
      var logo = new Image(), sv0 = document.getElementById("logo-svg"), lg = new Promise(function (ok) { if (!sv0) return ok(); logo.onload = logo.onerror = function () { ok(); }; logo.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#e8e2da" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + sv0.innerHTML.replace(/var\(--fg\)/g, "#e8e2da").replace(/var\(--bg\)/g, "#121211") + '</svg>'); });
      el._cap = 1; var liqEl = function () { return $(".mb-liq", el); };
      /* a clean start: the card at rest, then its gimmick */
      vAt(V0, function () { tpDraw(el, ti, V0);
        if (kind === "cal" && (o = calS)) { o.tears = []; o.cur = 0; o.drop = null; o.evOff = null; o.sc = {}; o.busy = 0; o.seen = V0; }
        else if (kind === "t2" && (o = t2S)) { o.flip = null; o.face = 0; var want = [0.6, 0.86, 1.18][Math.floor(Math.random() * 3)], v = Math.max(-1, Math.min(1, ((want - 0.42) / 0.92 - 0.5) * 2)); o.ts0 = (Math.asin(v) - o.ph) / 0.5; o.ts = o.ts0; } /* small, middle or big: each flips its own way */
        else if (kind === "fg" && (o = fgS)) { o.hold = null; o.tint = null; o.unt = 0; o.sp = []; }
        else if (kind === "dx" && (o = dxS)) { o.gim = 0; o.up = 0; o.out = []; o.drift = null; dxStart(V0); o.minis = []; o.seen = V0; }
        else if (kind === "dom" && (o = domS)) { domReset(V0); o.next = V0 + 1e9; o.last = V0; }
        else if (kind === "stk" && (o = stkS)) { if (o.gim) stkGimEnd(o); stkStart(o, V0); }
        else if (kind === "bn" && (o = bnS)) { if (o.gim) bnGimEnd(o); o.m = 0; o.last = V0; o.L = 2; o.parts = []; o.shk = null; o.flash = 0; o.spec = null; o.hit = -1; o.seen = V0; } /* two rounds, two blocks that repeat: the GIF loops */
        else if (kind === "snp" && (o = snpS)) { if (o.gim) snpGimEnd(o); o.m = 0; o.L = 2; o.last = V0; o.seen = V0; } /* two datasets, then the first again: the GIF loops */
        else if (kind === "ch") { var lq = liqEl(); if (lq) { clearTimeout(lq._tm); lq.classList.remove("on"); } } });
      function step(v) { var r = v - V0; vAt(v, function () {
          if (!trig && !still && r >= (kind === "ch" ? 900 : 650)) { trig = v; /* the gimmick, a random variant of it */
            if (kind === "cal") { calTear({ quiet: 1, hold: 3800 }); if (o && o.drop) { var P = 2 * Math.PI / 0.9 * 1000, need = o.drop.t0 + 700 + 300 - V0; end = V0 + Math.ceil(need / P) * P; lore = { ev: o.ev, a: o.evAt + 250, b: o.drop.t0 }; } } /* a whole number of its sways: the last frame leads into the first */
            else if (kind === "t2") { t2Flip({ quiet: 1 }); end = v + (o && o.flip ? o.flip.dur : 2000) + 900; }
            else if (kind === "fg") { fgFlip(); end = v + 3400 + 1900; }
            else if (kind === "dx") { dxHold({ quiet: 1 }); end = v + 16000; }
            else if (kind === "stk") { end = V0 + STK.CYC - DT * 0.5; }
            else if (kind === "bn") { end = V0 + 2 * BN.P - DT * 0.5; }
            else if (kind === "snp") { end = V0 + 2 * SNP.P - DT * 0.5; } /* one whole round: the last frame leads into the first */
            else if (kind === "dom") { var NF = Math.ceil((v - V0 + DOMT.end + 450) / DT); end = V0 + (NF - 0.5) * DT; domGo(v, null, NF * DT / 1000); } /* a random coin blows up; the frames are a whole loop: the last leads into the first */
            else if (kind === "ch") { chSweep(); var L = chC && chC.L, c = L && L[L.length - 1]; sw = c && c.sw ? c.sw : null; end = v + (sw ? 9000 : 3000); } }
          if (kind === "t2" && o && !o.flip) o.ts = o.ts0; /* it keeps its size */
          tpDraw(el, ti, v);
          if (kind === "dx" && trig && o && !o.gim && end > v + 400) end = v + 400; /* it stood up again */
          if (kind === "ch") { var lq2 = liqEl(); if (lq2) clearTimeout(lq2._tm); if (sw && sw.done && !sw.endAt) { sw.endAt = v; end = v + 2600; } } }); }
      Promise.all([loadH2C(), lg]).then(function (a) { var h2c = a[0], board = !!$(".mb-board", el);
        var shot = function (sc) { return board ? h2c(st, { backgroundColor: null, scale: sc, useCORS: true, logging: false, onclone: function (doc) { [].forEach.call(doc.querySelectorAll('.mb-floor, .mb-dsh'), function (e) { var v = doc.defaultView.getComputedStyle(e).backgroundImage; if (v.indexOf('closest-side') > -1) e.style.backgroundImage = v.replace('closest-side', '50% 50% at 50% 50%'); }); }, ignoreElements: function (n) { return !(n.contains(st) || st.contains(n)) && !/^(HEAD|STYLE|LINK|META|TITLE)$/.test(n.tagName); } }) : Promise.resolve(tpComp(st, kind, sc)); };
        return (function next(k) { var v = V0 + k * DT; if (k > 0 && (v > end || k > 240)) return Promise.resolve(); step(v);
          dxStep("Playing the animation… " + Math.min(99, Math.round((v - V0) / Math.max(1, end - V0) * 100)) + "%", 5 + 85 * Math.min(1, (v - V0) / Math.max(1, end - V0)));
          var la = 0; if (lore) { var q = v; la = q < lore.a ? 0 : q < lore.a + 300 ? (q - lore.a) / 300 : q < lore.b - 300 ? 1 : q < lore.b ? (lore.b - q) / 300 : 0; }
          return (k === 0 ? shot(SP).then(function (c) { poster = c; }) : Promise.resolve()).then(function () { return shot(S); }).then(function (c) { var b = tpBox(c);
            if (b) { U = U ? [Math.min(U[0], b[0]), Math.min(U[1], b[1]), Math.max(U[2], b[2]), Math.max(U[3], b[3])] : b.slice(); fr.push({ c: tpCrop(c, b), x: b[0], y: b[1], la: la, core: k === 0 || (kind === "dx" && trig && v < trig + 2100) || (kind === "dom" && !trig) }); } else fr.push({ c: null, la: la });
            return new Promise(function (ok) { setTimeout(ok, 0); }); }).then(function () { return next(k + 1); }); })(0); })
      .then(function () { el._cap = 0; tpReset(kind);
        if (!U) U = [0, 0, 2, 2]; var N = fr.length, FF = getComputedStyle(document.body).fontFamily, uw = (U[2] - U[0]) / S, uh = (U[3] - U[1]) / S, hasL = !!lore;
        var AY = 172, AW = TPW - 28, AH = hasL ? 290 : 350, C = null; fr.forEach(function (f) { if (f.core && f.c) C = C ? [Math.min(C[0], f.x), Math.min(C[1], f.y), Math.max(C[2], f.x + f.c.width), Math.max(C[3], f.y + f.c.height)] : [f.x, f.y, f.x + f.c.width, f.y + f.c.height]; }); C = C || U; /* the card at rest (Data Export: until it lies on its back) */
        var f0 = { x: C[0], y: C[1], c: { width: C[2] - C[0], height: C[3] - C[1] } }, w0 = f0.c.width / S, h0 = f0.c.height / S;
        var rest = kind === "cal" || kind === "dx" || kind === "dom" || kind === "snp", sc = Math.min(rest ? Math.max(Math.min(AW / uw, AH / uh), Math.min(AW * 0.74 / w0, AH * 0.86 / h0)) : Math.min(AW / uw, AH / uh), 1.6), dw = uw * sc, dh = uh * sc; /* Calendar and Data Export: sized by the card at rest, the sheets and coins that fly off may leave the picture; the others: all of the gimmick in view */
        var dx = rest ? TPW / 2 - ((f0.x - U[0]) / S + w0 / 2) * sc : (TPW - dw) / 2, dy = rest ? AY + AH / 2 - ((f0.y - U[1]) / S + h0 / 2) * sc : AY + (AH - dh) / 2, art = null;
        var paint = function (g, f, hi) { g.fillStyle = bg; g.fillRect(0, 0, TPW, TPH); /* CoinAtlas grey, edge to edge */
          g.textBaseline = "alphabetic"; g.font = "700 23px " + FF; g.fillStyle = "#e8e2da"; g.textAlign = "left"; var tw = g.measureText("CoinAtlas").width, lx = (TPW - tw - 36) / 2; if (logo.width) g.drawImage(logo, lx, 99, 28, 28); g.fillText("CoinAtlas", lx + 36, 121); /* line 1: logo + CoinAtlas */
          g.textAlign = "center"; g.font = "700 18px " + FF; g.fillStyle = "rgba(232,226,218,.88)"; g.fillText(name, TPW / 2, 150); /* line 2: the tab, centred */
          var K = g.getTransform().a, ac = art && art.width === Math.round(TPW * K) && art.height === Math.round(TPH * K) ? art : (art = document.createElement("canvas")); if (ac.width !== Math.round(TPW * K)) { ac.width = Math.round(TPW * K); ac.height = Math.round(TPH * K); }
          var a2 = ac.getContext("2d"); a2.setTransform(K, 0, 0, K, 0, 0); a2.clearRect(0, 0, TPW, TPH); a2.imageSmoothingQuality = "high";
          if (hi && poster) a2.drawImage(poster, U[0] * SP / S, U[1] * SP / S, uw * SP, uh * SP, dx, dy, dw, dh); else if (f && f.c) a2.drawImage(f.c, dx + (f.x - U[0]) / S * sc, dy + (f.y - U[1]) / S * sc, f.c.width / S * sc, f.c.height / S * sc);
          a2.globalCompositeOperation = "destination-in"; var mk = a2.createLinearGradient(0, 0, 0, TPH); mk.addColorStop(0, "rgba(0,0,0,0)"); mk.addColorStop(158 / TPH, "rgba(0,0,0,0)"); mk.addColorStop(196 / TPH, "#000"); mk.addColorStop(1, "#000"); a2.fillStyle = mk; a2.fillRect(0, 0, TPW, TPH); a2.globalCompositeOperation = "source-over"; /* what flies up fades out before the title */
          g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(ac, 0, 0); g.restore();
          if (hasL && f && f.la > 0 && !hi) { g.save(); g.globalAlpha = Math.min(1, f.la); g.textAlign = "center"; g.font = "700 17px " + FF; g.fillStyle = "#e0b04f"; g.fillText(lore.ev[1], TPW / 2, AY + AH + 26); /* the day in history, as on the card */
            g.font = "500 13.5px " + FF; g.fillStyle = "rgba(232,226,218,.82)"; tpWrap(g, lore.ev[2], TPW - 60).slice(0, 3).forEach(function (ln, j) { g.fillText(ln, TPW / 2, AY + AH + 48 + j * 18); }); g.restore(); } };
        var t1 = performance.now(), DUR = N * DT, gifOn = function () { var b = document.getElementById("tk-gif"); return b && b.disabled; };
        dxStep("Done", 100); var ov = document.getElementById("pf-sh"); if (ov) ov.hidden = true;
        tkOpen({ title: name, tpOnce: 1, still: still, baseW: TPW, gifN: N, gifD: Math.round(100 / TP_FPS), gifK: 1.5, frame: function (th, K) { var hi = still || K > 2.2, i = gifOn() ? Math.round(th / (2 * Math.PI) * N) % N : Math.floor(((performance.now() - t1) % DUR) / DT) % N; /* the PNG: the first frame, sharp */
            var c = document.createElement("canvas"); c.width = Math.round(TPW * K); c.height = Math.round(TPH * K); var g = c.getContext("2d"); g.setTransform(K, 0, 0, K, 0, 0); paint(g, hi ? fr[0] : fr[i], hi); return c; },
          name: function (ext) { return "coinatlas-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + new Date().toISOString().slice(0, 10) + "." + ext; } }); })
      .catch(function () { el._cap = 0; tpReset(kind); var im = document.getElementById("pf-sh-img"); if (im) im.innerHTML = '<div class="pf-sh-wait">The animation could not be recorded. Please try again.</div>'; }); }
    function tpReset(kind) { var n = performance.now(); try { /* back on the real clock: the card carries on from rest */
      if (kind === "cal" && calS) { var o = calS; o.tears = []; o.cur = 0; o.drop = null; o.evOff = null; o.sc = {}; o.busy = 0; o.seen = n; }
      else if (kind === "t2" && t2S) { t2S.flip = null; t2S.last = null; }
      else if (kind === "fg" && fgS) { fgS.hold = null; fgS.tint = null; fgS.unt = 0; fgS.last = null; fgS.next = 0; fgS.sp = []; }
      else if (kind === "dx" && dxS) { dxS.gim = 0; dxS.up = 0; dxS.out = []; dxS.drift = null; dxStart(n); dxS.seen = n; }
      else if (kind === "dom" && domS) { domReset(n); domS.last = n; }
      else if (kind === "stk" && stkS) stkStart(stkS, n);
      else if (kind === "bn" && bnS) { bnS.L = 1e9; bnS.m = 0; bnS.last = n; bnS.parts = []; bnS.spec = null; bnS.hit = -1; }
      else if (kind === "snp" && snpS) { snpS.L = 1e9; snpS.m = 0; snpS.last = n; snpS.gim = null; }
      else if (kind === "ch" && chC) { chC.t0 = n; if (chC.old) chC.old.end = n; var lq = $(".mb-liq"); if (lq) setTimeout(function () { lq.classList.remove("on"); }, 600); } } catch (e) {} }
    $("#mb-dxb").onclick = exportHere;
    if (window.CoinAtlasMobile) window.CoinAtlasMobile.screen = screenName;
    function qnStrip() { var a = $("#mb-ttb").getBoundingClientRect(), b = $("#mb-dxb").getBoundingClientRect(); return [a.right + 10, b.left - 10]; } /* the whole bar between its two buttons */
    /* ---- Dami 12-10: the dots became a row of tab names. The page you are on sits in the middle, bright; its neighbours fade out to the sides.
       A tap on a name goes there; dragging the row slides through the names and the page follows. ---- */
    (function () { var D = $("#mb-dots"); if (!D) return; D.classList.add("mb-names", "mb-one");
      /* Dami 12-12 (latest): the bar shows the page you are on; press it and slide up or down (or tap it) and a wheel of all pages opens above it, like the Charts timeframe wheel.
         It goes round without end: after Snapshots comes BTC|ETH Ratio again. The band in the middle picks where you let go; the Asset List row has copper lines so the middle is clear. */
      D.innerHTML = '<button type="button" class="mb-curp" aria-label="Pages"><span class="mb-curt"></span><svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 6l3-3 3 3M2 10l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
      var P = $(".mb-curp", D), T = $(".mb-curt", D), N = TABS.length + 1, LI = ORDER.indexOf("LIST"), IH = 42, ROWS = 7, BAND = (ROWS - 1) / 2 * IH;
      function fit() { var st = qnStrip(); D.style.left = st[0] + "px"; D.style.right = (innerWidth - st[1]) + "px"; }
      function sync(anim) { fit(); var nm = pageName(page); if (T.textContent !== nm) { T.textContent = nm; if (anim !== false) { T.classList.remove("mb-cin"); void T.offsetWidth; T.classList.add("mb-cin"); } } }
      var lay0 = lay; lay = function (dx, anim) { lay0.apply(this, arguments); sync(!!anim); };
      var dr = document.createElement("div"); dr.id = "mb-pgd"; dr.innerHTML = '<div class="mb-pgd-w"><div class="mb-pgd-l"></div></div><div class="mb-pgd-b"></div>'; document.body.appendChild(dr);
      var dl = $(".mb-pgd-l", dr), its = [], off = 0, open = false, st = null, vel = 0;
      var h = ""; for (var c = -1; c <= 1; c++) for (var i = 0; i < N; i++) h += '<div class="mb-pgd-i' + (i === LI ? " mb-pgdl" : "") + '" data-i="' + (c * N + i) + '"><span>' + esc(pageName(i)) + '</span></div>'; dl.innerHTML = h; its = [].slice.call(dl.children); /* three rounds: the middle one is shown, the wheel jumps a round back unseen */
      function md(i) { return ((i % N) + N) % N; }
      function wrap() { var R = N * IH; while (off > R - IH * 0.5) { off -= R; if (st) st.o0 -= R; } while (off < -IH * 0.5) { off += R; if (st) st.o0 += R; } }
      function pos(o, anim) { off = o; if (!anim) wrap(); var R = N * IH; dl.style.transition = anim ? "transform .48s cubic-bezier(.45,0,.25,1)" : "none"; dl.style.transform = "translateY(" + Math.round(BAND - off - R) + "px)"; var n = Math.round(off / IH);
        its.forEach(function (it) { var i = +it.dataset.i, d = Math.abs(i * IH - off) / IH; it.classList.toggle("on", i === n); it.classList.toggle("cur", md(i) === page); it.style.opacity = Math.max(0.18, 1 - d * 0.28).toFixed(2); }); }
      function place() { var r = P.getBoundingClientRect(), W = 210; dr.style.left = Math.round(Math.max(8, Math.min(innerWidth - W - 8, r.left + r.width / 2 - W / 2))) + "px"; }
      function show() { if (open) return; open = true; place(); pos(page * IH, false); dr.classList.remove("on"); void dr.offsetWidth; dr.classList.add("on"); P.classList.add("on"); }
      function hide() { if (!open) return; open = false; dr.classList.remove("on"); P.classList.remove("on"); }
      var cmT = 0; function liveOff() { try { var m = getComputedStyle(dl).transform; if (m && m !== "none") return BAND - N * IH - new DOMMatrix(m).m42; } catch (er) {} return off; } /* Dami 12-13: glide slowly, change only after half a second at rest */
      function pick(i) { var k = md(i); clearTimeout(cmT); pos(i * IH, true); cmT = setTimeout(function () { if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} hide(); if (k !== page) { page = k; lay(0, "jump"); } }, 780); } /* Dami 12-13: the page wheel commits 0.3 s after the glide (was 0.5 s) */
      function down(e, inDr) { if (e.pointerType === "mouse" && e.button !== 0) return; e.stopPropagation(); e.preventDefault(); clearTimeout(cmT); var was = open; if (open) pos(liveOff(), false); else if (inDr) show();
        st = { id: e.pointerId, y0: e.clientY, o0: off, lt: performance.now(), t0: performance.now(), ly: e.clientY, moved: false, inDr: inDr, it: inDr && e.target.closest(".mb-pgd-i"), was: was, n: Math.round(off / IH) }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (er) {} dr.classList.add("press"); }
      function move(e) { if (!st || e.pointerId !== st.id) return; e.stopPropagation(); var dy = e.clientY - st.y0; if (Math.abs(dy) > 5 && !st.moved) { st.moved = true; if (!open) { show(); st.o0 = off; } } if (!st.moved) return; var now = performance.now(); vel = (e.clientY - st.ly) / Math.max(1, now - st.lt); st.ly = e.clientY; st.lt = now;
        pos(st.o0 - dy * (st.inDr ? 1 : 1.25), false); var n = Math.round(off / IH); if (n !== st.n) { st.n = n; if (navigator.vibrate) try { navigator.vibrate(4); } catch (er) {} } }
      function up(e) { if (!st || (e && e.pointerId !== st.id)) return; e.stopPropagation(); var s = st; st = null; dr.classList.remove("press");
        if (s.moved) { pick(Math.round((off - vel * 60) / IH)); return; } if (s.inDr && s.it) { pick(+s.it.dataset.i); return; } if (!s.inDr) { hide(); if (performance.now() - s.t0 < 600) tiles(); } } /* Dami 12-18: a tap on the name = all pages as tiles from below; sliding turns the wheel */
      function tiles() { var l = []; for (var i = 0; i < N; i++) l.push({ t: pageName(i), on: i === page, cls: i === LI ? "mb-wtl-l" : "" }); mbTiles(l, { cols: 3, pick: function (k) { if (k !== page) { page = k; lay(0, "jump"); } } }); }
      P.addEventListener("pointerdown", function (e) { down(e, false); }); dr.addEventListener("pointerdown", function (e) { down(e, true); });
      [P, dr].forEach(function (el) { el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); });
      dr.addEventListener("wheel", function (e) { e.preventDefault(); var n = Math.round(off / IH) + (e.deltaY > 0 ? 1 : -1); pos(n * IH, true); clearTimeout(dr._wt); dr._wt = setTimeout(function () { pick(n); }, 450); }, { passive: false });
      document.addEventListener("pointerdown", function (e) { if (open && !e.target.closest("#mb-pgd, .mb-curp")) hide(); }, true);
      D.addEventListener("click", function (e) { e.stopPropagation(); }, true);
      window.addEventListener("resize", function () { sync(false); if (open) place(); });
      requestAnimationFrame(function () { sync(false); }); })();
    /* ---- the iPad held sideways (Dami 12-29): the list on the left, the chosen coin beside it. Another page or tab takes the coin's place; back on the Asset List the coin returns ---- */
    (function () { var home = 0, was = page, mark = document.createElement("style"); document.head.appendChild(mark);
      function land() { return H.classList.contains("mb-land"); }
      function flag() { H.classList.toggle("mb-home", isWide() && page === L && land() && H.classList.contains("mb-coin") && !coinFrom); mark.textContent = isWide() && land() && H.classList.contains("mb-coin") && !coinSrc && idx >= 0 ? 'html.mob #rows tr[data-i="' + idx + '"] td { background: rgba(201,164,92,.10); }' : ""; }
      function back() { if (!isWide() || page !== L || land()) return; if (!displayCoins.length) { clearTimeout(back.tm); back.tm = setTimeout(back, 300); return; } openCoin(Math.min(home, displayCoins.length - 1)); }
      var lay1 = lay; lay = function (dx, anim) { lay1.apply(this, arguments); if (dx) return; var ch = page !== was; was = page; if (!isWide()) return; if (page === L) back(); else if (ch && land()) closeLand(); flag(); };
      var open1 = openCoin; openCoin = function (i, list, from) { if (isWide() && !from) { if (H.classList.contains("mb-tab")) tabClose(); if (!list) home = i; if (page !== L) { page = L; H.classList.add("mb-land", "mb-coin"); lay(0, true); } } open1.apply(this, arguments); flag(); };
      var set1 = setCoin; setCoin = function (i) { set1.apply(this, arguments); if (!isWide() || coinSrc) return flag(); home = i; flag(); var tr = rowsEl.querySelector('tr[data-i="' + i + '"]'); if (!tr) return; var r = tr.getBoundingClientRect(), t = sbx ? sbx.getBoundingClientRect().bottom + 34 : 120, b = $("#mb-bar").getBoundingClientRect().top; /* swiping the coin: its row comes along */
        if (r.top < t || r.bottom > b) window.scrollBy({ top: r.top < t ? r.top - t - 8 : r.bottom - b + 8, behavior: "smooth" }); };
      var close1 = closeLand; closeLand = function () { if (H.classList.contains("mb-home") && page === L) return; close1.apply(this, arguments); flag(); setTimeout(function () { back(); flag(); }, 480); };
      var tab1 = tabEnter; tabEnter = function () { tab1.apply(this, arguments); flag(); };
      var ww = isWide(); window.addEventListener("resize", function () { var w = isWide(); if (w !== ww) { ww = w; if (!w && H.classList.contains("mb-home")) { H.classList.remove("mb-home"); close1(); } } lay(0); flag(); }); /* turned upright: the list has the whole screen again */
      setTimeout(function () { lay(0); }, 0); })();
    document.addEventListener("dragstart", function (e) { e.preventDefault(); }); /* a native drag (an image, selected text) cancels the finger or mouse halfway */
    /* Dami 12-18: the old hold-and-slide on the bar is gone. It still worked inside a tab or coin view, where no page name is shown,
       and changed the page behind it (a stray "Snapshots" label popped up). The page pill and its wheel do this job now. */
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if ($(".mb-sheet.on")) sheet(null); else closeLand(); } });
    /* ---- Dami 12-11: an export preview shows up only when it is finished. While the chart is still loading (or being drawn), the Loading window stays over it: never a "Loading the chart…" inside the picture ---- */
    if (typeof tokFrame === "function") { var tokFrameR = tokFrame; tokFrame = function (o, th, K) { var cv = tokFrameR.apply(this, arguments), ok = true;
      try { var W = expWide ? 820 : 400, sw0 = expWide ? W - 22 - (22 + 320) : W - 44, sk = o && o.html ? tokShots[o.shotKey + "|" + sw0] : null; ok = !o ? true : o.html ? !!(sk && sk.cv) : ((o.pts && o.pts.length > 1) || !!o.empty && !/^Loading/.test(o.empty)); } catch (er) { ok = true; }
      var im = document.querySelector(".pf-sh:not([hidden]) .pf-sh-img"); if (im) { if (!im._mbT0 || !im.isConnected) im._mbT0 = Date.now(); if (!ok && Date.now() - im._mbT0 > 15000) ok = true; /* never stuck: after 15 s it shows what it has */
        var w = im.querySelector(".mb-wov"); if (!ok && !w) { im.insertAdjacentHTML("beforeend", '<div class="pf-sh-wait dx-wait mb-wov"><i class="dx-spin"></i>Loading…</div>'); } else if (ok && w) w.remove(); im.classList.toggle("mb-wait", !ok); }
      return cv; }; }

    /* Dami 12-20: the last price label on the right takes the colour of the last candle. Green or red as before; on the BTC|ETH Ratio the Reading's colour of that day:
       grey = Neutral, orange = ETH overvalued, blue = BTC overvalued, the same shade as the line there (it was the black of a graph). */
    (function () { if (typeof chBadgeTick !== "function") return; var t0 = chBadgeTick, key = "";
      chBadgeTick = function () { t0.apply(this, arguments);
        var c = null; if (chAsset && chAsset.src === "ratio" && chChart && !chBadge.hidden) { try { var ind = chChart.getIndicatorByPaneId("candle_pane", "caRatio"), R = ind && ind.result; c = R && R.length && R[R.length - 1] && R[R.length - 1].c; } catch (er) { c = null; } }
        if (c) { var k = chBadgeBg + "|" + c; if (k !== key) { key = k; chBadge.style.background = c; } } /* chBadgeBg keeps the old value, so the original does not paint over it every frame */
        else if (key) { key = ""; chBadgeBg = ""; } }; /* another chart: the original paints its own colour again */
    })();

      /* Dami 12-20: Staking's search bar stays under the tab title; once it sits there, its card-coloured edge reaches up to the title, so no row shows above it */
    (function () { var f = function () { var q = document.getElementById("stk-q"); if (!q) return; var c = q.parentElement.getBoundingClientRect().top; q.classList.toggle("mb-stuck", c < parseFloat(getComputedStyle(q).top) - 20); }; /* the card has scrolled up past the bar */
      document.addEventListener("scroll", f, { capture: true, passive: true }); document.addEventListener("input", function () { setTimeout(f, 0); }, true); })(); /* typing draws the list anew */

})();
