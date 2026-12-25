# The promo film of the Chrome extension

28 seconds, 1920 × 1080. What it shows is the extension's own script at work on our pages; the popup is the real one.

1. `node rec.cjs arrive swing break letter dress` records the scenes. The monster decides for itself, so look at them and set the times in `cut.js`.
2. `node popup.cjs`. Copy `store/chrome/marquee-1400x560.png`, `chrome/icons/128.png` and Space Grotesk (`@fontsource/space-grotesk`, latin 500 and 700, woff2) here.
3. `node render.cjs promo film`, or `node render.cjs promo stills 2.6,7` for single moments. Needs Google Chrome and ffmpeg.

The music is synthesised by `music.mjs`.
