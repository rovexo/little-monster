// node render.cjs <film> stills <t,t,...> | node render.cjs <film> film
const { chromium } = require('@playwright/test'); const fs = require('fs'); const { execFileSync, spawn } = require('child_process');
const [, , name, mode, times] = process.argv; const FPS = 60; const dir = `${__dirname}/frames-${name}`;
(async () => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir); const b = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
  const open = async () => { const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERROR', e.message)); await p.goto(`file://${__dirname}/promo.html`); await p.waitForFunction(() => window.READY); return p; };
  const take = async (p, t, file) => { const d = await p.evaluate(async (t) => { await window.seek(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, t); fs.writeFileSync(file, Buffer.from(d.slice(d.indexOf(',') + 1), 'base64')); };
  const p0 = await open(); const F = await p0.evaluate(() => window.FILM);
  if (mode === 'stills') { for (const t of times.split(',')) await take(p0, Number(t), `${dir}/s${t.padStart(6, '0')}.jpg`); await b.close(); return; }
  const n = F.length * FPS; const workers = 5; const size = Math.ceil(n / workers); await Promise.all(Array.from({ length: workers }, async (_, w) => { const p = w ? await open() : p0; for (let i = w * size; i < Math.min(n, (w + 1) * size); i++) await take(p, i / FPS, `${dir}/f${String(i).padStart(5, '0')}.jpg`); })); await b.close();
  fs.writeFileSync(`${dir}/plan.json`, JSON.stringify(F.plan)); execFileSync('node', [`${__dirname}/music.mjs`, String(F.length), `${dir}/music.wav`, `${dir}/plan.json`]);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', `${dir}/f%05d.jpg`, '-i', `${dir}/music.wav`, '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '224k', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '48000', '-movflags', '+faststart', `${__dirname}/little-monster-${name}.mp4`]);
  console.log(name, n, 'frames', (fs.statSync(`${__dirname}/little-monster-${name}.mp4`).size / 1e6).toFixed(1) + ' MB'); })();
