<script>
/* CoinAtlas Mobile test page: on a wide screen the page shows itself in a standard iPhone (390 × 844) */
(function () {
  if (window.innerWidth > 600 && window.top === window.self) {
    window.stop();
    document.addEventListener("DOMContentLoaded", go); if (document.readyState !== "loading") go();
    function go() { if (go.done) return; go.done = true;
      document.documentElement.innerHTML = '<head><meta charset="utf-8"><title>CoinAtlas Mobile</title><style>html,body{margin:0;height:100%;background:#050505}body{display:grid;place-items:center}' +
        '.ph{position:relative;width:390px;height:844px;border-radius:46px;overflow:hidden;box-shadow:0 0 0 11px #1d1d1c,0 0 0 13px #333,0 30px 90px rgba(0,0,0,.7)}.ph iframe{border:0;width:100%;height:100%;display:block}' +
        '.ph::before{content:"";position:absolute;z-index:2;top:11px;left:50%;width:120px;height:34px;margin-left:-60px;border-radius:20px;background:#000;pointer-events:none}</style></head>' +
        '<body><div class="ph"><iframe src="' + location.href.split("#")[0] + '#phone" allow="accelerometer; gyroscope"></iframe></div></body>'; }
  } else { document.documentElement.classList.add("mob"); if (window.top !== window.self) document.documentElement.classList.add("mob-frame"); }
})();
</script>
