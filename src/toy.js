// The round button as a toy of the monster: a trampoline that gives way and swings back, and a treadmill that turns
// under its feet. The button works as ever meanwhile, and gets its own look back at the end.
import { host } from './host';

const STIFF = 900; // The button as a spring: about five swings a second,
const DAMP = 8; // gone after a second.

let push = 0; // How far it is pressed down (px), and how fast it moves.
let speed = 0;
let angle = 0; // Degrees the treadmill has turned.
let turning = false;
let spin = 0; // Degrees a second the mark goes on turning after the monster got off: it runs out.
let looping = false;

let last = null; // The button it last played with: it gets its own look back, also when it went out of play meanwhile.
const parts = () => {
    const now = host.toy();
    last = now ?? last;
    return now;
};
const button = () => (parts() ?? last)?.button;
const mark = () => last?.mark;

/** Where its upper edge is, in page coordinates. Null while it cannot be played with. */
export const place = () => {
    const now = parts();
    if (!now) {
        return null;
    }
    const box = now.frame.getBoundingClientRect(); // The frame stays put while the button swings.
    return box.width ? { x: box.left + box.width / 2 + scrollX, y: box.top + scrollY, r: box.height / 2, folded: box.width < box.height + 12 } : null;
};

export const pressed = () => push;
export const rising = () => speed < 0 && push <= 0.5;

const tidy = (one) => {
    one.style.transform = one.style.transformOrigin = one.style.transition = '';
    if (mark()) {
        mark().style.transform = '';
    }
};

const loop = (before) => requestAnimationFrame((now) => {
    const one = button();
    if (!one) {
        looping = false;
        return;
    }
    for (let left = Math.min(0.05, Math.max(0, (now - before) / 1000)); left > 0; left -= 0.004) { // Small steps: a stiff spring.
        const dt = Math.min(left, 0.004);
        speed += (-STIFF * push - DAMP * speed) * dt;
        push += speed * dt;
    }
    const frame = Math.min(0.05, Math.max(0, (now - before) / 1000));
    if (!turning && spin) { // Spins on with the speed it was left with, slower and slower.
        angle += spin * frame;
        spin *= Math.exp(-1.4 * frame);
        if (Math.abs(spin) < 80) {
            spin = 0;
        }
    }
    if (!turning && !spin && angle) { // Runs out to the next upright position.
        const upright = Math.round(angle / 360) * 360;
        angle += (upright - angle) * 0.12;
        if (Math.abs(upright - angle) < 0.5) {
            angle = 0;
        }
    }
    if (!turning && !spin && !angle && Math.abs(push) < 0.1 && Math.abs(speed) < 4) {
        push = speed = 0;
        looping = false;
        one.style.borderRadius = '';
        one.style.transform = '';
        setTimeout(() => looping || tidy(one), 350);
        return;
    }
    one.style.transform = `translateY(${push.toFixed(2)}px) scale(${(1 + push * 0.005).toFixed(4)}, ${(1 - push * 0.012).toFixed(4)})`;
    if (mark()) {
        mark().style.transform = angle ? `rotate(${angle.toFixed(1)}deg)` : '';
    }
    loop(now);
});

const wake = () => {
    if (looping) {
        return;
    }
    looping = true;
    const one = button();
    one.style.transition = 'border-radius .3s ease, box-shadow .18s ease';
    one.style.transformOrigin = '50% 100%';
    loop(performance.now());
};

/** Something lands on it with this speed (px/s). */
export const hit = (fall) => {
    speed += fall * 0.4;
    wake();
};

/** The belt runs by this many pixels: round, and the mark goes with it. */
export const turn = (by, r) => {
    turning = true;
    angle -= (by / r) * (180 / Math.PI);
    wake();
    button().style.borderRadius = '50%';
};

/** Left alone: it swings and turns out by itself. `by`: how fast (px/s, sideways) the monster got off, which sets the mark spinning. */
export const rest = (by = 0, r = 22) => {
    turning = false;
    spin = -(by / Math.max(10, r)) * (180 / Math.PI);
    if (Math.abs(spin) >= 80) {
        wake();
        button().style.borderRadius = '50%';
    }
};
