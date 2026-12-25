// Pictures for the Chrome Web Store (1280 × 800, five moments of each trick to choose from, the small tile, 440 × 280, and the marquee, 1400 × 560): node tools/store.mjs [tiles]
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import drawing from '../src/drawing.js';

const site = 'https://www.cbx-configurator.com/en/little-monster';
const css = readFileSync('src/monster.css', 'utf8');
const browser = await chromium.launch({ channel: 'chrome' });
const shot = async (name, path, trick, wait, scroll = 0) => {
    const page = await browser.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1.6 });
    await page.goto(site + path);
    await page.getByRole('button', { name: 'Necessary only' }).click({ timeout: 8000 }).catch(() => {});
    await page.waitForFunction(() => window.LittleMonster?.running, null, { timeout: 15000 });
    await page.mouse.move(795, 495);
    await page.addStyleTag({ content: '[data-consent-open], .consent-open, [aria-label*="ookie"] { visibility: hidden !important }' });
    if (scroll) await page.evaluate((y) => window.scrollTo(0, y), scroll);
    await page.waitForTimeout(5000);
    await page.evaluate((one) => window.LittleMonster.play(one), trick);
    for (const [n, ms] of wait.entries()) { // Several moments: a person chooses the best.
        await page.waitForTimeout(ms);
        await page.screenshot({ path: `store/chrome/${name}-${n + 1}.png` });
    }
    await page.close();
};
const tile = async () => {
    const page = await browser.newPage({ viewport: { width: 440, height: 280 } });
    await page.setContent(`<style>${css} body{margin:0;background:#FFF6E3;overflow:hidden} *{animation:none!important;will-change:auto!important} .monster{position:absolute!important;left:0!important;top:0!important}
        .monster svg{left:0!important;top:0!important;overflow:visible;filter:none!important}</style><div class="monster" data-state="wave">${drawing}</div>`);
    await page.locator('.m-all').evaluate((one) => {
        const seen = [...one.querySelectorAll('.m-horn, .m-fur, .m-leg ellipse, .m-arm circle')].map((part) => part.getBoundingClientRect());
        const [l, t, r, b] = [Math.min(...seen.map((x) => x.left)), Math.min(...seen.map((x) => x.top)), Math.max(...seen.map((x) => x.right)), Math.max(...seen.map((x) => x.bottom))];
        const scale = 210 / (b - t);
        const svg = one.closest('svg');
        svg.style.transformOrigin = '0 0';
        svg.style.transform = `translate(${220 - ((l + r) / 2) * scale}px, ${140 - ((t + b) / 2) * scale}px) scale(${scale})`;
    });
    await page.screenshot({ path: 'store/chrome/tile-440x280.png' });
    await page.close();
};
// The monster stands on its own name, as it does on every page. The font comes from the web: a picture, nothing that ships.
const marquee = async () => {
    const page = await browser.newPage({ viewport: { width: 1400, height: 560 } });
    await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700"><style>${css} body{margin:0;background:#FFF6E3;overflow:hidden;font-family:'Space Grotesk';color:#0E141B}
        *{animation:none!important;will-change:auto!important} h1{position:absolute;left:100px;top:268px;margin:0;font-size:188px;line-height:1;letter-spacing:-.045em;white-space:nowrap} h1 i{font-style:normal;color:#2843DE}
        p{position:absolute;left:110px;top:474px;margin:0;font-size:36px;font-weight:500} .monster{position:absolute!important;left:0!important;top:0!important}
        .monster svg{left:0!important;top:0!important;overflow:visible;filter:none!important}</style><h1>Little <b>M</b>onster<i>.</i></h1><p>It walks on the page you are looking at.</p><div class="monster" data-state="wave">${drawing}</div>`);
    await page.evaluate(() => Promise.all([document.fonts.load('700 188px "Space Grotesk"'), document.fonts.load('500 36px "Space Grotesk"')]));
    await page.locator('.m-all').evaluate((one) => {
        const seen = [...one.querySelectorAll('.m-horn, .m-fur, .m-leg ellipse, .m-arm circle')].map((part) => part.getBoundingClientRect());
        const [l, t, r, b] = [Math.min(...seen.map((x) => x.left)), Math.min(...seen.map((x) => x.top)), Math.max(...seen.map((x) => x.right)), Math.max(...seen.map((x) => x.bottom))];
        const word = document.querySelector('b').getBoundingClientRect();
        const scale = 236 / (b - t);
        const svg = one.closest('svg');
        svg.style.transformOrigin = '0 0';
        svg.style.transform = `translate(${word.left + word.width * 0.5 - ((l + r) / 2) * scale}px, ${297 - b * scale}px) scale(${scale})`;
    });
    await page.screenshot({ path: 'store/chrome/marquee-1400x560.png' });
    await page.close();
};
await Promise.all([
    tile(),
    marquee(),
    ...(process.argv[2] === 'tiles' ? [] : [
        shot('break', '', 'break', [1200, 900, 900, 900, 900], 560),
        shot('letter', '/how-it-works', 'letter', [1500, 1200, 1200, 1200, 1200], 90),
        shot('swing', '', 'swing', [7500, 1500, 1500, 1500, 1500], 260),
        shot('walk', '/how-it-works', 'dress', [2500, 1500, 1500, 1500, 1500], 60),
    ]),
]);
await browser.close();
