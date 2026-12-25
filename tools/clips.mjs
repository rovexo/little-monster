// Records short square clips for sharing: node tools/clips.mjs <address of the page> <folder>. Needs ffmpeg.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { chromium } from '@playwright/test';

const [address, to] = process.argv.slice(2);
mkdirSync(to, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const clip = async (name, trick, states, seconds, prepare = '') => {
    const context = await browser.newContext({ viewport: { width: 720, height: 720 }, deviceScaleFactor: 1, recordVideo: { dir: `${to}/raw`, size: { width: 720, height: 720 } } });
    const begin = Date.now();
    const page = await context.newPage();
    await page.goto(address);
    await page.addStyleTag({ content: `.lm-tricks,.lm-note,[data-consent],header{display:none!important}.lm{padding-top:90px!important}${prepare}` });
    const state = () => page.evaluate(() => document.querySelector('little-monster')?.shadowRoot.querySelector('[data-monster]')?.dataset.state);
    let at = 0;
    for (let n = 0; n < 160 && !at; n += 1) {
        if (n % 20 === 12) {
            await page.evaluate((one) => window.LittleMonster?.play(one), trick);
        }
        at = states.includes(await state()) ? Date.now() - begin : 0;
        await page.waitForTimeout(250);
    }
    await page.waitForTimeout(seconds * 1000);
    const video = page.video();
    await context.close();
    if (at) {
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.max(0, at / 1000 - 1.5)), '-i', await video.path(), '-t', String(seconds), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', `${to}/${name}.mp4`]);
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${to}/${name}.mp4`, '-vf', 'fps=15,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse', `${to}/${name}.gif`]);
    }
    return `${name}: ${at ? 'recorded' : 'the trick did not come'}`;
};
console.log((await Promise.all([
    clip('break', 'break', ['uhoh'], 7, '.lm-lead{display:none}.lm-ground{margin-top:20px!important}.lm-box{order:2}'),
    clip('swing', 'swing', ['fetch-coil', 'tie'], 14),
    clip('letter', 'letter', ['hang'], 5),
])).join('\n'));
await browser.close();
rmSync(`${to}/raw`, { recursive: true, force: true });
