import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const script = readFileSync('dist/little-monster.min.js', 'utf8');
const plain = readFileSync('tests/pages/plain.html', 'utf8');
const monster = (page) => page.locator('[data-monster]');

/** Serves `html` at a real address, with the script next to it. */
const open = async (page, html = plain, headers = {}) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.route('https://page.test/**', (route) => (route.request().url().endsWith('.js')
        ? route.fulfill({ contentType: 'text/javascript', body: script })
        : route.fulfill({ contentType: 'text/html', body: html, headers })));
    await page.goto('https://page.test/');
    return errors;
};
const come = async (page, options = {}) => {
    await page.addScriptTag({ url: 'https://page.test/little-monster.min.js' });
    expect(await page.evaluate((o) => window.LittleMonster.start(o), options)).toBe(true);
    await expect(monster(page)).not.toHaveAttribute('hidden', '', { timeout: 5000 });
};

test('walks on a page with rude styles, which do not reach it', async ({ page }) => {
    const errors = await open(page);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await come(page);
    await expect(monster(page)).toHaveAttribute('data-state', 'walk', { timeout: 15000 });
    expect(await monster(page).locator('> svg').evaluate((one) => getComputedStyle(one).maxWidth)).toBe('none');
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height);
    expect(errors).toEqual([]);
});

test('works under a strict content security policy', async ({ page }) => {
    const errors = await open(page, plain, { 'Content-Security-Policy': "default-src 'none'; script-src 'self'; img-src data:" });
    await come(page);
    await expect(monster(page)).toHaveAttribute('data-state', 'walk', { timeout: 15000 });
    expect(await monster(page).evaluate((one) => getComputedStyle(one).position)).toBe('absolute');
    expect(errors).toEqual([]);
});

test('leaves text exactly as it was, and the text nodes in place', async ({ page }) => {
    await open(page);
    await page.evaluate(() => {
        window.node = document.querySelector('#text').firstChild;
        window.was = node.data;
    });
    await come(page);
    await page.evaluate(() => window.LittleMonster.play('shove'));
    await page.waitForFunction(() => document.querySelector('.monster-wave'), null, { timeout: 20000 });
    expect(await page.evaluate(() => document.body.contains(window.node))).toBe(true);
    await page.evaluate(() => window.LittleMonster.stop());
    await expect(monster(page)).toHaveCount(0, { timeout: 5000 });
    await page.waitForFunction(() => window.node.data === window.was && document.querySelector('#text').childNodes.length === 1, null, { timeout: 5000 });
});

test('a framework can go on changing the text under its feet', async ({ page }) => {
    // What React does with a text node of its own: writes to it, and takes it out of its parent. Every 40 ms, wherever the monster is.
    const errors = await open(page, plain.replace('<p id="text">', '<p id="text"><i style="display:inline;font-size:inherit"></i>'));
    await page.evaluate(() => {
        const p = document.querySelector('#text');
        let node = p.lastChild;
        const text = node.data;
        let n = 0;
        setInterval(() => {
            n += 1;
            if (n % 10) {
                node.nodeValue = `${text} ${n}`;
            } else {
                p.removeChild(node); // Throws when the node is no longer a child of its parent.
                node = p.appendChild(document.createTextNode(`${text} ${n}`));
            }
            window.want = node.data;
        }, 40);
    });
    await come(page);
    for (let n = 0; n < 5; n += 1) {
        await page.evaluate(() => window.LittleMonster.play('shove'));
        await page.waitForTimeout(1800);
    }
    await page.evaluate(() => window.LittleMonster.stop());
    await page.waitForTimeout(2500);
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => document.querySelector('#text').textContent.replace(/\s+/g, ' ') === window.want.replace(/\s+/g, ' '))).toBe(true);
});

test('breaks a picture and mends it again', async ({ page }) => {
    test.setTimeout(60000);
    await open(page);
    await come(page, { mend: 3000 });
    await page.evaluate(() => window.scrollTo(0, 300));
    await expect(async () => {
        await page.evaluate(() => window.LittleMonster.play('break'));
        await expect(page.locator('[data-monster-hole]')).toHaveCount(1, { timeout: 4000 });
    }).toPass({ timeout: 40000 });
    await expect(page.locator('[data-monster-hole]')).toHaveCount(0, { timeout: 8000 });
    expect(await page.locator('img').first().evaluate((one) => getComputedStyle(one).visibility)).toBe('visible');
    await expect(page.locator('[data-monster-patch]')).toHaveCount(1);
});

test('stays away: less motion wanted, or a page it is kept from', async ({ page }) => {
    await open(page);
    await page.addScriptTag({ url: 'https://page.test/little-monster.min.js' });
    expect(await page.evaluate(() => window.LittleMonster.start({ except: '#text' }))).toBe(false);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await page.evaluate(() => window.LittleMonster.start())).toBe(false);
    expect(await page.evaluate(() => window.LittleMonster.start({ force: true }))).toBe(true);
});

// In five parts that run side by side.
for (let part = 0; part < 5; part += 1) {
    test(`every trick can be asked for without an error, part ${part + 1} of 5`, async ({ page }) => {
        test.setTimeout(60000);
        const errors = await open(page);
        await come(page);
        const tricks = (await page.evaluate(() => window.LittleMonster.tricks)).filter((one, n) => n % 5 === part);
        expect(tricks.length).toBeGreaterThan(3);
        for (const trick of tricks) {
            await page.evaluate((one) => window.LittleMonster.play(one), trick);
            await page.waitForTimeout(3500);
        }
        expect(errors).toEqual([]);
    });
}
