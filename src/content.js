// The page reacting to the monster: a heading's first letter it swings on, a word it shoves along its line, a
// button that flips like a pinball flipper, a list that follows its top item like a paper chain, a table row it drums on, the menu
// links tapping down like keys as it walks over them, and the lights going down for a moment. Every change is an animation or a
// wrapper that is taken away again: the page's text, its settings and the visitor's theme are never changed.

import { host } from './host';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True while the visitor's selection reaches into `node`: then the text is not put back yet, or the selection would be lost. */
export const chosen = (node) => {
    const now = getSelection();
    return Boolean(now && !now.isCollapsed && now.rangeCount && now.getRangeAt(0).intersectsNode(node));
};
const waiting = new Set(); // Puttings back that wait for the selection to end.
document.addEventListener('selectionchange', () => waiting.forEach((one) => one()));
const unlessChosen = (node, run) => {
    const once = () => {
        if (!node.parentNode || !chosen(node)) {
            waiting.delete(once);
            run();
        }
    };
    if (chosen(node)) {
        waiting.add(once);
    } else {
        run();
    }
};

const busy = new WeakSet(); // Text nodes with a part taken out, and the rest that stands behind it: not to be taken apart a second time.

/**
 * Takes the letters from `start` to `end` out of a text node and puts `stand` in their place; the returned function puts them back.
 * The text node itself stays where it is, only shorter: React, Vue and the like hold on to their text nodes, and one that was replaced
 * makes them fail at their next change. If such a framework wrote a new text meanwhile, that one stays.
 */
const swap = (node, start, end, stand) => {
    const text = node.data;
    const head = text.slice(0, start);
    const tail = document.createTextNode(text.slice(end));
    node.data = head;
    node.after(stand, tail);
    busy.add(node);
    busy.add(tail);
    return () => unlessChosen(stand, () => {
        stand.remove();
        tail.remove();
        busy.delete(node);
        if (node.data === head) {
            node.data = text;
        }
    });
};

/** Puts one letter in a box of its own that can move; `undo` puts the text back as it was. */
const wrap = (range) => {
    const { startContainer: node, startOffset: start, endOffset: end } = range;
    if (busy.has(node)) {
        return null;
    }
    const span = document.createElement('span');
    span.className = 'monster-moved';
    span.style.display = 'inline-block';
    span.textContent = node.data.slice(start, end);
    return { span, undo: swap(node, start, end, span) };
};

/** The first letter of a heading near (x, y) in page coordinates, above or level with it: where it can be grabbed. */
export const letterNear = (x, y) => {
    for (const heading of document.querySelectorAll(`${host.main} h1, ${host.main} h2, ${host.main} h3`)) {
        const box = heading.getBoundingClientRect();
        if (!box.width || box.top < 70 || box.bottom > innerHeight - 20) {
            continue;
        }
        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        let node = walker.nextNode();
        while (node && !node.textContent.trim()) {
            node = walker.nextNode();
        }
        const at = node ? node.textContent.search(/\S/) : -1;
        if (at < 0 || !/\p{L}/u.test(node.textContent[at])) {
            continue;
        }
        const range = document.createRange();
        range.setStart(node, at);
        range.setEnd(node, at + 1);
        const r = range.getBoundingClientRect();
        const left = r.left + scrollX;
        const top = r.top + scrollY;
        if (Math.abs(left - x) < 520 && top > y - 400 && top < y + 60) {
            return { range, left, top, width: r.width, height: r.height };
        }
    }
    return null;
};

/** The letter tilts under the monster's weight; `let go` springs it back with a wobble. */
export const swingLetter = (letter) => {
    const made = wrap(letter.range);
    if (!made) {
        return null;
    }
    const { span, undo } = made;
    span.style.transformOrigin = '90% 95%';
    const hang = span.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-24deg)', offset: 0.3 }, { transform: 'rotate(-17deg)', offset: 0.6 }, { transform: 'rotate(-22deg)' }],
        { duration: 1600, easing: 'ease-out', fill: 'forwards' });
    return {
        letGo: () => {
            hang.cancel();
            span.animate([{ transform: 'rotate(-22deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0)' }],
                { duration: 900, easing: 'ease-out' }).onfinish = undo;
        },
    };
};

/** The caret at a point of the window, in every browser (Firefox has only `caretPositionFromPoint`). */
const caretAt = (cx, cy) => {
    if (document.caretRangeFromPoint) {
        return document.caretRangeFromPoint(cx, cy);
    }
    const at = document.caretPositionFromPoint?.(cx, cy);
    if (!at?.offsetNode) {
        return null;
    }
    const range = document.createRange();
    range.setStart(at.offsetNode, at.offset);
    range.collapse(true);
    return range;
};

/** Text it may move: in the main part, not in a control, and not already moving. */
const movable = (node, also = 'h1, h2') => node?.nodeType === Node.TEXT_NODE && !busy.has(node) && node.parentElement?.closest(host.main)
    && !node.parentElement.closest(`a, button, label, input, select, textarea, [contenteditable], .monster-moved, .monster-wave${also ? `, ${also}` : ''}`);

/** The word right in front of its feet (page coordinates of its feet, which way it faces). */
const textAt = (x, y, face) => {
    for (const ahead of [22, 34, 48, 64]) {
        for (const down of [6, 11, 16]) {
            const at = caretAt(x + face * ahead - scrollX, y + down - scrollY);
            const node = at?.startContainer;
            if (movable(node) && /\S/.test(node.textContent[at.startOffset] ?? '')) {
                return at;
            }
        }
    }
    return null;
};

/**
 * Letters of a text node, from `start` to `end`, each in a little box of its own that can move; the words stay whole (no line breaks
 * inside them), and the spaces stay as they are. `undo` puts the text back as it was.
 */
const letters = (node, start, end) => {
    const text = node.textContent.slice(start, end);
    const outer = document.createElement('span');
    outer.className = 'monster-wave';
    const chars = [];
    for (const part of text.split(/(\s+)/)) {
        if (!part) {
            continue;
        }
        if (/^\s+$/.test(part)) {
            outer.append(part);
            continue;
        }
        const word = document.createElement('span');
        word.style.whiteSpace = 'nowrap';
        for (const char of part) {
            const one = document.createElement('span');
            one.style.display = 'inline-block';
            one.textContent = char;
            word.append(one);
            chars.push(one);
        }
        outer.append(word);
    }
    const undo = swap(node, start, end, outer);
    return { chars, undo };
};

/** Finished when the last of these animations is. */
const whenDone = (runs, then) => {
    let left = runs.length;
    if (!left) {
        then();
    }
    runs.forEach((run) => {
        run.onfinish = () => {
            left -= 1;
            if (!left) {
                then();
            }
        };
        run.oncancel = run.onfinish;
    });
};

/** A word in front of its feet that it can kick: the caret in it, or nothing. */
export const kickable = (x, y, face) => {
    lift();
    const at = textAt(x, y, face);
    const node = at?.startContainer;
    if (!node) {
        return null;
    }
    const text = node.textContent;
    let start = at.startOffset;
    let end = at.startOffset;
    while (start > 0 && /\S/.test(text[start - 1])) {
        start -= 1;
    }
    while (end < text.length && /\S/.test(text[end])) {
        end += 1;
    }
    return end - start >= 2 ? { node, start, end } : null;
};

/**
 * Kicked: the word jolts away from its foot, and a wave runs on through the letters after it, along the line,
 * smaller the further it goes, and dies out. The text is put back as it was.
 */
export const kick = (word, face) => {
    const { node } = word;
    if (!node.parentNode || reduced()) {
        return false;
    }
    const length = node.textContent.length;
    const from = face > 0 ? word.start : Math.max(0, word.end - 70);
    const to = face > 0 ? Math.min(length, word.start + 70) : word.end;
    const made = letters(node, from, to);
    const hit = face > 0 ? word.end - word.start : made.chars.length - (word.end - word.start);
    const runs = made.chars.map((one, n) => {
        const k = face > 0 ? n : made.chars.length - 1 - n; // Letters from the foot onwards.
        const struck = face > 0 ? n < hit : n >= hit;
        if (struck) {
            return one.animate([
                { transform: 'translate(0, 0)' }, { transform: `translate(${face * 9}px, -3px) rotate(${face * 8}deg)`, offset: 0.2 },
                { transform: `translate(${face * 4}px, 1px) rotate(${-face * 3}deg)`, offset: 0.55 }, { transform: 'translate(0, 0)' },
            ], { duration: 700, easing: 'cubic-bezier(.2,.8,.3,1)' });
        }
        const lift = 2 + 8 * Math.exp(-k / 22);
        return one.animate([
            { transform: 'translateY(0)' }, { transform: `translateY(${-lift}px) rotate(${-face * lift * 0.9}deg)`, offset: 0.35 },
            { transform: `translateY(${lift * 0.35}px) rotate(${face * lift * 0.3}deg)`, offset: 0.7 }, { transform: 'translateY(0)' },
        ], { duration: 460, delay: 90 + k * 24, easing: 'ease-in-out' });
    });
    whenDone(runs, made.undo);
    return true;
};

/** How far the line is pressed down, `t` seconds after it landed: softer and longer than a box, down, up past the line, down a little. */
export const TEXT_GIVE = 0.9;
export const textSag = (t, depth) => (t >= TEXT_GIVE ? 0 : depth * Math.exp(-4.5 * t) * Math.sin(11 * t) * (1 - (t / TEXT_GIVE) ** 4));

/**
 * It lands on a line of text: the letters under its feet give way in a dent, deepest under it, bending along the
 * curve, spring back past the line and settle, like a rope. Its feet go with them (`depth`, as with a box). The text is put back.
 */
export const dent = (x, y, depth) => {
    lift();
    if (reduced()) {
        return false;
    }
    let at = null;
    for (const down of [4, 9, 14]) {
        at = caretAt(x - scrollX, y + down - scrollY);
        if (movable(at?.startContainer, '')) {
            break;
        }
        at = null;
    }
    const node = at?.startContainer;
    if (!node) {
        return false;
    }
    const from = Math.max(0, at.startOffset - 16);
    const to = Math.min(node.textContent.length, at.startOffset + 16);
    if (!/\S/.test(node.textContent.slice(from, to))) {
        return false;
    }
    const made = letters(node, from, to);
    const SPREAD = 30; // px: how wide the dent is.
    const runs = made.chars.map((one) => {
        const box = one.getBoundingClientRect();
        const dx = box.left + box.width / 2 + scrollX - x;
        if (Math.abs(box.top + scrollY - y) > box.height * 0.8) {
            return null; // Another line.
        }
        const share = Math.exp(-((dx / SPREAD) ** 2));
        if (share < 0.04) {
            return null;
        }
        const frames = [];
        for (let n = 0; n <= 16; n += 1) {
            const down = textSag((TEXT_GIVE * n) / 16, depth) * share;
            const slope = down * (-2 * dx / SPREAD ** 2); // The bend of the line at this letter.
            frames.push({ transform: `translateY(${down.toFixed(2)}px) rotate(${(Math.atan(slope) * 57.3).toFixed(2)}deg)`, offset: n / 16 });
        }
        return one.animate(frames, { duration: TEXT_GIVE * 1000, delay: Math.abs(dx) * 0.8, easing: 'linear' });
    }).filter(Boolean);
    whenDone(runs, made.undo);
    return runs.length > 0;
};

/**
 * Standing or walking on a line of text: the letters under its feet are always pressed down a little, deepest
 * under it, and the dip goes along with it. A few dozen letters around its feet are wrapped at a time, and wrapped anew further on.
 * Returns how deep the line is under its feet now, which is where its feet go: rather a little low than in the air.
 */
const TREAD = 2.6; // px under its feet.
const TREAD_SPREAD = 20; // px: how wide the dip is.
let foot = null;
let settling = null; // Puts back at once a text that is still springing back.
let pen = null;
const FEET = 9; // px: half the width its feet stand on.

/** The text under its feet springs back and is put back as it was; at once when something else is about to move it. */
export const lift = (gently = false) => {
    if (!gently) {
        settling?.();
        settling = null;
    }
    if (!foot) {
        return;
    }
    const { made, chars } = foot;
    foot = null;
    if (!gently) {
        made.undo();
        return;
    }
    const runs = chars.map((one) => one.el.style.transform && one.el.animate([{ transform: one.el.style.transform }, { transform: 'none' }],
        { duration: 260, easing: 'ease-out' })).filter(Boolean);
    chars.forEach((one) => {
        one.el.style.transform = '';
    });
    settling = made.undo;
    whenDone(runs, made.undo);
};

export const tread = (x, ledge, dt, press = 1) => {
    if (reduced() || chosen(ledge.el)) { // Its text being selected: it does not press it down meanwhile.
        lift(true);
        return 0;
    }
    const fresh = !foot || foot.el !== ledge.el || Math.abs(foot.y - ledge.y) > 2 || x < foot.left || x > foot.right || !foot.made.chars[0]?.isConnected;
    if (fresh) {
        const same = foot?.el === ledge.el;
        const depth = same ? foot.depth : 0;
        const step = same ? foot.step : 0;
        lift();
        let at = null;
        for (const down of [3, 7, 12]) {
            at = caretAt(x - scrollX, ledge.y + down - scrollY);
            if (movable(at?.startContainer, '') && ledge.el.contains(at.startContainer)) {
                break;
            }
            at = null;
        }
        const node = at?.startContainer;
        if (!node) {
            return 0;
        }
        const from = Math.max(0, at.startOffset - 14);
        const to = Math.min(node.textContent.length, at.startOffset + 14);
        if (!/\S/.test(node.textContent.slice(from, to))) {
            return 0;
        }
        const made = letters(node, from, to);
        const style = getComputedStyle(node.parentElement);
        pen ??= document.createElement('canvas').getContext('2d');
        pen.font = style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const upper = style.textTransform === 'uppercase';
        const chars = made.chars.map((one) => {
            const box = one.getBoundingClientRect();
            // Where the ink of this letter begins: a capital or an ascender stands higher than a small letter.
            const m = pen.measureText(upper ? one.textContent.toUpperCase() : one.textContent);
            const baseline = box.top + (box.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
            return { el: one, mid: box.left + box.width / 2 + scrollX, half: box.width / 2, top: box.top + scrollY, tall: box.height, ink: baseline - m.actualBoundingBoxAscent + scrollY };
        }).filter((one) => Math.abs(one.top - ledge.y) < one.tall);
        const line = chars.filter((one) => Math.abs(one.top - chars[0]?.top) < 2);
        if (line.length < 4) {
            made.undo();
            return 0;
        }
        const ends = [line[0].mid, line[line.length - 1].mid];
        // Wrapped anew once it is closer than the dip's width to an end, unless the text itself ends there.
        foot = { el: ledge.el, y: ledge.y, made, chars, depth, step, left: from > 0 ? ends[0] + TREAD_SPREAD : -Infinity, right: to < node.textContent.length ? ends[1] - TREAD_SPREAD : Infinity };
    }
    const want = TREAD * press;
    const speed = press === 1 ? 8 : want > foot.depth ? 45 : 14; // Walking it settles in; skipping it hits the line hard and the line springs back.
    foot.depth += (want - foot.depth) * Math.min(1, dt * speed);
    // It stands on the letters right under its feet: up on a capital, down on small letters, the line between
    // words; a big heading as much as a line of text. Smoothed, so it steps rather than jumps.
    const under = foot.chars.filter((one) => Math.abs(one.mid - x) < one.half + FEET);
    const ground = under.length ? Math.min(...under.map((one) => one.ink)) - ledge.y : 0;
    foot.step += (ground - foot.step) * Math.min(1, dt * 14);
    for (const one of foot.chars) {
        const dx = one.mid - x;
        const share = Math.exp(-((dx / TREAD_SPREAD) ** 2));
        const down = foot.depth * share;
        const slope = down * (-2 * dx / TREAD_SPREAD ** 2);
        one.el.style.transform = share < 0.02 ? '' : `translateY(${down.toFixed(2)}px) rotate(${(Math.atan(slope) * 57.3).toFixed(2)}deg)`;
    }
    return foot.step + foot.depth;
};

/** A button or link it stomps on flips like a pinball flipper around its far end. */
export const flipper = (el, face) => {
    el.style.transformOrigin = face > 0 ? '100% 50%' : '0% 50%';
    el.animate([{ transform: 'rotate(0)' }, { transform: `rotate(${face * 9}deg)`, offset: 0.25 }, { transform: `rotate(${-face * 6}deg)`, offset: 0.5 },
        { transform: `rotate(${face * 2}deg)`, offset: 0.75 }, { transform: 'rotate(0)' }], { duration: 650, easing: 'ease-out' }).onfinish = () => {
        el.style.transformOrigin = '';
    };
};

/** The list it stands on: its items, if there are three or more. */
export const listOf = (el) => {
    const list = el?.closest(`${host.main} ul, ${host.main} ol`);
    const items = list ? [...list.children].filter((one) => one.matches('li')) : [];
    return items.length >= 3 ? items : null;
};

/** Pulled by its top item: the others follow one after another, like a paper chain, and fold back. */
export const chain = (items, face) => {
    items.slice(0, 8).forEach((item, n) => {
        const d = face * Math.max(6, 34 - n * 5);
        item.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${d}px) rotate(${face * 0.6}deg)`, offset: 0.4 }, { transform: `translateX(${-d * 0.2}px)`, offset: 0.75 },
            { transform: 'translateX(0)' }], { duration: 1500, delay: n * 90, easing: 'ease-in-out' });
    });
};

/** The table row at its feet, if any. */
export const rowAt = (x, y, on) => {
    const hit = document.elementsFromPoint(x - scrollX, y + 6 - scrollY).map((one) => one.closest(`${host.main} tr`)).find(Boolean);
    if (hit) {
        return hit;
    }
    const first = on?.closest?.(`${host.main} tr`) ?? on?.querySelector?.('table tr'); // On the box around a table: its first row.
    const top = first?.getBoundingClientRect().top;
    return first && top !== undefined && top + scrollY - y < 90 && top + scrollY - y > -10 ? first : null;
};

/** A table row in view, within reach of (x, y): page coordinates of a spot on its top. */
export const rowNear = (x, y) => {
    for (const row of document.querySelectorAll(`${host.main} tr`)) {
        const box = row.getBoundingClientRect();
        if (box.width < 120 || box.top < 80 || box.bottom > innerHeight - 20) {
            continue;
        }
        const top = box.top + scrollY;
        const spot = Math.min(Math.max(x, box.left + scrollX + 30), box.right + scrollX - 30);
        if (Math.abs(spot - x) < 520 && top > y - 380 && top < y + 300) {
            return { row, spot, y: top };
        }
    }
    return null;
};

/** Drummed on: the row's cells hop in a wave, and again. */
export const drum = (row) => {
    [...row.children].forEach((cell, n) => {
        cell.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)', offset: 0.3 }, { transform: 'translateY(1px)', offset: 0.6 }, { transform: 'translateY(0)' }],
            { duration: 320, delay: n * 70, iterations: 3, easing: 'ease-out' });
    });
};

let tapped = new WeakMap();

/** A menu link it walks over taps down like a key, once as it passes. */
export const key = (x, y) => {
    const link = document.elementsFromPoint(x - scrollX, y + 6 - scrollY).map((one) => one.closest(`header nav a, header nav button${host.lamp ? `, ${host.lamp}` : ''}`)).find(Boolean);
    if (!link || performance.now() - (tapped.get(link) ?? 0) < 900) {
        return;
    }
    tapped.set(link, performance.now());
    link.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(3px)', offset: 0.35 }, { transform: 'translateY(-1px)', offset: 0.7 }, { transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
};

/** The theme switch, where it can stand: page coordinates of its top middle, while it can be seen. */
export const switchSpot = () => {
    const one = host.lamp ? document.querySelector(host.lamp) : null;
    const box = one?.getBoundingClientRect();
    if (!box?.width || box.top < 0 || box.bottom > innerHeight) {
        return null;
    }
    return { x: box.left + box.width / 2 + scrollX, y: box.top + 8 + scrollY, el: one };
};

/**
 * The lights go down: a shade over the window (never the visitor's theme), and the monster's own shadow, large, on the page behind
 * it. Returns the way to put the light on again.
 */
export const dim = (layer, monster, x, y) => {
    const shade = document.createElement('div');
    shade.className = 'monster-shade';
    const shadow = document.createElement('div');
    shadow.className = 'monster-shadow';
    shadow.innerHTML = monster.querySelector('svg').outerHTML;
    Object.assign(shadow.style, { left: `${x}px`, top: `${y}px` });
    layer.append(shade, shadow);
    shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced() ? 0 : 180, fill: 'forwards' });
    shadow.animate([{ opacity: 0, transform: 'translate(-50%, -100%) scale(1.6)' }, { opacity: 0.55, transform: 'translate(-50%, -100%) scale(4.2)' }], { duration: 900, easing: 'ease-out', fill: 'forwards' });
    return () => {
        shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).onfinish = () => shade.remove();
        shadow.remove();
    };
};

/** For the browser tests: forget which keys were tapped. */
export const reset = () => {
    tapped = new WeakMap();
};
