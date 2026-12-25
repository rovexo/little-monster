import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium, expect, test } from '@playwright/test';

// Needs Playwright's own Chromium (npx playwright install chromium): Chrome itself no longer loads extensions from the command line.
test('the Chrome extension lets it loose, also on a page with a strict policy', async () => {
    const path = resolve('chrome');
    const context = await chromium.launchPersistentContext(mkdtempSync(join(tmpdir(), 'monster-')), {
        channel: 'chromium', args: [`--disable-extensions-except=${path}`, `--load-extension=${path}`], viewport: { width: 1200, height: 800 },
    });
    try {
        const page = context.pages()[0];
        await page.goto('chrome://extensions');
        const id = await page.evaluate(async () => (await chrome.developerPrivate.getExtensionsInfo()).find((one) => one.name === 'Little Monster').id);
        await context.route('https://strict.test/**', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Strict</title><h1>A strict page</h1><p>With a line of text that is long enough to walk on for a while.</p><button style="margin:200px">A button to stand on</button>',
            headers: { 'Content-Security-Policy': "default-src 'none'; require-trusted-types-for 'script'" } }));
        await page.goto('https://strict.test/');
        // Clicking the icon cannot be simulated, and only that click grants the page: the popup opens in a tab of its own and must say so politely.
        const popup = await context.newPage();
        const errors = [];
        popup.on('pageerror', (error) => errors.push(String(error)));
        await popup.goto(`chrome-extension://${id}/popup.html`);
        await expect(popup.locator('#note')).toHaveText(/does not let extensions onto this page/);
        await expect(popup.locator('#tricks')).toBeHidden();
        expect(errors).toEqual([]);
        expect(await popup.evaluate(() => chrome.runtime.getManifest().permissions)).toEqual(['activeTab', 'scripting']);
    } finally {
        await context.close();
    }
});
