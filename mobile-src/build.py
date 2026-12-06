# Builds mobile.html from index.html: run from the repository root with  python3 mobile-src/build.py
# index.html itself is only read, never changed.
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.join(R, 'mobile-src')
s = open(os.path.join(R, 'index.html')).read()
head, css, back, boards, js = (open(os.path.join(S, f)).read() for f in ('head.js', 'mob.css', 'coin-back.js', 'boards.js', 'mob.js'))
js = back + boards + js                                                              # the back of the coins, the boards of the tabs, then the mobile layer
i = s.index('</style>'); s = s[:i] + css + s[i:]                                   # mobile CSS at the end of the first style block
i = s.index('<meta charset'); i = s.index('>', i) + 1; s = s[:i] + '\n' + head + s[i:]  # the iPhone frame on wide screens
end = '})();\n</script>'; i = s.rindex(end); s = s[:i] + js + s[i:]               # the mobile layer inside the app's own scope
s = s.replace('<title>', '<title>Mobile · ', 1)
open(os.path.join(R, 'mobile.html'), 'w').write(s)
