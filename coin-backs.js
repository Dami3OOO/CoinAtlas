/* ============================================================================
   CoinAtlas Coin Backs: the back side (Tails) of every coin.
   One file for Desktop (index.html) and Mobile, so both show exactly the same
   backs. Front (Heads) is the coin's logo; the back is a motif of its own.

   Use:
     CoinAtlasBacks.tex(symbol, base, mark, size)
       -> { tex, base, T } the back as RGBA pixels (size x size), in the same
          format as the Dot Matrix coin's front texture. base = the coin's
          colour [r, g, b], mark = colour of the sign on a black coin or null.
     CoinAtlasBacks.paint(ctx, symbol, size, bg, fg)
       -> draws the back onto a canvas (a disc of size x size), e.g. for a
          plain image or a Coinflip.
     CoinAtlasBacks.has(symbol)  -> true when the coin has a motif of its own
     CoinAtlasBacks.about(symbol) -> what the motif shows (short text)
   Coins without a motif of their own get their ticker in a beaded ring.

   Motifs are drawn in unit space: the disc is radius 1 around 0,0; keep them
   inside about 0.72 and bold, the Dot Matrix shows ~44 dots across.
   ========================================================================== */
(function () {
  var FONT = "-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  function poly(g, pts) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); }
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function text(g, s, y, px, w) { g.textAlign = "center"; g.textBaseline = "middle"; g.font = (w || 800) + " " + px + "px " + FONT; g.fillText(s, 0, y); }
  function fit(g, s, maxW, maxH, w) { g.font = (w || 800) + " 1px " + FONT; var m = g.measureText(s).width || 1; return Math.min(maxH, maxW / m); }

  /* ---- the motifs: [what it shows, draw(g, fg, bg)] ---- */
  var M = {
    BTC: ["21M, the hard cap, over a chain of blocks", function (g) {
      text(g, "21M", -0.12, fit(g, "21M", 1.3, 0.7));
      for (var i = 0; i < 4; i++) { var x = -0.5 + i * 0.28; g.fillRect(x, 0.34, 0.18, 0.18); if (i) g.fillRect(x - 0.1, 0.4, 0.1, 0.06); }
    }],
    ETH: ["Ξ, the sign of Ether", function (g) {
      g.fillRect(-0.48, -0.52, 0.96, 0.17); g.fillRect(-0.34, -0.085, 0.68, 0.17); g.fillRect(-0.48, 0.35, 0.96, 0.17);
    }],
    STABLE: ["$1, the dollar it holds", function (g) { text(g, "$1", 0.03, fit(g, "$1", 1.15, 0.9)); }],
    EURO: ["€1, the euro it holds", function (g) { text(g, "€1", 0.03, fit(g, "€1", 1.15, 0.9)); }],
    GOLD: ["a gold bar", function (g) {
      poly(g, [-0.5, 0.32, 0.5, 0.32, 0.36, -0.02, -0.36, -0.02]); g.fill();
      poly(g, [-0.3, -0.08, 0.3, -0.08, 0.18, -0.38, -0.18, -0.38]); g.fill();
    }],
    SOL: ["the sun", function (g) {
      circ(g, 0, 0, 0.27); g.fill();
      for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = 0.07;
        poly(g, [c * 0.38 - s * q, s * 0.38 + c * q, c * 0.38 + s * q, s * 0.38 - c * q, c * 0.66, s * 0.66]); g.fill(); }
    }],
    XRP: ["ripples on water", function (g) {
      circ(g, 0, 0, 0.12); g.fill(); g.lineWidth = 0.09;
      [0.3, 0.48, 0.66].forEach(function (r) { circ(g, 0, 0, r); g.stroke(); });
    }],
    BNB: ["a honeycomb", function (g) {
      var r = 0.19, hx = function (x, y) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); } poly(g, p); g.fill(); };
      var dx = r * Math.sqrt(3) * 1.08, dy = r * 1.5 * 1.08;
      hx(0, 0); hx(dx, 0); hx(-dx, 0); hx(dx / 2, dy); hx(-dx / 2, dy); hx(dx / 2, -dy); hx(-dx / 2, -dy);
    }],
    DOGE: ["a paw print", function (g) {
      g.beginPath(); g.ellipse(0, 0.2, 0.3, 0.24, 0, 0, Math.PI * 2); g.fill();
      [[-0.4, -0.12], [-0.15, -0.38], [0.15, -0.38], [0.4, -0.12]].forEach(function (p) { g.beginPath(); g.ellipse(p[0], p[1], 0.11, 0.14, p[0] * 0.6, 0, Math.PI * 2); g.fill(); });
    }],
    SHIB: ["a bone", function (g) {
      g.save(); g.rotate(-Math.PI / 4); g.fillRect(-0.4, -0.08, 0.8, 0.16);
      [[-0.42, -0.1], [-0.42, 0.1], [0.42, -0.1], [0.42, 0.1]].forEach(function (p) { circ(g, p[0], p[1], 0.12); g.fill(); }); g.restore();
    }],
    ADA: ["₳, the sign of Ada", function (g) {
      g.lineWidth = 0.15; g.lineJoin = "miter"; g.beginPath(); g.moveTo(-0.38, 0.55); g.lineTo(0, -0.55); g.lineTo(0.38, 0.55); g.stroke();
      g.fillRect(-0.48, -0.04, 0.96, 0.1); g.fillRect(-0.52, 0.18, 1.04, 0.1);
    }],
    TRX: ["a grid running to the horizon", function (g) {
      g.fillRect(-0.7, -0.12, 1.4, 0.07); g.lineWidth = 0.06;
      for (var i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 0.06, -0.08); g.lineTo(i * 0.26, 0.66); g.stroke(); }
      [0.08, 0.26, 0.5].forEach(function (y) { g.fillRect(-0.72, y, 1.44, 0.05); });
      circ(g, 0, -0.12, 0.3); g.save(); g.clip(); g.fillRect(-0.3, -0.42, 0.6, 0.3); g.restore();
    }],
    LTC: ["a crescent moon, silver to Bitcoin's gold", function (g, fg, bg) {
      circ(g, -0.04, 0, 0.5); g.fill(); g.fillStyle = bg; circ(g, 0.2, -0.12, 0.42); g.fill();
    }],
    DOT: ["polka dots", function (g) {
      for (var j = -2; j <= 2; j++) for (var i = -2; i <= 2; i++) { if (Math.abs(i) + Math.abs(j) > 2) continue; circ(g, i * 0.27, j * 0.27, 0.1); g.fill(); }
    }],
    LINK: ["two chain links", function (g) {
      g.lineWidth = 0.11; g.save(); g.rotate(-Math.PI / 4);
      rrect(g, -0.6, -0.17, 0.66, 0.34, 0.17); g.stroke(); rrect(g, -0.06, -0.17, 0.66, 0.34, 0.17); g.stroke(); g.restore();
    }],
    AVAX: ["a snowy mountain", function (g, fg, bg) {
      poly(g, [-0.66, 0.42, -0.12, -0.5, 0.2, 0.02, 0.32, -0.16, 0.66, 0.42]); g.fill();
      g.fillStyle = bg; poly(g, [-0.12, -0.5, -0.26, -0.26, -0.16, -0.3, -0.08, -0.2, 0.02, -0.3]); g.fill();
    }],
    TON: ["a paper plane", function (g, fg, bg) {
      poly(g, [-0.6, -0.02, 0.6, -0.42, 0.12, 0.5]); g.fill();
      g.strokeStyle = bg; g.lineWidth = 0.06; g.beginPath(); g.moveTo(0.6, -0.42); g.lineTo(-0.06, 0.12); g.lineTo(0.12, 0.5); g.stroke();
    }],
    XLM: ["a star", function (g) {
      var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.27 : 0.64; p.push(Math.cos(a) * r, Math.sin(a) * r + 0.04); } poly(g, p); g.fill();
    }],
    BCH: ["a banknote", function (g, fg, bg) {
      rrect(g, -0.62, -0.34, 1.24, 0.68, 0.06); g.fill(); g.fillStyle = bg; circ(g, 0, 0, 0.19); g.fill();
      g.fillRect(-0.5, -0.06, 0.16, 0.12); g.fillRect(0.34, -0.06, 0.16, 0.12);
    }],
    HBAR: ["a network of nodes", function (g) {
      var N = [[0, -0.5], [0.46, -0.16], [0.3, 0.42], [-0.3, 0.42], [-0.46, -0.16], [0, 0.02]]; g.lineWidth = 0.06;
      N.forEach(function (a, i) { N.forEach(function (b, k) { if (k > i) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }); });
      N.forEach(function (a) { circ(g, a[0], a[1], 0.11); g.fill(); });
    }],
    SUI: ["three waves", function (g) {
      g.lineWidth = 0.11; g.lineCap = "round";
      [-0.3, 0, 0.3].forEach(function (y) { g.beginPath(); for (var x = -0.56; x <= 0.561; x += 0.02) { var yy = y + Math.sin(x / 0.56 * Math.PI * 1.5) * 0.08; if (x < -0.55) g.moveTo(x, yy); else g.lineTo(x, yy); } g.stroke(); });
    }],
    PEPE: ["a lily pad", function (g) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.6, -Math.PI / 2 + 0.35, -Math.PI / 2 - 0.35 + Math.PI * 2); g.closePath(); g.fill(); }],
    UNI: ["a unicorn horn", function (g, fg, bg) {
      poly(g, [-0.22, 0.56, 0.22, 0.56, 0, -0.62]); g.fill(); g.strokeStyle = bg; g.lineWidth = 0.05;
      [0.32, 0.06, -0.2].forEach(function (y) { var w = (0.62 - y) / 1.18 * 0.22; g.beginPath(); g.moveTo(-w, y + 0.06); g.lineTo(w, y - 0.04); g.stroke(); });
    }],
    XMR: ["a padlock, for privacy", function (g, fg, bg) {
      g.lineWidth = 0.12; g.beginPath(); g.arc(0, -0.14, 0.24, Math.PI, 0); g.lineTo(0.24, 0); g.moveTo(-0.24, -0.14); g.lineTo(-0.24, 0); g.stroke();
      rrect(g, -0.4, -0.04, 0.8, 0.58, 0.06); g.fill(); g.fillStyle = bg; circ(g, 0, 0.18, 0.08); g.fill(); g.fillRect(-0.035, 0.2, 0.07, 0.18);
    }],
    AAVE: ["a ghost", function (g, fg, bg) {
      g.beginPath(); g.moveTo(-0.42, 0.55); g.lineTo(-0.42, -0.1); g.arc(0, -0.1, 0.42, Math.PI, 0); g.lineTo(0.42, 0.55);
      for (var i = 0; i < 3; i++) { var x = 0.42 - (i + 0.5) * 0.28; g.lineTo(x, 0.4); g.lineTo(x - 0.14, 0.55); } g.closePath(); g.fill();
      g.fillStyle = bg; circ(g, -0.15, -0.08, 0.09); g.fill(); circ(g, 0.15, -0.08, 0.09); g.fill();
    }],
    ETC: ["a shield: code is law", function (g, fg, bg) {
      g.beginPath(); g.moveTo(0, -0.6); g.lineTo(0.5, -0.4); g.quadraticCurveTo(0.5, 0.3, 0, 0.62); g.quadraticCurveTo(-0.5, 0.3, -0.5, -0.4); g.closePath(); g.fill();
      g.strokeStyle = bg; g.lineWidth = 0.09; g.beginPath(); g.moveTo(-0.2, 0.0); g.lineTo(-0.04, 0.16); g.lineTo(0.24, -0.16); g.stroke();
    }]
  };
  /* other tickers that share a motif */
  var ALIAS = { WBTC: "BTC", CBBTC: "BTC", BTCB: "BTC", TBTC: "BTC", LBTC: "BTC", SOLVBTC: "BTC",
    WETH: "ETH", STETH: "ETH", WSTETH: "ETH", WEETH: "ETH", BETH: "ETH", RETH: "ETH", CBETH: "ETH", METH: "ETH", EZETH: "ETH",
    PAXG: "GOLD", XAUT: "GOLD", "1MBABYDOGE": "DOGE", BABYDOGE: "DOGE", JITOSOL: "SOL", MSOL: "SOL", JUPSOL: "SOL", BNSOL: "SOL", WBNB: "BNB",
    EURC: "EURO", EURS: "EURO", EURT: "EURO", "$": "STABLE" };
  var STABLES = ["USDT", "USDC", "DAI", "USDE", "FDUSD", "PYUSD", "TUSD", "USDS", "USD1", "RLUSD", "BFUSD", "USDD", "GHO", "FRAX", "USDG", "USDF", "USDTB", "USD0", "SUSDE", "SUSDS", "LUSD", "CRVUSD", "USDP", "GUSD", "USDY", "BUIDL", "USDX", "USDB"];
  function key(S) { S = String(S || "").toUpperCase(); if (M[S]) return S; if (ALIAS[S]) return ALIAS[S]; if (STABLES.indexOf(S) > -1) return "STABLE"; return null; }

  function lum(c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; }
  function rgb(c) { return "rgb(" + c.map(function (v) { return Math.max(0, Math.min(255, Math.round(v))); }).join(",") + ")"; }
  /* the motif's colour: the sign's colour on a black coin, else the coin's colour made much lighter or darker */
  function inkOf(base, mark) {
    if (lum(base) > 150) return base.map(function (v) { return v * 0.38; });
    var c = mark || base.map(function (v) { return v * 0.22 + 255 * 0.78; });
    var mx = Math.max(c[0], c[1], c[2], 1); if (lum(c) < 175) c = c.map(function (v) { return v * 255 / mx; }); /* brighter first, keeping its colour */
    for (var i = 0; i < 12 && lum(c) < 175; i++) c = c.map(function (v) { return v * 0.75 + 255 * 0.25; }); /* a dark sign lifted, so the motif shows on the dark coin */
    return c;
  }

  function paint(g, S, size, bg, fg) {
    var k = key(S), h = size / 2; bg = bg || "#2a2a2e"; fg = fg || "#f2f2f2";
    g.save(); g.fillStyle = bg; circ(g, h, h, h); g.fill();
    g.translate(h, h); g.scale(h, h); g.fillStyle = fg; g.strokeStyle = fg;
    /* a beaded ring, like the edge of a minted coin */
    for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2; circ(g, Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0.035); g.fill(); }
    if (k) { g.save(); g.scale(0.92, 0.92); M[k][1](g, fg, bg); g.restore(); }
    else { var t = String(S || "?").toUpperCase().replace(/[^A-Z0-9$]/g, "").slice(0, 5) || "?"; text(g, t, 0.03, fit(g, t, 1.15, 0.62)); }
    g.restore();
  }
  function tex(S, base, mark, T) {
    T = T || 192; base = base || [160, 160, 160];
    var c = document.createElement("canvas"); c.width = c.height = T; var g = c.getContext("2d");
    paint(g, S, T, rgb(base), rgb(inkOf(base, mark)));
    return { tex: g.getImageData(0, 0, T, T).data, base: base, T: T };
  }
  window.CoinAtlasBacks = { tex: tex, paint: paint, ink: inkOf,
    has: function (S) { return !!key(S); },
    about: function (S) { var k = key(S); return k ? M[k][0] : "its ticker in a beaded ring"; },
    list: function () { return Object.keys(M); } };
})();
