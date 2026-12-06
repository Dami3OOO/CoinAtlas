
  /* ===== The boards of the tabs on mobile: each tab's sign, drawn in the Dot Matrix style of the coins =====
     A picture is drawn small (one unit = one dot), then every dot is read and set as a square with a gap,
     the same way the coins are drawn. Dots the picture leaves empty stay as a faint grid. */
  function mbEmblem(id, cv) {
    var C = 48, R = 30, U = 10; /* 48 x 30 dots */
    var src = document.createElement("canvas"); src.width = C * U; src.height = R * U; var g = src.getContext("2d");
    g.scale(U, U); g.lineCap = "round"; g.lineJoin = "round";
    var UP = "#4cc27a", DN = "#f0716a", BTC = "#f7931a", ETH = "#627eea", STB = "#2dd4bf", LAV = "#c4b5fd", GOLD = "#e0b04f", INK = "#e8e2da", MUT = "#6b625a", BLUE = "#60a5fa";
    var fill = function (c) { g.fillStyle = c; }, stroke = function (c, w) { g.strokeStyle = c; g.lineWidth = w || 1; };
    var rect = function (x, y, w, h, c) { fill(c); g.fillRect(x, y, w, h); }, disc = function (x, y, r, c) { fill(c); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    var line = function (pts, c, w) { stroke(c, w); g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); };
    var arc = function (x, y, r, a0, a1, c, w) { stroke(c, w); g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); };
    var pie = function (x, y, r, parts, hole) { var a = -Math.PI / 2; parts.forEach(function (p) { var b = a + p[0] * Math.PI * 2; fill(p[1]); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a, b); g.closePath(); g.fill(); a = b; }); if (hole) { g.save(); g.globalCompositeOperation = "destination-out"; disc(x, y, hole, "#000"); g.restore(); } };
    var D = {
      "sq-btn": function () { /* Sentiment Squares, until the real map is loaded: green squares left, red right, the front between them */
        var G = [[3, 3, 9], [13, 3, 7], [21, 3, 5], [3, 13, 6], [10, 13, 5], [16, 13, 4], [3, 20, 4], [8, 20, 3], [12, 20, 3], [16, 19, 4], [21, 9, 3], [21, 13, 3]];
        G.forEach(function (q) { rect(q[0], q[1], q[2] - 0.6, q[2] - 0.6, UP); }); rect(26.5, 2, 1.2, 26, INK);
        [[30, 3, 6], [37, 3, 4], [42, 3, 3], [30, 10, 4], [35, 10, 3], [39, 9, 3], [30, 15, 3], [34, 15, 3]].forEach(function (q) { rect(q[0], q[1], q[2] - 0.6, q[2] - 0.6, DN); }); },
      "fg-btn": function () { /* Fear & Greed: the gauge from fear (red) to greed (green), the needle in greed */
        var cols = [DN, "#f59e0b", "#facc15", "#a3e635", UP]; for (var k = 0; k < 5; k++) arc(24, 25, 15, Math.PI + k * Math.PI / 5 + 0.06, Math.PI + (k + 1) * Math.PI / 5 - 0.06, cols[k], 4.2);
        line([[24, 25], [32.5, 14]], INK, 1.6); disc(24, 25, 2.2, INK); },
      "ratio-btn": function () { /* BTC|ETH: the two coins with the bar between them */
        disc(13, 15, 9, BTC); line([[11, 7.5], [11, 22.5]], "#fff", 1.4); line([[13.6, 7.5], [13.6, 10]], "#fff", 1.2); line([[13.6, 20], [13.6, 22.5]], "#fff", 1.2); line([[11, 10], [15, 10], [16, 12], [15, 14.5], [11, 14.5]], "#fff", 1.4); line([[11, 14.5], [15.5, 14.5], [16.6, 17], [15.5, 20], [11, 20]], "#fff", 1.4);
        rect(23.3, 4, 1.6, 22, INK);
        fill(ETH); g.beginPath(); g.moveTo(35, 5); g.lineTo(41, 15.5); g.lineTo(35, 19); g.lineTo(29, 15.5); g.closePath(); g.fill(); g.beginPath(); g.moveTo(35, 20.5); g.lineTo(41, 17); g.lineTo(35, 25.5); g.lineTo(29, 17); g.closePath(); g.fill(); },
      "t200-btn": function () { /* TOTAL 200: the whole market rising, an area under its line */
        var P = [[3, 24], [8, 21], [12, 22], [17, 16], [21, 18], [26, 12], [31, 14], [36, 8], [40, 10], [45, 4]];
        fill("rgba(76,194,122,.28)"); g.beginPath(); g.moveTo(3, 27); P.forEach(function (p) { g.lineTo(p[0], p[1]); }); g.lineTo(45, 27); g.closePath(); g.fill(); line(P, UP, 1.6); rect(3, 27, 42, 0.9, MUT); },
      "dom-btn": function () { /* Dominance: the market split into Bitcoin, Ethereum, Stablecoins and the rest */
        pie(24, 15, 12.5, [[0.56, BTC], [0.13, ETH], [0.09, STB], [0.22, "#9ca3af"]], 6); },
      "fomc-btn": function () { /* Calendar: a page with its days, the next meeting in gold */
        rect(9, 4, 30, 23, "#2a2a28"); rect(9, 4, 30, 5, DN); rect(14, 2, 1.6, 4, INK); rect(32.4, 2, 1.6, 4, INK);
        for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) rect(11.2 + c * 3.9, 11 + r * 4, 2, 2, r === 2 && c === 4 ? GOLD : MUT); },
      "charts-btn": function () { /* Charts: candles going up */
        var K = [[6, 18, 22, 15, 24, 1], [11, 16, 19, 13, 21, 1], [16, 19, 16, 14, 21, 0], [21, 15, 11, 9, 17, 1], [26, 12, 14, 10, 16, 0], [31, 13, 8, 6, 15, 1], [36, 9, 5, 3, 11, 1], [41, 6, 8, 4, 10, 0]];
        K.forEach(function (k) { var col = k[5] ? UP : DN, top = Math.min(k[1], k[2]), bot = Math.max(k[1], k[2]); rect(k[0] - 0.4, k[3], 0.9, k[4] - k[3], col); rect(k[0] - 1.6, top, 3.2, Math.max(1.2, bot - top), col); }); },
      "pf-btn": function () { /* Portfolio Manager: the allocation pie and the balance rising */
        pie(15, 15, 10.5, [[0.45, BTC], [0.25, ETH], [0.15, STB], [0.15, LAV]], 0);
        line([[29, 22], [33, 18], [37, 19], [41, 12], [45, 8]], UP, 1.6); rect(29, 25, 16, 0.9, MUT); },
      "stake-btn": function () { /* Staking: a stack of coins in lavender, growing */
        [[13, 23], [13, 19.5], [13, 16], [24, 23], [24, 19.5], [24, 16], [24, 12.5], [35, 23], [35, 19.5], [35, 16], [35, 12.5], [35, 9]].forEach(function (p) { fill(LAV); g.beginPath(); g.ellipse(p[0], p[1], 5, 1.9, 0, 0, 7); g.fill(); rect(p[0] - 5, p[1], 10, 1.4, "#8b7fd4"); });
        line([[38, 3.5], [44, 3.5]], UP, 1.4); line([[41, 0.5], [41, 6.5]], UP, 1.4); },
      "btc-btn": function () { /* Bitcoin Network: the chain of blocks, the next one still open */
        [[5, 1], [17, 1], [29, 1], [41, 0]].forEach(function (b, i) { if (b[1]) { rect(b[0] - 4, 10, 8, 10, BTC); rect(b[0] - 4, 10, 8, 2, "#fbbf72"); } else { stroke(MUT, 0.9); g.setLineDash([1.2, 1.2]); g.strokeRect(b[0] - 4, 10, 8, 10); g.setLineDash([]); }
          if (i < 3) line([[b[0] + 4.6, 15], [b[0] + 7.4, 15]], INK, 0.9); }); },
      "roadmap-btn": function () { /* Roadmap: the timeline, done, in progress, next */
        line([[6, 15], [42, 15]], MUT, 0.9); [[8, UP], [17, UP], [26, "#fb923c"], [35, MUT]].forEach(function (p) { disc(p[0], 15, 2.6, p[1]); }); },
      "snap-btn": function () { /* Snapshots: the recorded days, one card on the other */
        rect(13, 9, 24, 17, "#2a2a28"); rect(10, 6, 24, 17, "#33322f"); rect(7, 3, 24, 17, "#3d3c38");
        line([[9, 16], [13, 13], [17, 15], [22, 9], [28, 11]], UP, 1.2); disc(38, 6, 2.4, GOLD); },
      "dx-btn": function () { /* Data Export: a picture going out */
        rect(6, 5, 24, 19, "#2a2a28"); fill(UP); g.beginPath(); g.moveTo(8, 22); g.lineTo(15, 13); g.lineTo(20, 18); g.lineTo(24, 14); g.lineTo(28, 22); g.closePath(); g.fill(); disc(24, 9, 2, GOLD);
        line([[38, 6], [38, 20]], INK, 1.6); line([[33.5, 15.5], [38, 20.5], [42.5, 15.5]], INK, 1.6); rect(32, 24, 12, 1.2, INK); },
      "tt-btn": function () { /* Time Travel: the clock turning back */
        arc(24, 15, 10.5, -1.2, 4.3, GOLD, 1.6); line([[24, 15], [24, 8.5]], INK, 1.4); line([[24, 15], [28.5, 17.5]], INK, 1.4); disc(24, 15, 1.3, INK);
        fill(GOLD); g.beginPath(); g.moveTo(14.5, 4); g.lineTo(21, 5.5); g.lineTo(16.5, 10); g.closePath(); g.fill(); }
    };
    (D[id] || function () { disc(24, 15, 6, MUT); })();
    var px = src.getContext("2d").getImageData(0, 0, src.width, src.height).data, W = cv.width, H = cv.height, cell = Math.floor(Math.min(W / C, H / R)), gap = Math.max(1, Math.round(cell * 0.14)), ox = Math.floor((W - cell * C) / 2), oy = Math.floor((H - cell * R) / 2);
    var out = cv.getContext("2d"); out.clearRect(0, 0, W, H);
    for (var j = 0; j < R; j++) for (var i = 0; i < C; i++) { var o = ((j * U + U / 2) * src.width + i * U + U / 2) * 4, a = px[o + 3] / 255;
      out.fillStyle = a > 0.15 ? "rgb(" + Math.round(px[o] * a + 30 * (1 - a)) + "," + Math.round(px[o + 1] * a + 30 * (1 - a)) + "," + Math.round(px[o + 2] * a + 29 * (1 - a)) + ")" : "#232321";
      out.fillRect(ox + i * cell + (gap >> 1), oy + j * cell + (gap >> 1), cell - gap, cell - gap); }
  }
