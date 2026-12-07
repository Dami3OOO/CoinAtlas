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
js = back + js                                                                       # the back of the coins, then the mobile layer
i = s.index('</style>'); s = s[:i] + css + s[i:]                                   # mobile CSS at the end of the first style block
i = s.index('<meta charset'); i = s.index('>', i) + 1; s = s[:i] + '\n' + head + s[i:]  # the iPhone frame on wide screens
end = '})();\n</script>'; i = s.rindex(end); s = s[:i] + js + s[i:]               # the mobile layer inside the app's own scope
s = s.replace('<title>', '<title>Mobile · ', 1)
open(os.path.join(R, 'mobile.html'), 'w').write(s)
