// The monster's swing: two ropes tied to an edge and a little seat. It swings, climbs back up, or a rope snaps
// and it hangs on until the visitor takes it off, or it falls.
const ROPE = 74; // From the edge to the seat.
const APART = 14; // Each rope from the middle.

let box = null;

/** Draws the swing, hung at (x, y) of the page, at an angle (radians). `snapped`: -1 or 1, the rope that broke. */
export const draw = (layer, x, y, angle, snapped = 0, long = ROPE, knots = 2) => {
    if (!box) {
        box = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        box.setAttribute('class', 'monster-swing');
        box.dataset.swing = '';
        box.innerHTML = '<path class="s-rope s-rope-a"/><path class="s-rope s-rope-b"/><path class="s-seat"/><path class="s-knots"/>';
        layer.append(box);
    }
    box.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    box.lastElementChild.setAttribute('d', ['', 'M-17 0h6', 'M-17 0h6M11 0h6'][knots]);
    box.classList.toggle('s-bare', knots < 2 || long < 2);
    const cx = long * Math.sin(angle);
    const cy = long * Math.cos(angle);
    const ex = APART * Math.cos(angle);
    const ey = -APART * Math.sin(angle);
    const [a, b, seat] = box.children;
    if (snapped) { // The seat hangs from the rope that held, straight down; the broken end flutters.
        const held = -snapped;
        const hx = held * APART;
        a.setAttribute('d', held < 0 ? `M${hx} 0V${ROPE}` : `M${-APART} 0q-3 9 2 18`);
        b.setAttribute('d', held > 0 ? `M${hx} 0V${ROPE}` : `M${APART} 0q3 9 -2 18`);
        seat.setAttribute('d', `M${hx} ${ROPE}l${-held * 4} ${ROPE * 0.5}`);
        return;
    }
    a.setAttribute('d', `M${-APART} 0L${(cx - ex).toFixed(1)} ${(cy - ey).toFixed(1)}`);
    b.setAttribute('d', `M${APART} 0L${(cx + ex).toFixed(1)} ${(cy + ey).toFixed(1)}`);
    seat.setAttribute('d', `M${(cx - ex * 1.35).toFixed(1)} ${(cy - ey * 1.35).toFixed(1)}L${(cx + ex * 1.35).toFixed(1)} ${(cy + ey * 1.35).toFixed(1)}`);
};

/** Where the seat is, and where the end of the rope that held is. */
export const seat = (x, y, angle) => ({ x: x + ROPE * Math.sin(angle), y: y + ROPE * Math.cos(angle) });
export const end = (x, y, snapped) => ({ x: x - snapped * APART, y: y + ROPE });
export const LENGTH = ROPE;

/** Pulled up and away, or (when it broke) down it goes. */
export const away = (down = false) => {
    const one = box;
    box = null;
    if (!one) {
        return;
    }
    const go = one.animate([{ opacity: 1 }, { opacity: 0, transform: `${one.style.transform} translateY(${down ? 160 : -30}px)${down ? ' rotate(25deg)' : ' scaleY(.2)'}` }],
        { duration: down ? 900 : 600, easing: down ? 'cubic-bezier(.5,0,.9,.6)' : 'ease-in' });
    go.onfinish = () => one.remove();
};

/** How far a box is pressed down, `t` seconds after something landed on it: down, back up a little past, and still. */
export const GIVE = 0.6;
export const sag = (t, depth) => (t >= GIVE ? 0 : depth * Math.exp(-t * 7) * Math.sin(Math.min(t * 15, Math.PI / 2) + Math.max(0, t * 15 - Math.PI / 2) * 1.4) * (t * 15 < Math.PI / 2 ? 1 : 1));

/** The box it lands on gives a little under it and swings back; the monster's feet go with it (`sag`). Big boxes give less. */
export const give = (el, tall = 100, hard = 1) => {
    const depth = (tall > 400 ? 2.5 : tall > 160 ? 4 : 6) * hard;
    if (el) {
        const frames = [];
        for (let n = 0; n <= 12; n += 1) {
            frames.push({ transform: `translateY(${sag((GIVE * n) / 12, depth).toFixed(2)}px)`, offset: n / 12 });
        }
        el.animate(frames, { duration: GIVE * 1000, composite: 'add' });
    }
    return { start: performance.now(), depth };
};

/** Out of sight it hit something: a cloud of dust rises at the edge of the window, where it went down. */
export const dust = (layer, x, y) => {
    const cloud = document.createElement('div');
    cloud.className = 'monster-thud';
    cloud.style.left = `${x}px`;
    cloud.style.top = `${y}px`;
    for (let n = 0; n < 9; n += 1) {
        const bit = document.createElement('i');
        const dx = (n - 4) * 9 + (Math.random() - 0.5) * 8;
        bit.animate([{ transform: 'translate(-50%, 0) scale(.4)', opacity: 0.95 }, { transform: `translate(calc(-50% + ${dx * 1.6}px), ${-34 - Math.random() * 30}px) scale(${1.6 + Math.random()})`, opacity: 0 }],
            { duration: 1300 + Math.random() * 500, delay: 80 * Math.abs(n - 4), easing: 'cubic-bezier(.2,.8,.4,1)', fill: 'both' });
        cloud.append(bit);
    }
    layer.append(cloud);
    setTimeout(() => cloud.remove(), 2600);
};
