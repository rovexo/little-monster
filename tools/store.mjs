// Pictures for the Chrome Web Store (1280 × 800, five moments of each trick to choose from, and the small tile, 440 × 280): node tools/store.mjs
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
    await page.setContent(`<style>${css} body{margin:0;background:#FFF6E3;overflow:hidden} *{animation:none!important} .monster{position:absolute!important;left:0!important;top:0!important}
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
await Promise.all([
    tile(),
    shot('break', '', 'break', [1200, 900, 900, 900, 900], 560),
    shot('letter', '/how-it-works', 'letter', [1500, 1200, 1200, 1200, 1200], 90),
    shot('swing', '', 'swing', [7500, 1500, 1500, 1500, 1500], 260),
    shot('walk', '/how-it-works', 'dress', [2500, 1500, 1500, 1500, 1500], 60),
]);
await browser.close();
