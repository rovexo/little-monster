// Now and then a film or picture gives way under the monster: it shakes, drops out of the page and leaves
// a hole with cracks, where the page's own source shows in a crashed code editor and a spark flies now and then. On its page again it is patched up, with tape
// and nails at its edges.
import { host } from './host';


const between = (low, high) => low + Math.random() * (high - low);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const width = () => document.documentElement.clientWidth;
const inView = (at) => at > scrollY + 60 && at < scrollY + innerHeight - 10;

/** What can give way: the box of a film, or a picture. */
export const breaks = (el) => Boolean(el?.matches(host.breaks));

/** Its number on the page, to find it again after a reload. */
export const numberOf = (el) => [...document.querySelectorAll(host.breaks)].indexOf(el);

/** It trembles for a moment. */
export const shake = (el) => el.animate([{ transform: 'none' }, { transform: 'translate(-2px, 1px) rotate(-0.35deg)' }, { transform: 'translate(2px, -1px) rotate(0.35deg)' }],
    { duration: 90, iterations: 12, direction: 'alternate' });

/** The hole: a jagged shape in the middle, about half of what broke away. Around it the page's own background shows. */
const ragged = (w, h) => {
    const points = [];
    const count = Math.round(between(20, 28));
    for (let n = 0; n < count; n += 1) {
        const turn = ((n + between(-0.3, 0.3)) / count) * Math.PI * 2;
        const reach = n % 2 ? between(0.62, 0.8) : between(0.85, 1.05); // In and out: shards.
        points.push([w / 2 + Math.cos(turn) * w * 0.4 * reach, h / 2 + Math.sin(turn) * h * 0.4 * reach]);
    }
    return points;
};

/** One crack: a wandering line that narrows as it goes, now and then it forks. */
const crack = (x, y, turn, width, long, depth, out) => {
    let left = long;
    while (left > 0 && width > 0.25) {
        const step = between(5, 13);
        turn += between(-0.45, 0.45);
        const nx = x + Math.cos(turn) * step;
        const ny = y + Math.sin(turn) * step;
        out.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke-width="${width.toFixed(2)}"/>`);
        if (depth < 2 && Math.random() < 0.16) {
            crack(nx, ny, turn + (Math.random() < 0.5 ? -1 : 1) * between(0.45, 0.9), width * 0.6, left * between(0.35, 0.6), depth + 1, out);
        }
        x = nx;
        y = ny;
        width *= 0.9;
        left -= step;
    }
};

/** Cracks running out of the hole into the page: from its corners, outwards, as far as the force went. */
const cracks = (shape, w, h, pad) => {
    const out = [];
    shape.forEach(([x, y], n) => {
        if (n % 2 || Math.random() < 0.25) {
            return; // From the points of the shards only.
        }
        const turn = Math.atan2(y - h / 2, x - w / 2);
        crack(x + pad, y + pad, turn, between(1.4, 2.2), between(30, Math.min(150, Math.max(w, h) * 0.45)), 0, out);
    });
    for (let n = 0; n < 4; n += 1) { // Hairlines in the frame that stayed.
        const [x, y] = shape[Math.floor(Math.random() * shape.length)];
        crack(x + pad, y + pad, Math.atan2(y - h / 2, x - w / 2) + between(-1.2, 1.2), 0.8, between(15, 40), 1, out);
    }
    const rim = shape.map(([x, y], n) => `${n ? 'L' : 'M'}${(x + pad).toFixed(1)} ${(y + pad).toFixed(1)}`).join('') + 'Z';
    return `<path class="monster-rim" d="${rim}"/>${out.join('')}`;
};

const spark = (hole) => {
    const box = hole.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) {
        return;
    }
    const at = Math.random() < 0.5 ? { x: between(0, box.width), y: Math.random() < 0.5 ? 0 : box.height } : { x: Math.random() < 0.5 ? 0 : box.width, y: between(0, box.height) };
    for (let n = 0; n < 6; n += 1) {
        const bit = document.createElement('i');
        bit.className = 'monster-spark';
        bit.style.left = `${at.x}px`;
        bit.style.top = `${at.y}px`;
        hole.append(bit);
        const dx = between(-34, 34);
        const dy = between(-30, 26);
        bit.animate([{ transform: 'translate(0, 0) scale(1)', opacity: 1 }, { transform: `translate(${dx}px, ${dy + 30}px) scale(0.3)`, opacity: 0 }],
            { duration: between(380, 700), easing: 'cubic-bezier(.2,.7,.5,1)' }).onfinish = () => bit.remove();
    }
};

/** Its markup in short: long values cut, text trimmed, one tag or text per line, indented. */
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
const tidy = (html) => html.replace(/="([^"]{44})[^"]{4,}"/g, '="$1…"').replace(/\s+/g, ' ');
const lines = (html, depth = 0) => {
    const out = [];
    for (const bit of tidy(html).match(/<[^>]+>|[^<]+/g) ?? []) {
        if (bit.startsWith('</')) {
            depth = Math.max(0, depth - 1);
            out.push({ depth, text: bit });
        } else if (bit.startsWith('<')) {
            out.push({ depth, text: bit });
            const name = bit.slice(1).split(/[\s/>]/)[0];
            if (!bit.startsWith('<!') && !bit.endsWith('/>') && !VOID.test(name)) {
                depth += 1;
            }
        } else if (bit.trim()) {
            const text = bit.trim();
            out.push({ depth, text: text.length > 70 ? `${text.slice(0, 68)}…` : text });
        }
    }
    return out;
};

/** The source around what broke: enough of the page around it to fill the hole, the panel's own opening tag marked as the error. */
const listing = (el) => {
    let host = el.parentElement;
    for (let up = 0; host?.parentElement && up < 6 && lines(host.outerHTML).length < 60; up += 1) {
        host = host.parentElement;
    }
    if (!host) {
        return { rows: lines(el.outerHTML), error: 0 };
    }
    const route = []; // From the host down to the panel, by child numbers.
    for (let at = el; at !== host; at = at.parentElement) {
        route.unshift([...at.parentElement.children].indexOf(at));
    }
    const twin = host.cloneNode(true);
    const spot = route.reduce((at, n) => at?.children[n], twin);
    spot?.replaceWith(document.createComment('monster'));
    const [before, after = ''] = twin.outerHTML.split('<!--monster-->');
    const head = lines(before).slice(-18);
    const last = head[head.length - 1];
    const depth = last ? last.depth + (last.text.startsWith('<') && !last.text.startsWith('</') ? 1 : 0) : 0;
    const own = lines(el.outerHTML, depth).slice(0, 24);
    const tail = lines(after, depth).slice(0, 30);
    const diag = { depth, text: "Uncaught TypeError: Cannot read properties of undefined (reading 'panel')", diag: true };
    return { rows: [...head, own[0], diag, ...own.slice(1), ...tail], error: head.length };
};

/** Colours of a dark code editor. */
const INK = { bg: '#0D1117', gutter: '#3B4250', tag: '#7EE787', attr: '#79C0FF', value: '#A5D6FF', mark: '#8B949E', text: '#C9D1D9', red: '#F85149' };
const ROT = '▓▒░█�#';
const LINE = 16;

/** One line of markup in colour, from x. */
const paint = (g, text, x, y) => {
    const put = (part, colour) => {
        g.fillStyle = colour;
        g.fillText(part, x, y);
        x += g.measureText(part).width;
    };
    if (!text.startsWith('<')) {
        put(text, INK.text);
        return;
    }
    const tag = text.match(/^(<\/?!?)([\w-]*)(.*?)(\/?>)?$/) ?? [];
    put(tag[1] ?? '<', INK.mark);
    put(tag[2] ?? '', INK.tag);
    for (const bit of (tag[3] ?? '').match(/\s+|[^\s=]+="[^"]*"|[^\s=]+=?[^\s]*/g) ?? []) {
        const pair = bit.match(/^([^\s=]+)=("[^"]*")$/);
        if (pair) {
            put(pair[1], INK.attr);
            put('=', INK.mark);
            put(pair[2], INK.value);
        } else {
            put(bit, /^\s/.test(bit) ? INK.mark : INK.attr);
        }
    }
    put(tag[4] ?? '', INK.mark);
};

/**
 * Behind the panel: the page's own source, in a code editor that has crashed. Its markup with the panel's opening tag as the
 * error line, and the faults of a broken screen: slices that tear sideways with a colour fringe, signs that rot one by one, a
 * flicker, a jump of a few lines, scan lines and a blinking caret. Drawn only while the hole is in the window.
 */
const source = (canvas, el) => {
    const g = canvas.getContext('2d');
    const scale = Math.min(2, devicePixelRatio || 1);
    const base = document.createElement('canvas');
    const b = base.getContext('2d');
    const { rows, error } = listing(el);
    const first = 120 + Math.floor(Math.random() * 300); // A line number of a long file.
    let shift = 0; // Lines scrolled by a jump.
    let tear = 0; // Frames left of a tear.
    let frame = 0;
    const render = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        base.width = canvas.width;
        base.height = canvas.height;
        b.setTransform(scale, 0, 0, scale, 0, 0);
        b.fillStyle = INK.bg;
        b.fillRect(0, 0, w, h);
        b.font = `12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        b.textBaseline = 'middle';
        const left = w * 0.13; // Inside the jagged opening.
        const top = h / 2 - (error + shift) * LINE; // The error line in the middle of the hole.
        const from = Math.max(0, Math.floor(-top / LINE) - 1);
        for (let n = from; n < rows.length && top + n * LINE < h + LINE; n += 1) {
            const y = top + n * LINE + LINE / 2;
            if (n === error) {
                b.fillStyle = 'rgba(248, 81, 73, 0.18)';
                b.fillRect(0, y - LINE / 2, w, LINE);
            }
            if (rows[n].diag) { // The console's answer, under the line that failed.
                b.fillStyle = 'rgba(248, 81, 73, 0.1)';
                b.fillRect(0, y - LINE / 2, w, LINE);
                b.fillStyle = INK.red;
                b.fillText(`✖ ${rows[n].text}`, left + 40 + rows[n].depth * 14, y);
                continue;
            }
            const number = n > error ? n - 1 : n;
            b.fillStyle = n === error ? INK.red : INK.gutter;
            b.fillText(n === error ? ' ✖' : String(first + number).padStart(4), left, y);
            const x = left + 40 + rows[n].depth * 14;
            paint(b, rows[n].text, x, y);
            if (n === error) { // The wavy line under it.
                b.strokeStyle = INK.red;
                b.lineWidth = 1;
                b.beginPath();
                const end = Math.min(w - 8, x + b.measureText(rows[n].text).width);
                for (let at = x; at < end; at += 3) {
                    b.lineTo(at, y + 7 + (((at - x) / 3) % 2 ? -1.2 : 1.2));
                }
                b.stroke();
            }
        }
        b.fillStyle = 'rgba(0, 0, 0, 0.18)'; // Scan lines.
        for (let y = 0; y < h; y += 3) {
            b.fillRect(0, y, w, 1);
        }
    };
    const fit = () => {
        canvas.width = Math.round(canvas.clientWidth * scale);
        canvas.height = Math.round(canvas.clientHeight * scale);
        g.setTransform(1, 0, 0, 1, 0, 0);
        render();
    };
    fit();
    return {
        fit,
        draw() {
            frame += 1;
            const W = canvas.width;
            const H = canvas.height;
            if (Math.random() < 0.08) { // A sign rots.
                const row = rows[clamp(error + shift + Math.round(between(-7, 7)), 0, rows.length - 1)];
                const at = Math.floor(Math.random() * row.text.length);
                if (!row.diag && row.text[at] !== ' ') {
                    row.text = row.text.slice(0, at) + ROT[Math.floor(Math.random() * ROT.length)] + row.text.slice(at + 1);
                    render();
                }
            }
            if (Math.random() < 0.012) { // The view jumps by some lines and back.
                shift = shift ? 0 : Math.round(between(-3, 3));
                render();
            }
            g.drawImage(base, 0, 0);
            if (!tear && Math.random() < 0.06) {
                tear = Math.round(between(2, 6));
            }
            if (tear) { // Slices torn sideways, with a red and a cyan fringe.
                tear -= 1;
                for (let n = Math.round(between(1, 3)); n > 0; n -= 1) {
                    const y = Math.floor(Math.random() * (H - 2));
                    const tall = Math.min(H - y, between(4, 26) * scale);
                    const dx = between(-22, 22) * scale;
                    g.drawImage(base, 0, y, W, tall, dx, y, W, tall);
                    g.fillStyle = 'rgba(255, 59, 107, 0.35)';
                    g.fillRect(dx > 0 ? 0 : W + dx, y, Math.abs(dx), tall);
                    g.fillStyle = 'rgba(56, 225, 255, 0.5)';
                    g.fillRect(0, y, W, scale);
                }
            }
            if (Math.random() < 0.03) { // A flicker.
                g.fillStyle = `rgba(0, 0, 0, ${between(0.25, 0.6).toFixed(2)})`;
                g.fillRect(0, 0, W, H);
            }
            if (frame % 14 < 7) { // The caret after the error line.
                const line = rows[error];
                g.save();
                g.setTransform(scale, 0, 0, scale, 0, 0);
                b.font = `12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
                const x = canvas.clientWidth * 0.13 + 40 + line.depth * 14 + b.measureText(line.text).width + 2;
                g.fillStyle = INK.text;
                g.fillRect(Math.min(x, canvas.clientWidth - 10), canvas.clientHeight / 2 - shift * LINE + LINE / 2 - 6, 7, 13);
                g.restore();
            }
        },
    };
};

/** Off it goes, down and out of sight, and the hole stays. */
/** A copy of a panel to fall: its look, and a still of each film at the frame it showed. */
const copy = (el, box) => {
    const piece = el.matches('video') ? document.createElement('div') : el.cloneNode(true);
    const films = el.matches('video') ? [el] : [...el.querySelectorAll('video')];
    const copies = el.matches('video') ? [null] : [...piece.querySelectorAll('video')];
    films.forEach((film, n) => {
        const at = film.getBoundingClientRect();
        let still;
        if (film.readyState >= 2) { // The frame it shows.
            still = document.createElement('canvas');
            still.width = Math.max(1, Math.round(at.width));
            still.height = Math.max(1, Math.round(at.height));
            try {
                still.getContext('2d').drawImage(film, 0, 0, still.width, still.height);
            } catch (e) { /* Not drawable: the background shows. */ }
        } else { // Not loaded yet: its poster.
            still = document.createElement('img');
            still.src = film.poster || film.dataset.poster || '';
            still.alt = '';
            still.style.objectFit = 'cover';
        }
        Object.assign(still.style, { display: 'block', width: `${at.width}px`, height: `${at.height}px` });
        if (copies[n]) {
            copies[n].replaceWith(still);
        } else {
            piece.append(still);
        }
    });
    piece.querySelectorAll('[id]').forEach((one) => one.removeAttribute('id'));
    piece.removeAttribute('id');
    piece.setAttribute('aria-hidden', 'true');
    delete piece.dataset.monsterBroken;
    const look = getComputedStyle(el);
    piece.classList.add('monster-piece');
    Object.assign(piece.style, {
        position: 'absolute', left: `${box.left + scrollX}px`, top: `${box.top + scrollY}px`, width: `${box.width}px`, height: `${box.height}px`,
        margin: '0', boxSizing: 'border-box', borderRadius: look.borderRadius, boxShadow: look.boxShadow, background: look.background,
        overflow: 'hidden', visibility: 'visible', transformOrigin: '50% 30%',
    });
    return piece;
};

export const crumble = (el, layer, mended = null) => {
    const box = el.getBoundingClientRect();
    el.dataset.monsterBroken = '';
    (el.matches('video') ? [el] : [...el.querySelectorAll('video')]).forEach((one) => one.pause());
    const hole = document.createElement('div');
    hole.className = 'monster-hole';
    hole.dataset.monsterHole = '';
    const pad = 160;
    const shape = ragged(box.width, box.height);
    hole.innerHTML = `<canvas></canvas><svg class="monster-cracks" width="${box.width + pad * 2}" height="${box.height + pad * 2}" style="left:-${pad}px;top:-${pad}px">${cracks(shape, box.width, box.height, pad)}</svg>`;
    const place = (rect) => {
        Object.assign(hole.style, { left: `${rect.left + scrollX}px`, top: `${rect.top + scrollY}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    };
    place(box);
    const canvas = hole.firstElementChild;
    canvas.style.clipPath = `polygon(${shape.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
    layer.append(hole);
    const rain = source(canvas, el);
    hole.animate([{ opacity: 0, transform: 'scale(0.97)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });

    // What falls is a copy above the hole, in the monster's layer; the panel itself keeps its place, hidden (the page does not jump).
    const piece = copy(el, box);
    layer.append(piece);
    el.style.visibility = 'hidden';
    const drop = piece.animate([
        { transform: 'none', opacity: 1 },
        { transform: `translateY(${Math.round(innerHeight * 0.35)}px) rotate(${between(-9, 9).toFixed(1)}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translateY(${Math.round(innerHeight + box.height)}px) rotate(${between(-22, 22).toFixed(1)}deg)`, opacity: 0 },
    ], { duration: 1500, easing: 'cubic-bezier(.5,0,.9,.55)', fill: 'forwards' });
    let fallen = false;
    drop.onfinish = () => {
        piece.remove();
        fallen = true;
    };

    if (host.mend) { // Put right again while the visitor is still here.
        setTimeout(() => {
            el.style.visibility = '';
            delete el.dataset.monsterBroken;
            hole.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' }).onfinish = () => hole.remove();
            if (hole.isConnected) {
                mended?.();
            }
        }, host.mend);
    }
    let next = performance.now() + between(900, 2200);
    let size = '';
    const run = setInterval(() => {
        if (!hole.isConnected) {
            clearInterval(run);
            return;
        }
        if (fallen) { // The page may move: a picture loads above, the window changes.
            const rect = el.getBoundingClientRect();
            const now = `${rect.width}x${rect.height}`;
            place(rect);
            if (now !== size) {
                if (size) {
                    rain.fit();
                }
                size = now;
            }
        }
        const box2 = hole.getBoundingClientRect();
        if (document.hidden || box2.bottom < 0 || box2.top > innerHeight) {
            return;
        }
        rain.draw();
        if (performance.now() > next) {
            next = performance.now() + between(1500, 4200);
            spark(hole);
        }
    }, 70);
};

/** A random number that is the same on every page: the patches of a panel look alike each time it is seen. */
const seeded = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

/**
 * Mended panels keep their patches for the rest of the visit: strips of duct tape across where it cracked, and nails at the corners.
 * Drawn in the monster's layer; the panel itself is not touched. `list`: [{ path, n, seed }].
 */
export const patches = (layer, list) => {
    for (const fix of list.filter((one) => one.path === location.pathname)) {
        const el = document.querySelectorAll(host.breaks)[fix.n];
        if (!el) {
            continue;
        }
        const rnd = seeded(fix.seed || 1);
        const mark = document.createElement('div');
        mark.className = 'monster-patch';
        mark.dataset.monsterPatch = '';
        let inner = '';
        const corners = [[0, 0, 45], [100, 0, -45], [0, 100, -45], [100, 100, 45]].filter(() => rnd() < 0.7);
        for (const [cx, cy, turn] of corners) { // Tape over a corner,
            inner += `<i class="monster-tape" style="left:${cx}%;top:${cy}%;width:${(46 + rnd() * 18).toFixed(0)}px;--turn:${(turn + (rnd() - 0.5) * 14).toFixed(0)}deg"></i>`;
        }
        const edges = 1 + Math.floor(rnd() * 2);
        for (let n = 0; n < edges; n += 1) { // across an edge,
            const side = Math.floor(rnd() * 4);
            const along = (15 + rnd() * 70).toFixed(1);
            const [left, top, turn] = [[along, 0, 90], [along, 100, 90], [0, along, 0], [100, along, 0]][side];
            inner += `<i class="monster-tape" style="left:${left}%;top:${top}%;width:${(30 + rnd() * 14).toFixed(0)}px;--turn:${(turn + (rnd() - 0.5) * 20).toFixed(0)}deg"></i>`;
        }
        for (const [x, y] of [[1.5, 2], [98.5, 2], [1.5, 98], [98.5, 98], [50, 1.5], [50, 98.5]]) { // and nails along the rim.
            if (rnd() < 0.7) {
                inner += `<b class="monster-nail" style="left:${(x + (rnd() - 0.5) * (x === 50 ? 30 : 1)).toFixed(1)}%;top:${y}%;--turn:${Math.round(rnd() * 180)}deg"></b>`;
            }
        }
        mark.innerHTML = inner;
        layer.append(mark);
        const place = () => {
            if (!mark.isConnected) {
                clearInterval(run);
                return;
            }
            const box = el.getBoundingClientRect();
            Object.assign(mark.style, { left: `${box.left + scrollX}px`, top: `${box.top + scrollY}px`, width: `${box.width}px`, height: `${box.height}px` });
        };
        const run = setInterval(place, 300); // Pictures that arrive late move the panel.
        place();
    }
};
