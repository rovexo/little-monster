// Pictures for sharing (1200 × 630), drawn with the monster itself: node tools/media.mjs <folder>
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import drawing from '../src/drawing.js';

const to = process.argv[2] ?? 'media';
const css = readFileSync('src/monster.css', 'utf8');
const browser = await chromium.launch({ channel: 'chrome' });
const draw = async (name, title, wear, state, crooked) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const letters = [...title].map((char, n) => {
        const [down, turn] = crooked[n] ?? [0, 0];
        return char === ' ' ? ' ' : `<span style="display:inline-block;transform:translateY(${down}px) rotate(${turn}deg)">${char}</span>`;
    }).join('');
    await page.setContent(`<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=block" rel="stylesheet"><style>${css}
        body{margin:0;width:1200px;height:630px;background:#FFF6E3;color:#12161C;font:700 104px/1.05 'Space Grotesk',sans-serif;letter-spacing:-.03em;position:relative;overflow:hidden}
        h1{position:absolute;left:80px;right:60px;bottom:120px;margin:0;font:inherit;white-space:nowrap}small{position:absolute;left:84px;bottom:52px;font-size:30px;letter-spacing:-.01em;color:#454C57}
        .monster{animation:none}.monster *{animation-play-state:paused!important}.at{position:absolute;transform:scale(5.4);transform-origin:0 0}</style>
        <h1>${letters}</h1><small>cbx-configurator.com/en/little-monster</small>
        <div class="at"><div class="monster" data-state="${state}" data-wear="${wear}">${drawing}</div></div>`);
    await page.evaluate(async () => {
        await document.fonts.ready;
        const span = document.querySelectorAll('h1 span')[Number(document.querySelector('h1').dataset.on ?? 9)].getBoundingClientRect();
        const at = document.querySelector('.at');
        at.style.left = `${span.left + span.width / 2}px`;
        at.style.top = `${span.top + 46}px`;
    });
    await page.screenshot({ path: `${to}/${name}.png` });
    await page.close();
};
const dent = (mid) => ({ [mid - 3]: [4, 3], [mid - 2]: [12, 6], [mid - 1]: [21, 3], [mid]: [24, 0], [mid + 1]: [18, -4], [mid + 2]: [9, -6], [mid + 3]: [3, -3] });
await draw('share', 'A pet for your website', '', 'wave', dent(12));
await draw('share-how-it-works', 'It walks on your text', 'shades', 'look', dent(11));
await browser.close();
