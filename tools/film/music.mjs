// The music and the clicks of a film, synthesised here (no samples, no rights): node music.mjs <seconds> <out.wav> <plan.json>
// plan: { drums: [from, to], lift: s, end: s, clicks: [s], hits: [s] }
import { readFileSync, writeFileSync } from 'node:fs';
const [, , secs, out, planFile] = process.argv; const plan = JSON.parse(readFileSync(planFile)); const SR = 44100; const N = Math.round(Number(secs) * SR);
const L = new Float32Array(N), R = new Float32Array(N), DL = new Float32Array(N), DR = new Float32Array(N); // D: goes to the echo
const hz = (m) => 440 * 2 ** ((m - 69) / 12); const TAU = Math.PI * 2; const BEAT = 0.5;
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
const put = (t, dur, f, gain = 1, pan = 0, echo = 0) => { const s = Math.round(t * SR); for (let i = 0; i < dur * SR && s + i < N; i++) { if (s + i < 0) continue; const v = f(i / SR, i) * gain; const l = v * Math.min(1, 1 - pan), r = v * Math.min(1, 1 + pan); L[s + i] += l; R[s + i] += r; DL[s + i] += l * echo; DR[s + i] += r * echo; } };
const kick = (t, g = 0.85) => put(t, 0.4, (x) => Math.sin(TAU * (48 * x + 9 * (1 - Math.exp(-x * 32)))) * Math.exp(-x * 9), g);
const clap = (t, g = 0.22) => { let hp = 0, last = 0; put(t, 0.22, (x) => { const n = rnd(); hp = 0.72 * (hp + n - last); last = n; return hp * (Math.exp(-x * 26) + 0.6 * Math.exp(-Math.abs(x - 0.012) * 300)); }, g, 0, 0.25); };
const hat = (t, g = 0.06, pan = 0.25) => { let last = 0; put(t, 0.07, (x) => { const n = rnd(); const v = n - last; last = n; return v * Math.exp(-x * 70); }, g, pan); };
const pluck = (t, m, g = 0.13, pan = 0) => put(t, 0.9, (x) => { const f = hz(m); return (Math.sin(TAU * f * x + 1.6 * Math.exp(-x * 9) * Math.sin(TAU * 2 * f * x)) + 0.25 * Math.sin(TAU * 3 * f * x) * Math.exp(-x * 14)) * Math.exp(-x * 5.5) * Math.min(1, x * 400); }, g, pan, 0.5);
const pad = (t, d, m, g, pan) => { let y = 0; put(t, d, (x) => { const f = hz(m); let v = 0; for (const c of [0.996, 1.004]) v += ((f * c * x) % 1) * 2 - 1; y += 0.05 * (v - y); return y * Math.min(1, x / 0.35) * Math.min(1, (d - x) / 0.35); }, g, pan, 0.15); };
const bass = (t, d, m, g = 0.3) => put(t, d, (x) => { const f = hz(m); return (Math.sin(TAU * f * x) + 0.3 * Math.sin(TAU * 2 * f * x) + 0.12 * Math.sin(TAU * 3 * f * x)) * Math.min(1, x * 120) * Math.min(1, (d - x) * 30); }, g);
const click = (t) => { put(t, 0.05, (x) => Math.sin(TAU * 2300 * x) * Math.exp(-x * 160), 0.2); put(t, 0.03, (x) => rnd() * Math.exp(-x * 300), 0.12); };
const whoosh = (t, d = 0.7, g = 0.11) => { let y = 0; put(t - d, d + 0.25, (x) => { const e = x < d ? (x / d) ** 3 : Math.exp(-(x - d) * 14); y += (0.03 + 0.3 * e) * (rnd() - y); return y * e; }, g * 2, 0, 0.3); };
const boom = (t, g = 0.7) => put(t, 1.6, (x) => Math.sin(TAU * (38 * x + 5 * (1 - Math.exp(-x * 14)))) * Math.exp(-x * 2.6), g, 0, 0.1);
// Am7 F C G: hopeful, not sweet.
const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 66 + 1]]; const roots = [33, 29, 36, 31];
const end = plan.end; const total = Number(secs);
for (let bar = 0; bar * 2 < total; bar++) { const t = bar * 2; const c = chords[bar % 4]; const intro = t < plan.drums[0]; const last = t >= end;
  const d = Math.min(2.05, total - t); if (last && t > end + 0.1) continue;
  const len = last ? total - t : d; const use = last ? chords[2] : c;
  use.forEach((m, i) => pad(t, len, m + (i > 1 ? 0 : 0), intro ? 0.045 : 0.05, [-0.5, 0.5, -0.2, 0.2][i]));
  if (last) { use.forEach((m, i) => pluck(t + i * 0.09, m + 12, 0.16, [-0.4, 0.4, -0.1, 0.2][i])); bass(t, 2.4, 36, 0.32); continue; }
  const pat = [0, 2, 1, 3, 2, 1, 3, 2]; for (let i = 0; i < 8; i++) if (!intro || i % 2 === 0) pluck(t + i * 0.25, use[pat[(i + bar) % 8]] + 12, (intro ? 0.08 : 0.1) * (i % 4 === 0 ? 1.25 : 1), i % 2 ? 0.45 : -0.45);
  if (!intro) for (const [o, l] of [[0, 0.42], [0.75, 0.2], [1, 0.42], [1.5, 0.4]]) bass(t + o, l, roots[bar % 4] + 12, 0.24);
}
for (let t = plan.drums[0]; t < plan.drums[1] - 0.01; t += BEAT) { const k = Math.round((t - plan.drums[0]) / BEAT); kick(t); if (k % 2) clap(t); hat(t + 0.25); if (t >= plan.lift) { hat(t + 0.125, 0.03, -0.3); hat(t + 0.375, 0.035, -0.3); } }
plan.clicks.forEach(click); plan.hits.forEach((t) => { whoosh(t); boom(t, 0.4); }); boom(end, 0.8);
// Echo (dotted eighth, crossed), a soft limiter, fade.
const D = Math.round(0.375 * SR); for (let i = D; i < N; i++) { DL[i] += DR[i - D] * 0.38; DR[i] += DL[i - D] * 0.38; }
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * 1.4)) * Math.min(1, i / 2000); const e = i >= D ? 1 : 0; const a = Math.tanh((L[i] + e * DR[i - D * e] * 0.45) * 1.15) * 0.88 * f, b = Math.tanh((R[i] + e * DL[i - D * e] * 0.45) * 1.15) * 0.88 * f; buf.writeInt16LE(Math.round(a * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(b * 32767), 46 + i * 4); }
writeFileSync(out, buf);
