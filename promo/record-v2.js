const { chromium } = require('playwright');
require('fs').mkdirSync(require('path').join(__dirname, 'frames'), { recursive: true });
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + require('path').resolve(__dirname, 'extension-concept-v2.html') + '?capture'); await p.waitForFunction(() => window.READY);
  const FPS = 30, N = Math.round(41 * FPS);
  for (let i = 0; i <= N; i++) { await p.evaluate(t => renderAt(t), i / FPS);
    await p.screenshot({ path: `${__dirname}/frames/f${String(i).padStart(4, '0')}.png` }); }
  await b.close(); })();
