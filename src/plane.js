// Thrown off the page, the monster flies past in an old biplane, goggles on, and tells the visitor what it thinks.
import drawing from './drawing';

const BACK = `<svg viewBox="0 0 190 130" width="190" height="130"><path class="p-scarf" d="M58 66q-14-9-25-2t-24-3q4 9 12 10 14 2 22-2t15 2z"/><path class="p-body" d="M5 70L1 45q11-4 22 22z"/><path d="M106 38v50M146 38v50M106 88l40-50" class="p-strut"/></svg>`;
const FRONT = `<svg viewBox="0 0 190 130" width="190" height="130"><g class="p-fist"><path d="M82 70q9-6 7-24" stroke="#12161C" stroke-width="8"/><path d="M82 70q9-6 7-24" stroke="#4354DB" stroke-width="5.5"/><circle cx="89" cy="42" r="6" fill="#4354DB" stroke="#12161C" stroke-width="1.3"/><path d="M86.5 40v4M89 39.5v4M91.5 40v4" stroke="#12161C"/></g><path class="p-strut" d="M118 92l7 14M136 92l-7 14"/><circle class="p-wheel" cx="127" cy="107" r="8.5"/><circle cx="127" cy="107" r="3" fill="#A9AFB8"/>
<path class="p-body" d="M5 66l38 4q4 8 25 8t27-8h55q16 1 16 12t-16 12H72L9 76z"/><path d="M148 70q18 1 18 12t-18 12q5-12 0-24z" fill="#3A404C" stroke="#12161C" stroke-width="1.5"/>
<path d="M78 80l10-1 1 9-10 1z" fill="#FFC95C" stroke="#12161C" stroke-dasharray="2 1.5"/><path d="M20 72l14 2M24 78l12 2" stroke="#8E2A1E" stroke-width="1.5" stroke-linecap="round"/>
<rect class="p-wing" x="96" y="31" width="62" height="7" rx="3.5"/><rect class="p-wing" x="94" y="86" width="62" height="7" rx="3.5"/><circle cx="168" cy="82" r="3.5" fill="#12161C"/><ellipse class="p-prop" cx="171" cy="82" rx="2.5" ry="25"/>
<g class="p-smoke"><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/></g></svg>`;

/** Across the window once, from the side it was thrown off: `from` is -1 for the left, 1 for the right. */
export const fly = (layer, from) => {
    const plane = document.createElement('div');
    const right = from ? -from : Math.random() < 0.5 ? 1 : -1; // Which way it flies.
    const span = document.documentElement.clientWidth + 240;
    const time = 5.5 + span / 1100; // Seconds.
    const base = innerHeight * (0.22 + Math.random() * 0.25);
    const stall = 0.35 + Math.random() * 0.3; // Where the engine coughs and it drops for a moment.
    plane.className = 'monster-plane';
    plane.dataset.plane = '';
    plane.style.setProperty('--way', right);
    plane.innerHTML = `${BACK}<div class="monster" data-state="pilot">${drawing}<b class="monster-words"><i>#@%&amp;*!</i></b></div>${FRONT}`;
    layer.append(plane);
    const pilot = plane.querySelector('.monster');
    const height = (t) => base + 24 * Math.sin(t * 2.1) + 9 * Math.sin(t * 5.3) + Math.min(90, innerHeight * 0.12) * Math.exp(-(((t / time - stall) / 0.07) ** 2));
    let t = 0;
    let last = performance.now();
    const step = (now) => {
        t += Math.min(0.05, (now - last) / 1000);
        last = now;
        const part = t / time;
        if (part >= 1) {
            plane.remove();
            return;
        }
        const x = (right > 0 ? part : 1 - part) * span - 215;
        const climb = (height(t + 0.05) - height(t - 0.05)) / 0.1;
        const tilt = Math.atan2(climb, span / time) * (180 / Math.PI) * 0.7 + 3 * Math.sin(t * 8);
        plane.style.transform = `translate3d(${x.toFixed(1)}px, ${height(t).toFixed(1)}px, 0) scaleX(${right}) rotate(${tilt.toFixed(1)}deg)`;
        const state = part > 0.2 && part < 0.88 ? 'curse' : 'pilot';
        if (pilot.dataset.state !== state) {
            pilot.dataset.state = state;
        }
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
};
