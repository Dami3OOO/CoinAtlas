// Smoke test for the Charts screen. Run: node tests/charts-test.js   (needs Playwright with Chromium)
// Opens the page offline (every network request is answered with an error), opens Charts and reports any script error.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.stack || e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load|ERR_|URL scheme "file"/.test(m.text())) errs.push('console: ' + m.text()); });
  const kl = (u) => { const st = { '1m': 6e4, '5m': 3e5, '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5 }[u.searchParams.get('interval')] || 36e5, n = 300, t0 = Date.now() - Date.now() % st - n * st; return Array.from({ length: n }, (_, i) => { const c = 100 + 10 * Math.sin(i / 20); return [t0 + i * st, String(c), String(c + 1), String(c - 1), String(c + 0.3), '10']; }); };
  await p.route(/^https?:\/\//, r => { /* fake answers of the exchanges, so the screen is tested with data */
    const u = new URL(r.request().url()), h = u.hostname;
    if (/klines$/.test(u.pathname)) return r.fulfill({ json: kl(u) });
    if (h === 'fapi.binance.com' || (h === 'data-api.binance.vision' && /ticker\/price/.test(u.pathname))) return r.fulfill({ json: [{ symbol: 'BTCUSDT', price: '100' }, { symbol: 'ETHUSDT', price: '5' }] });
    if (h === 'api.bitget.com' && /tickers/.test(u.pathname)) return r.fulfill({ json: { code: '00000', data: [{ symbol: 'BTCUSDT', lastPr: '100' }] } });
    if (h === 'www.bitstamp.net' && /trading-pairs/.test(u.pathname)) return r.fulfill({ json: [{ url_symbol: 'btcusd', trading: 'Enabled' }] });
    if (h === 'api.exchange.coinbase.com' && /products$/.test(u.pathname)) return r.fulfill({ json: [{ id: 'SOL-USD', quote_currency: 'USD', status: 'online' }] });
    return r.abort(); });
  p.setDefaultTimeout(8000); const T0 = Date.now(), lg = m => console.log(((Date.now() - T0) / 1000).toFixed(1) + 's', m);
  await p.goto('file://' + path.join(__dirname, '..', 'index.html')); await p.waitForTimeout(1500);
  await p.evaluate(() => document.documentElement.classList.remove('locked')); /* the code gate is not part of this test */
  lg('loaded'); await p.evaluate(() => document.getElementById('charts-btn').click()); lg('charts open'); await p.waitForTimeout(800);
  const tiles = await p.$$eval('.csn-tile', l => l.length).catch(() => -1);
  lg('spot tiles: ' + await p.evaluate(() => { const h = [...document.querySelectorAll('.csn-cat')].find(e => /^Spot/.test(e.textContent)); let n = h && h.nextElementSibling, out = []; while (n && !n.classList.contains('csn-cat')) { n.querySelectorAll && n.querySelectorAll('.csn-tile b').forEach(b => out.push(b.textContent)); n = n.nextElementSibling; } return out.join(' '); }));
  await p.screenshot({ path: path.join(require('os').tmpdir(), 'charts-pick.png') });
  await p.fill('.csn-search', 'interest rate'); await p.waitForTimeout(300); lg('"interest rate" finds: ' + await p.$$eval('.csn-res .csn-tile b', l => l.map(b => b.textContent).join(', '))); await p.fill('.csn-search', ''); await p.waitForTimeout(200);
  await p.click('#cs-gear'); lg('list settings: ' + await p.$eval('.cs-set-h b', e => e.textContent)); await p.click('[data-lst="logo"]'); lg('logos off: ' + await p.evaluate(() => document.body.classList.contains('no-chart-logos'))); await p.click('[data-lst="logo"]'); await p.click('[data-cs-close]');
  await p.evaluate(() => { const t = document.querySelector('.csn-tile[data-ch="TOTAL200"]'); if (t) t.click(); }); await p.waitForTimeout(800);
  lg('opened TOTAL200, timeframes: ' + await p.$$eval('#cs-tfs button:not([disabled])', l => l.map(b => b.textContent).join(','))); await p.keyboard.press('t'); lg('t'); await p.waitForTimeout(500); await p.keyboard.type('BTC'); await p.waitForTimeout(300); lg('typed'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); lg('enter');
  await p.click('#cs-gear').catch(e => errs.push('gear: ' + e.message)); await p.waitForTimeout(300); lg('chart settings: ' + await p.$eval('.cs-set-h b', e => e.textContent)); await p.click('[data-scope="one"]').catch(e => errs.push('scope: ' + e.message)); await p.keyboard.press('Escape');
  await p.click('#cs-wl').catch(e => errs.push('wl: ' + e.message)); await p.click('#cs-wl').catch(() => {});
  const d = await p.$('.csn-drag'), bb = d && await d.boundingBox(); if (bb) { await p.mouse.move(bb.x + 3, bb.y + 200); await p.mouse.down(); await p.mouse.move(bb.x + 200, bb.y + 200, { steps: 5 }); await p.mouse.up(); }
  lg('slim: ' + await p.$eval('#cs-side', e => e.className + ' ' + e.offsetWidth));
  await p.screenshot({ path: path.join(require('os').tmpdir(), 'charts-test.png') });
  console.log('tiles:', tiles, '| asset:', await p.textContent('#cs-asset').catch(() => '?'));
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no script errors');
  await b.close(); process.exit(errs.length ? 1 : 0);
})();
