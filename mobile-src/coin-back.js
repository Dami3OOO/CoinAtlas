
  /* ===== The back of every coin (Tails), the same on mobile and desktop =====
     The front (Heads) is the coin's logo. The back keeps the coin's own colour and rim, but instead of the logo
     it carries the coin's ticker in the Dot Matrix font (Bitcoin: BTC with 21M, its 21 million cap, small under it), a ring of dots near the edge and three dots under the ticker.
     Used with txDrawCoin: pass coinBackTex(front, symbol) instead of the front whenever the back faces the viewer
     (Math.cos(ax) * Math.cos(ay) < 0). Needs only TX_FONT; nothing in it is mobile-only. */
  function coinBackTex(front, S) {
    var TEX = 192, h = TEX / 2, k = document.createElement("canvas"); k.width = k.height = TEX; var g = k.getContext("2d");
    var base = front ? front.base.slice() : [120, 120, 120], lum = base[0] * 0.3 + base[1] * 0.59 + base[2] * 0.11;
    var diff = function (a) { return Math.abs(a[0] - base[0]) + Math.abs(a[1] - base[1]) + Math.abs(a[2] - base[2]); };
    var ink = null, sum = [0, 0, 0], n = 0, d = front && front.tex; /* the colour of the logo's sign: the dots that differ clearly from the coin's colour */
    if (d) for (var o = 0; o < d.length; o += 4) { if (d[o + 3] < 200) continue; var q = [d[o], d[o + 1], d[o + 2]]; if (diff(q) > 140) { sum[0] += q[0]; sum[1] += q[1]; sum[2] += q[2]; n++; } }
    if (n > 40) { ink = sum.map(function (v) { return v / n; }); if (diff(ink) < 140) ink = null; }
    if (!ink) ink = lum < 150 ? [238, 233, 224] : [26, 26, 28]; /* no clear sign: light on a dark coin, dark on a light one */
    var il = ink[0] * 0.3 + ink[1] * 0.59 + ink[2] * 0.11;
    if (lum < 110 && il < 190) { var m = (190 - il) / Math.max(1, 255 - il); ink = ink.map(function (v) { return v + (255 - v) * m; }); } /* on a dark coin the ticker shines, in the sign's own hue */
    var rgb = function (a) { return "rgb(" + a.map(Math.round).join(",") + ")"; };
    g.fillStyle = rgb(base); g.beginPath(); g.arc(h, h, h, 0, 7); g.fill();
    var DOT = TEX / (0.78 * 56); /* one dot of the 56-dot coin, in texture pixels */
    g.save(); /* drawn the right way round: txDrawCoin turns the back itself */
    g.fillStyle = rgb(ink);
    if (String(S) === "200" || String(S).toUpperCase() === "T200") S = "TOTAL"; /* TOTAL 200: its back says TOTAL */
    if (String(S).toUpperCase() === "ALT") S = "100X"; /* the Altcoins: 100X on the back */
    var SPECIAL = { BTC: ["BTC", "21M"] }, sp = SPECIAL[String(S || "").toUpperCase()]; /* a coin's own gimmick: Bitcoin: its ticker, its 21 million cap small under it */
    function word(txt, k, yTop) { var L = txt.length, adv = 5 * k + 1, x0 = h - (L * adv - 1) * DOT / 2;
      for (var i = 0; i < L; i++) { var f = TX_FONT[txt[i]] || TX_FONT[" "]; for (var rr = 0; rr < 7; rr++) for (var cc = 0; cc < 5; cc++) if (f[rr * 5 + cc] === "1") g.fillRect(x0 + (i * adv + cc * k) * DOT, yTop + rr * k * DOT, k * DOT + 0.5, k * DOT + 0.5); } }
    var txt = sp ? sp[0] : String(S || "").toUpperCase().replace(/[^A-Z0-9$]/g, "").slice(0, 6) || "?", L = txt.length;
    var k = L * 11 - 1 <= 32 ? 2 : 1, px = k * DOT, blockH = 7 * px + (sp ? DOT * 9 : 0), y0 = h - blockH / 2 - DOT * (sp ? 0 : 1.5); /* whole dots per font pixel: 2 for short tickers, 1 dot between letters */
    word(txt, k, y0);
    var yEnd = y0 + blockH;
    if (sp) word(sp[1], 1, y0 + 7 * px + DOT * 2); /* the second line, one dot per font pixel */
    for (var a = 0; a < 28; a++) { var t = a / 28 * Math.PI * 2, r = h * 0.86, ry = h + Math.sin(t) * r; if (ry > y0 - DOT * 2 && ry < yEnd + DOT * 2) continue; g.fillRect(h + Math.cos(t) * r - DOT * 0.5, ry - DOT * 0.5, DOT, DOT); } /* a ring of dots, open where the words sit */
    if (!sp) for (var d = -1; d <= 1; d++) g.fillRect(h + d * DOT * 3 - DOT * 0.5, y0 + 7 * px + DOT * 3, DOT, DOT); /* three dots under the ticker */
    g.restore();
    return { tex: g.getImageData(0, 0, TEX, TEX).data, base: base, T: TEX, mark: front ? front.mark : null };
  }
