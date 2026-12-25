// What the monster can walk on: the upper edge of every bordered box and of the first line of every text, in page coordinates.
import { host } from './host';

const SKIP = () => `[data-monster-broken], ${host.skip ? `${host.skip}, ` : ''}dialog, template, script, style, svg, [hidden], [aria-hidden="true"]`;
const TEXTS = 'h1, h2, h3, h4, p, li, dt, dd, figcaption, summary, blockquote';
const MARGIN = 22; // Keeps it clear of the edge of the window.

let found = [];
let pen = null;

/** How far below the top of its line box the letters of this text begin: from the font's own measures. */
const inkTop = (el, rect) => {
    pen ??= document.createElement('canvas').getContext('2d');
    const style = getComputedStyle(el);
    pen.font = style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    let sample = (el.textContent ?? '').trim().slice(0, 60);
    if (style.textTransform === 'uppercase' || style.fontVariantCaps.includes('small-caps')) {
        sample = sample.toUpperCase();
    }
    const m = pen.measureText(sample || 'x');
    const font = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
    const scale = style.fontVariantCaps.includes('small-caps') && style.textTransform !== 'uppercase' ? 0.78 : 1; // Small capitals are drawn smaller.
    // With small letters in it, it stands on top of the small letters: the capitals reach a little into its feet, but it never
    // stands in the air above a word (rather too low than too high).
    const ink = /\p{Ll}/u.test(sample) ? pen.measureText('xnuvwz').actualBoundingBoxAscent : m.actualBoundingBoxAscent * scale;
    const capsLow = m.fontBoundingBoxAscent - ink;
    return rect.top + (rect.height - font) / 2 + capsLow;
};

const clipOf = (el) => {
    for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
        const style = getComputedStyle(up);
        if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
            return up;
        }
    }
    return null;
};

/**
 * Looks the page through. Costs a little, so it runs when the browser is idle. With a `reach` only around the window and around the
 * monster (`near`, page coordinate): a foreign page can have tens of thousands of elements.
 */
export const survey = (near = scrollY) => {
    const next = [];
    const skip = SKIP();
    const far = host.reach * innerHeight;
    const close = (box) => (box.bottom > -far && box.top < innerHeight + far) || Math.abs(box.top + scrollY - near) < far;
    for (const el of document.querySelectorAll(host.surface)) {
        if (far) {
            const box = el.getBoundingClientRect();
            if (box.width < 46 || !box.height || !close(box)) {
                continue;
            }
        }
        const film = Boolean(host.film) && el.matches(host.film); // Nothing inside a film, but the top of its box, wherever the frame is drawn.
        if ((film ? el.parentElement : el).closest(skip)) {
            continue;
        }
        const style = getComputedStyle(el);
        const picture = host.pictures && !film && el.offsetWidth >= 120 && el.offsetHeight >= 70 && el.matches(host.breaks);
        if ((style.display === 'inline' && !picture) || style.display === 'contents' || style.visibility === 'hidden') {
            continue;
        }
        const border = film || picture || (parseFloat(style.borderTopWidth) >= 1 && style.borderTopStyle !== 'none' && !/, 0\)$|transparent/.test(style.borderTopColor));
        // A box with a solid background counts too: every button, and a card that is not as wide as the page.
        const painted = !/, 0\)$|transparent/.test(style.backgroundColor) || style.backgroundImage.includes('gradient');
        const filled = !film && !border && painted && (el.matches('a, button, [role=button], input[type=submit], summary')
            || (el.offsetWidth < document.documentElement.clientWidth * 0.9 && el.offsetHeight < 640 && el.offsetHeight > 24));
        // Headings only in capitals: on big mixed letters it stands in the air above the small ones.
        // A heading in mixed letters: it lands there when dropped, but never chooses one and gets off again soon.
        const heading = el.matches('h1, h2, h3, h4') && style.textTransform !== 'uppercase';
        const text = !border && !filled && el.matches(TEXTS) && [...el.childNodes].some((node) => node.nodeType === 3 && node.data.trim().length > 2);
        if (border || filled || text) {
            next.push({ el, text, heading: text && heading, radius: film ? 12 : border || filled ? Math.min(24, parseFloat(style.borderTopLeftRadius) || 0) : 0, clip: clipOf(el) });
        }
    }
    found = next;
};

/** The upper edge of the letters in the first line, not of the line's box. */
const firstLine = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 4 && rect.height > 6);
    if (!rects.length) {
        return null;
    }
    const top = Math.min(...rects.map((rect) => rect.top));
    const line = rects.filter((rect) => rect.top < top + rect.height * 0.5);
    const tallest = line.reduce((a, b) => (b.height > a.height ? b : a));
    const ink = inkTop(el, tallest);
    return { left: Math.min(...line.map((r) => r.left)), right: Math.max(...line.map((r) => r.right)), top: Number.isFinite(ink) ? ink : tallest.top + tallest.height * 0.2 };
};

const measure = (item) => {
    const { el, text, heading, radius, clip } = item;
    if (!el.isConnected || el.closest('[data-monster-broken]') || (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))) {
        return null;
    }
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) {
        return null;
    }
    const line = text ? firstLine(el) : { left: box.left + radius, right: box.right - radius, top: box.top };
    if (!line) {
        return null;
    }
    let { left, right } = line;
    if (clip) {
        const frame = clip.getBoundingClientRect();
        if (line.top < frame.top - 1 || line.top > frame.bottom) {
            return null;
        }
        left = Math.max(left, frame.left);
        right = Math.min(right, frame.right);
    }
    left = Math.max(left, MARGIN);
    right = Math.min(right, document.documentElement.clientWidth - MARGIN);
    return right - left < 46 ? null : { el, text, heading, left: left + scrollX, right: right + scrollX, y: line.top + scrollY, tall: box.height };
};

/** Every edge between two heights of the page; headings only when it falls (`landing`), never as a place to go to. */
export const ledges = (from, to, landing = false) => {
    const list = [];
    for (const item of found) {
        if (item.heading && !landing) {
            continue;
        }
        const top = item.el.getBoundingClientRect().top + scrollY;
        if (top > from - 40 && top < to + 10) {
            const ledge = measure(item);
            if (ledge && ledge.y >= from && ledge.y <= to) {
                list.push(ledge);
            }
        }
    }
    return list;
};

/** Where the edge it stands on is now: the page may have moved it, or taken it away. */
export const again = (ledge) => {
    const item = ledge && found.find((one) => one.el === ledge.el);
    return item ? measure(item) : null;
};

/** The page's lower end. The monster's own layer must not count, or it would push the page longer. */
export const floor = () => host.bottom() + scrollY - 6;
