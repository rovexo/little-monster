const { chromium } = require('@playwright/test');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 300, height: 600 }, deviceScaleFactor: 4 });
  await p.addInitScript(() => { window.chrome = { tabs: { query: async () => [{ id: 1 }] }, scripting: { executeScript: async () => [{ result: true }] } }; });
  await p.goto(`file://${__dirname}/../../chrome/popup.html`); await p.waitForTimeout(600);
  const h = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, bw: document.body.getBoundingClientRect().width, h: document.body.getBoundingClientRect().height })); console.log(h);
  await p.screenshot({ path: 'popup.png', clip: { x: 0, y: 0, width: Math.min(300, h.bw + 0), height: Math.ceil(h.h) } }); await b.close(); })();
