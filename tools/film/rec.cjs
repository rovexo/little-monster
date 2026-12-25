// Records the extension's own script at work on our pages: node rec.cjs <scene> ...
const { chromium } = require('@playwright/test'); const fs = require('fs');
const SITE = 'https://www.cbx-configurator.com/en';
const HOW = '/little-monster/how-it-works', HOME = '/little-monster';
const SCENES = { // done: what shows that the trick has begun; after: seconds to go on filming
  arrive: { path: HOME, secs: 9 },
  swing: { path: HOME, scroll: 260, trick: 'swing', done: '.monster-swing, .monster-rope, [class*=swing]', after: 16 },
  break: { path: HOME, scroll: 610, trick: 'break', done: '.monster-hole', after: 14, again: 30000 },
  letter: { path: HOW, scroll: 60, trick: 'letter', after: 14, dark: true },
  pointer: { path: HOW, scroll: 60, trick: 'pointer', done: '.monster-pointer-fake', after: 5 },
  break2: { path: HOME, scroll: 540, trick: 'break', done: '.monster-hole', after: 14, again: 30000 },
  pointer2: { path: HOME, scroll: 0, trick: 'pointer', done: '.monster-pointer-fake', after: 5 },
  dress: { path: HOW, scroll: 190, trick: 'crown', after: 7 },
};
(async () => { const b = await chromium.launch({ channel: 'chrome' });
  const one = async (name) => { const s = SCENES[name]; const dir = `${__dirname}/r-${name}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    const cx = await b.newContext({ viewport: { width: 800, height: 450 }, deviceScaleFactor: 2.4, colorScheme: s.dark ? 'dark' : 'light', bypassCSP: true }); const p = await cx.newPage(); if (name.startsWith('pointer')) await p.addInitScript(() => { const m = window.matchMedia.bind(window); console.log('fine', m('(hover: hover) and (pointer: fine)').matches); window.matchMedia = (q) => q.includes('pointer: fine') ? { matches: true, addEventListener() {}, removeEventListener() {} } : m(q); }); p.on('console', (e) => e.text().startsWith('fine') && console.log(e.text())); const own = [];
    await p.route(/\/(little-)?monster[^/]*\.js/, (r) => { own.push(r.request().url().split('/').pop()); return r.abort(); });
    await p.goto(SITE + s.path); await p.getByRole('button', { name: 'Necessary only' }).click({ timeout: 8000 }).catch(() => {});
    await p.addStyleTag({ content: '[data-consent-open], .consent-open, [aria-label*="ookie"] { visibility: hidden !important }' });
    await p.waitForTimeout(1500); if (s.scroll) await p.evaluate((y) => window.scrollTo(0, y), s.scroll); await p.mouse.move(795, 445);
    const cdp = await cx.newCDPSession(p); const log = []; const marks = {}; let t0 = 0; let i = 0; const keep = true;
    cdp.on('Page.screencastFrame', (f) => { t0 ||= f.metadata.timestamp; if (keep && i > 900 && !marks.done) { }  const file = `${String(i++).padStart(5, '0')}.jpg`; log.push([+(f.metadata.timestamp - t0).toFixed(4), file]); fs.writeFile(`${dir}/${file}`, Buffer.from(f.data, 'base64'), () => {}); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    const start = async () => { await p.addScriptTag({ path: `${__dirname}/../../dist/little-monster.min.js` }); return p.evaluate(() => { window.LittleMonster.start({ force: true }); return window.LittleMonster.running; }); };
    const now = () => log.length ? log.at(-1)[0] : 0; const mouse = [];
    if (s.trick) { await start(); await p.waitForTimeout(6000); }
    await p.evaluate(() => { window.TRACK = []; const f = () => { const e = document.querySelector('.monster .m-all'); if (e) { const r = e.getBoundingClientRect(); window.TRACK.push([Date.now() / 1000, Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]); } requestAnimationFrame(f); }; f(); });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080 }); await p.waitForTimeout(300);
    if (!s.trick) { marks.run = await start(); }
    if (s.trick) { const begun = Date.now(); let last = 0; let px = 0; let at = null; let since = 0;
      while (Date.now() - begun < 75000) {
        if (Date.now() - last > (s.again || 9000)) { const ok = await p.evaluate((t) => window.LittleMonster.play(t), s.trick); if (ok) { last = Date.now(); marks.play = now(); if (!s.done) { marks.done = now(); break; } } }
        if (s.done && await p.evaluate((q) => !!document.querySelector(q), s.done)) { marks.done = now(); break; }
        if (name.startsWith('pointer')) { const r = await p.evaluate(() => { const m = [...document.querySelectorAll('.monster .m-horn')].map((e) => e.getBoundingClientRect()); return m.length ? { x: (Math.min(...m.map((q) => q.left)) + Math.max(...m.map((q) => q.right))) / 2, y: Math.min(...m.map((q) => q.top)) } : null; });
          if (r && (!at || Math.abs(r.x - at.x) > 45 || Math.abs(r.y - at.y) > 25)) { const dir = Math.abs(r.x - px) > 1 ? Math.sign(r.x - px) : 0; at = { x: r.x + dir * 30, y: r.y }; r.x = at.x; await p.mouse.move(r.x + 4, r.y - 12, { steps: 12 }); mouse.push([now(), r.x + 4, r.y - 12]); } if (r) px = r.x; }
        await p.waitForTimeout(150); }
      if (marks.done && name.startsWith('pointer')) { await p.waitForTimeout(2500); console.log('hover', await p.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches)); for (let k = 0; k < 40; k++) { const q = [at.x + 4 + 60 * Math.sin(k / 6), at.y - 12 - 10 * Math.sin(k / 4)]; await p.mouse.move(...q); mouse.push([now(), ...q]); await p.waitForTimeout(60); } }
      await p.waitForTimeout((marks.done ? s.after : 0.1) * 1000); } else await p.waitForTimeout(s.secs * 1000);
    const track = await p.evaluate(() => window.TRACK || []);
    await cdp.send('Page.stopScreencast'); await p.waitForTimeout(300);
    fs.writeFileSync(`${dir}/log.json`, JSON.stringify({ log, marks, mouse, track: track.map(([t, x, y]) => [+(t - t0).toFixed(3), x, y]) })); console.log(name, log.length, 'frames', (log.length / log.at(-1)[0]).toFixed(0) + ' fps', JSON.stringify(marks), [...new Set(own)].join(',')); await cx.close(); };
  const todo = process.argv.slice(2); await Promise.all([0, 1, 2].map(async () => { while (todo.length) await one(todo.shift()).catch((e) => console.log('ERR', e.message.slice(0, 200))); })); await b.close(); })();
