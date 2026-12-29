<script>
/* CoinAtlas Mobile: one file for the iPhone and the iPad.
   On a computer the page shows itself in a device on a black page, with a switch at the top right of the page (Dami 12-29): iPhone (390 × 844) or iPad 11" (834 × 1194, can be turned).
   On a real phone or tablet the app fills the screen. */
(function () {
  var touch = false; try { touch = navigator.maxTouchPoints > 0 && matchMedia("(pointer: coarse)").matches; } catch (e) {}
  if (window.innerWidth > 600 && window.top === window.self && !touch) {
    window.stop();
    document.addEventListener("DOMContentLoaded", go); if (document.readyState !== "loading") go();
    function go() { if (go.done) return; go.done = true;
      var KEY = "coinatlas-frame", st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
      document.documentElement.innerHTML = '<head><meta charset="utf-8"><title>CoinAtlas Mobile</title><style>html,body{margin:0;height:100%;background:#050505}body{display:grid;place-items:center}' +
        '.ph{position:relative;width:390px;height:844px;border-radius:46px;overflow:hidden;box-shadow:0 0 0 11px #1d1d1c,0 0 0 13px #333,0 30px 90px rgba(0,0,0,.7)}.ph iframe{border:0;width:100%;height:100%;display:block}' +
        '.ph::before{content:"";position:absolute;z-index:2;top:11px;left:50%;width:120px;height:34px;margin-left:-60px;border-radius:20px;background:#000;pointer-events:none}' +
        'body.pad{display:block;overflow:hidden}.pad .ph{position:absolute;left:50%;top:0;transform-origin:0 0;border-radius:30px;box-shadow:0 0 0 20px #1d1d1c,0 0 0 22px #333,0 30px 90px rgba(0,0,0,.7)}.pad .ph::before{display:none}' +
        '.sw{position:fixed;z-index:9;top:14px;right:16px;display:flex;gap:8px;font:600 13px -apple-system,"Segoe UI",Roboto,sans-serif}.sw div{display:flex;padding:3px;border-radius:11px;background:#171614;border:1px solid #33302a}' +
        '.sw button{display:flex;align-items:center;gap:7px;height:30px;padding:0 12px;border:1px solid transparent;border-radius:8px;background:none;color:#9b8f83;font:inherit;cursor:pointer}.sw button:hover{color:#e8e2da}.sw button.on{background:#2b2925;border-color:#c9a45c;color:#f2ece3}' +
        '.sw svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.sw .rot{display:none}.pad .sw .rot{display:flex}</style></head>' +
        '<body><div class="ph"><iframe src="' + location.href.split("#")[0] + '#phone" allow="accelerometer; gyroscope"></iframe></div><div class="sw"><div class="rot"><button type="button" data-r aria-label="Rotate the iPad"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6"/></svg>Rotate</button></div>' +
        '<div><button type="button" data-d="phone"><svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>iPhone</button><button type="button" data-d="pad"><svg viewBox="0 0 24 24"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>iPad</button></div></div></body>';
      var ph = document.querySelector(".ph");
      function show() { var pad = st.d === "pad", b = document.body; b.classList.toggle("pad", pad); ph.style.cssText = "";
        [].forEach.call(document.querySelectorAll("[data-d]"), function (x) { var on = x.getAttribute("data-d") === (pad ? "pad" : "phone"); x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
        if (!pad) return; var w = st.up ? 834 : 1194, h = st.up ? 1194 : 834, top = 62, k = Math.min(1, (innerWidth - 32) / (w + 44), (innerHeight - top - 12) / (h + 44)); /* the whole iPad is always visible, under the switch */
        ph.style.width = w + "px"; ph.style.height = h + "px"; ph.style.transform = "translate(" + (-w * k / 2) + "px," + (top + 22 * k + Math.max(0, (innerHeight - top - 12 - (h + 44) * k) / 2)) + "px) scale(" + k + ")"; }
      document.addEventListener("click", function (e) { var x = e.target.closest("[data-d],[data-r]"); if (!x) return; if (x.hasAttribute("data-r")) st.up = !st.up; else st.d = x.getAttribute("data-d"); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (er) {} show(); });
      window.addEventListener("resize", show); show(); }
  } else { var H = document.documentElement; H.classList.add("mob"); if (window.top !== window.self) H.classList.add("mob-frame");
    /* mb-pad: room for the iPad layout; mb-wide: an iPad held sideways, the list stays on the left. A narrow Split View next to another app is the iPhone layout */
    var size = function () { var w = innerWidth, h = innerHeight, pad = w >= 700 && h >= 600; H.classList.toggle("mb-pad", pad); H.classList.toggle("mb-wide", pad && w >= 1000 && w > h); };
    size(); window.addEventListener("resize", size); }
})();
</script>
