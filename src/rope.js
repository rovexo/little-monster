// The monster's rope with its hook: thrown over a higher edge, climbed, and drawn in again. Page coordinates.
let rope = null;

const lay = (hook, hand) => {
    const dx = hand.x - hook.x;
    const dy = hand.y - hook.y;
    rope.style.height = `${Math.hypot(dx, dy).toFixed(1)}px`;
    rope.style.transform = `translate(${hook.x.toFixed(1)}px, ${hook.y.toFixed(1)}px) rotate(${(-Math.atan2(dx, dy) * 180 / Math.PI).toFixed(2)}deg)`;
};

/** The hook on its way: 0 in the hand, 1 over the edge. */
export const cast = (layer, hand, to, part) => {
    if (!rope) {
        rope = document.createElement('div');
        rope.className = 'monster-rope';
        rope.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 22V8M12 8q0-5-7-4-3 1-2 6M12 8q0-5 7-4 3 1 2 6"/></svg>';
        layer.prepend(rope);
    }
    const out = 1 - (1 - part) ** 2;
    lay({ x: hand.x + (to.x - hand.x) * out, y: hand.y + (to.y - hand.y) * out - Math.sin(part * Math.PI) * 26 }, hand);
};

export const away = () => {
    const old = rope;
    rope = null;
    if (old) {
        old.style.transition = 'height .35s ease-in, opacity .2s .25s';
        old.style.height = '0px';
        old.style.opacity = 0;
        setTimeout(() => old.remove(), 500);
    }
};

export const out = () => rope !== null;
