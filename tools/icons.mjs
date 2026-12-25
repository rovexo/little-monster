// Draws the icons of the Chrome extension and of the WordPress directory from the monster itself.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import drawing from '../src/drawing.js';

const css = readFileSync('src/monster.css', 'utf8');
const browser = await chromium.launch({ channel: 'chrome' });
const draw = async (path, size, back = 'transparent') => {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>${css} body{margin:0;background:${back}} .monster{left:0!important;top:0!important} *{animation:none!important}
        .monster svg{left:0!important;top:0!important;width:${size}px;height:${size}px;overflow:visible;filter:none!important}
        </style><div class="monster" data-state="look">${drawing}</div>`);
    await page.locator('.m-all').evaluate((one, s) => { // Its own outline fills the square.
        const seen = [...one.querySelectorAll('.m-horn, .m-fur, .m-leg ellipse, .m-arm circle')].map((part) => part.getBoundingClientRect());
        const [l, t, r, b] = [Math.min(...seen.map((x) => x.left)), Math.min(...seen.map((x) => x.top)), Math.max(...seen.map((x) => x.right)), Math.max(...seen.map((x) => x.bottom))];
        const scale = (s * 0.92) / Math.max(r - l, b - t);
        const svg = one.closest('svg');
        svg.style.transformOrigin = '0 0';
        svg.style.transform = `translate(${s / 2 - ((l + r) / 2) * scale}px, ${s / 2 - ((t + b) / 2) * scale}px) scale(${scale})`;
    }, size);
    await page.screenshot({ path, omitBackground: true });
    await page.close();
};
mkdirSync('chrome/icons', { recursive: true });
mkdirSync('wordpress/directory', { recursive: true });
await Promise.all([16, 32, 48, 128].map((size) => draw(`chrome/icons/${size}.png`, size)));
await draw('wordpress/directory/icon-256x256.png', 256, '#FFF6E3');
await draw('wordpress/directory/icon-128x128.png', 128, '#FFF6E3');
await browser.close();
