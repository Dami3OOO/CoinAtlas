# Promo: CoinAtlas Chrome Extension (Konzept)

- `extension-concept.html`: die Animation als eine Datei (Browser öffnen, läuft in Schleife). Coin-Logos und Kursdaten (12.12.2026, CoinGecko) sind eingebettet.
- `extension-concept.mp4` (1920×1080, 30 fps, 22 s) und `extension-concept.gif` (960 px, 15 fps).
- Neu rendern: `node promo/record.js` schreibt Einzelbilder nach `promo/frames/`, dann
  `ffmpeg -framerate 30 -i promo/frames/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 promo/extension-concept.mp4`.
  `promo/frames/` nicht committen.
- Die Seite ist ein erfundener, generischer Feed (keine echten Accounts oder Logos).
