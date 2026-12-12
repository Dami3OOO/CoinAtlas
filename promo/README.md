# Promo: CoinAtlas Chrome Extension (Konzept)

- `extension-concept.html`: die Animation als eine Datei (Browser öffnen, läuft in Schleife). Coin-Logos und Kursdaten (12.12.2026, CoinGecko) sind eingebettet.
- `extension-concept.mp4` (1920×1080, 30 fps, 22 s) und `extension-concept.gif` (960 px, 15 fps).
- Neu rendern: `node promo/record.js` schreibt Einzelbilder nach `promo/frames/`, dann
  `ffmpeg -framerate 30 -i promo/frames/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 promo/extension-concept.mp4`.
  `promo/frames/` nicht committen.
- Die Seite ist ein erfundener, generischer Feed (keine echten Accounts oder Logos).

## v2 (12.12.2026)
- `extension-concept-v2.html` (Animation mit Musik, Knopf „Sound on“), `extension-concept-v2.mp4` (1920×1080, 41 s, mit Musik aus dem CoinAtlas-Trailer v2.3), `extension-concept-v2.gif` (ohne Ton).
- Neu: zweiter Schalter „Embed charts in posts“, eingebettete Charts unter dem Post mit der Dot-Matrix-Münze aus Mobile (txCoinTex/txDrawCoin aus index.html, coin-backs.js), Preis-Analyse per Fadenkreuz wie im Locked Hoverchart, Klick auf „Open in CoinAtlas“ öffnet die Desktop-Seite (Screenshot). Gold-Theme wie im Trailer.
- Quelle zum Bearbeiten: `extension-concept-v2.src.html` (Platzhalter für Münzen, Kurse, Screenshot, Musik, TX_FONT und mobile-src/coin-back.js werden beim Bauen eingesetzt; Rückseiten wie Mobile).
- Neu rendern: `node promo/record-v2.js`, dann ffmpeg mit Tonspur (`-i musik.mp3 -map 0:v -map 1:a -t 41`).
