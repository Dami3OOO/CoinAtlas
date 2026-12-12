# Builds mobile.html from index.html: run from the repository root with  python3 mobile-src/build.py
# index.html itself is only read, never changed.
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.join(R, 'mobile-src')
s = open(os.path.join(R, 'index.html')).read()
head, css, back, js = (open(os.path.join(S, f)).read() for f in ('head.js', 'mob.css', 'coin-back.js', 'mob.js'))
import base64, glob
dx = ''.join('  html.mob .dx-tile[data-dx="%s"], html.mob .dx-tile[data-dxx="%s"] { background-image: url(data:image/webp;base64,%s) !important; }\n' % (n, n, base64.b64encode(open(f, 'rb').read()).decode())
             for f in sorted(glob.glob(os.path.join(R, 'img', 'dx', '*.webp'))) for n in [os.path.splitext(os.path.basename(f))[0]])
css = css + '  /* the Data Export tiles: their pictures inside the file, so they show wherever mobile.html is opened */\n' + dx
import json as _json
_d = _json.load(open(os.path.join(R, 'data', 'intraday', '2026-12-09.json')))     # the Top 5 of 9 Dec 2026, frozen once for the tab cards (Dami 12-10), never updated
_P = []
for _sym, _nm in (('BTC', 'Bitcoin'), ('ETH', 'Ethereum'), ('BNB', 'BNB'), ('XRP', 'XRP'), ('SOL', 'Solana')):
    _v = [x for x in _d['coins'][_sym] if x]; _st = max(1, len(_v) // 72); _pts = _v[::_st] + ([_v[-1]] if (len(_v) - 1) % _st else [])
    _P.append({'s': _sym, 'n': _nm, 'p': _pts, 'logo': 'data:image/png;base64,' + base64.b64encode(open(os.path.join(R, 'data', 'logos', _sym + '.png'), 'rb').read()).decode()})
_P.append({'s': 'USDT', 'n': 'Tether', 'p': None, 'logo': 'data:image/png;base64,' + base64.b64encode(open(os.path.join(R, 'data', 'logos', 'USDT.png'), 'rb').read()).decode()})
js = js.replace('/*PREV5*/null', _json.dumps(_P, separators=(',', ':')), 1)
import subprocess, datetime
try: _sha = subprocess.check_output(['git', '-C', R, 'rev-parse', '--short', 'HEAD']).decode().strip()
except Exception: _sha = '?'
js = js.replace('/*BUILD*/""', _json.dumps(datetime.datetime.now(datetime.timezone.utc).strftime('%d %b %Y %H:%M UTC') + ' · ' + _sha), 1)
js = back + js                                                                       # the back of the coins, then the mobile layer
i = s.index('</style>'); s = s[:i] + css + s[i:]                                   # mobile CSS at the end of the first style block
i = s.index('<meta charset'); i = s.index('>', i) + 1; s = s[:i] + '\n' + head + s[i:]  # the iPhone frame on wide screens
h2c = open(os.path.join(S, 'vendor', 'html2canvas.min.js')).read(); assert '</script' not in h2c
i = s.rindex('</head>'); s = s[:i] + '<script>/* html2canvas inside the file: exports work without a network (an app viewer) */\n' + h2c + '\n</script>\n' + s[i:]
end = '})();\n</script>'; i = s.rindex(end); s = s[:i] + js + s[i:]               # the mobile layer inside the app's own scope
for _f in ('coin-backs.js', 'btc-net.js'):                                          # shared scripts inside the file, so they load wherever mobile.html is opened (the app viewer has no folder)
    _tag = '<script src="%s" charset="utf-8"></script>' % _f
    if _tag in s:
        _c = open(os.path.join(R, _f), encoding='utf-8').read(); assert '</script' not in _c
        s = s.replace(_tag, '<script>/* %s */\n%s\n</script>' % (_f, _c), 1)
s = s.replace('<title>', '<title>Mobile · ', 1)
open(os.path.join(R, 'mobile.html'), 'w').write(s)
