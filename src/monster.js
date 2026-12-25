// The little monster. It walks along borders and texts of the public pages, hops from block to block, can be picked up
// and put down, and is gone for a while when it is thrown off the side: longer every time. It keeps its place on the page when the visitor scrolls.
import { host } from './host';
import { again, floor, ledges, survey } from './ground';
import drawing from './drawing';
import * as toy from './toy';
import * as rope from './rope';
import { fly as flyPast } from './plane';
import * as breakage from './break';
import * as swingSet from './swing';
import * as cookie from './cookie';
import * as content from './content';

const GRAVITY = 1900;
const THROW = 750; // Faster than this, sideways, it flies past every block.
const TOO_HIGH = 260; // Dropped from further up than this, it crashes and swears.
const MEMORY = host.memory; // Session storage: how often it was thrown out, when its plane comes (ms) and when it is back.

// Six ways of walking (a moonwalk goes backwards), with their speed, and what it does when it sits down for a while.
const GAITS = { stroll: 36, waddle: 24, skip: 50, tiptoe: 17, march: 44, moon: 28 };
const PASTIMES = ['game', 'read', 'nap'];
const GAMES = ['trampoline', 'treadmill', 'slip'];

// Dropped this often, it keeps away from the mouse. These are the moments in which it can run.
const WARY = 2;
const CALM = ['watch', 'teeter', 'walk', 'look', 'wave', 'dance', 'bow', 'sneeze', 'flex', 'scratch', 'dress', 'kiss', 'bored', 'game', 'read', 'yawn', 'drowsy', 'nap', 'wake', 'hands', 'sigh'];

let drops = 0; // How often this visitor has let it fall.
let waryUntil = 0; // Wary of the mouse until then (ms); after that it forgives, until it is dropped twice again.
let kissAt = 0; // No kiss before this time (ms), on whichever page.
let handsAt = 0; // Nor another walk on its hands.
let breakAt = 0; // Nor does a film give way under it before this time.
let repair = null; // { path, n }: what broke; it is patched up when the visitor is on its page again.
let patched = []; // What was mended in this visit: it keeps its patches.
let wear = null; // What it has on (a costume), across pages, and when it next changes.
let wearAt = 0;
let gestureAt = 0; // No new gesture before this (ms).
let gesture = null; // The last one, so that the next is another.
let area = null; // { y, since, stay }: where it has been about lately.
let roam = null; // { from, far }: off down (or up) the page, this far, before it settles again.
let roamedAt = 0;
let swing = null; // { x, y, on, t, amp, phase, end, snapped }: the swing it hangs from an edge.
let rescued = false; // Taken off a broken swing: set down gently, it is grateful.
let trick = null; // The blocks still to bounce on, the last with a flip.
let missed = false; // The trick went wrong: it falls past everything, out of the window.
let springy = null; // { start, depth }: the box under it gives a little after a landing.
let textUntil = 0; // On a text it does not stay long.
let leaving = null; // { el, until }: the heading it just jumped off, not to be landed on again at once.
// More natural: it starts and stops in a few steps, looks over an edge, blinks when it likes, looks at what moves,
// hangs from where it was grabbed, holds on when the page is scrolled fast, and now and then takes the mouse pointer.
let pace = 1; // Of its gait's speed, now: it gets going and slows down in a few steps, and its feet keep up.
let hurry = 1; // On a long firm edge it sometimes trots.
let rated = 1; // The speed its walking animations play at.
let teeterAt = 0; // Not before this time again: a look over the edge.
let blinkAt = 0;
let gaze = null; // { x, y, until }: what it looks at for a moment (page coordinates).
let gazeAt = 0;
let film = null; // A film that plays near it.
let scrolled = { at: 0, y: 0, v: 0 }; // How fast the page scrolls (px/s).
let slipAt = 0; // Its text selected: not again before this time.
let mouseAt = 0; // When the mouse last moved (ms).
let grip = null; // The visitor's pointer, taken: { fx, fy, start, ... }.
let pointerAt = 0; // Not before this time (ms).
let fake = null; // The pointer drawn in its hand meanwhile.
let swallow = 0; // A click at the pointer it holds frees the pointer and does nothing else, until then (ms).
let sneak = false; // Starts somewhere out of view, to be come across by chance (2 of 3 times).
let livelyAt = 0; // When it last did something to watch (ms): plain walking up and down never lasts long.
let swingAt = 0; // When it next feels like a go on its swing (ms).
let swingTry = 0; // While walking, it looks for room below once a second.
let debut = false; // Its big entrance in this visit is done: the cookie or the round button, soon after it is first seen.
let debutAt = 0; // When it goes for it (ms): set when the visitor first sees it.
let showoff = false; // On the round button for its entrance: the trampoline.

// Its costumes, and what it does now and then.
const COSTUMES = ['santa', 'shades', 'party', 'crown', 'bowtie', 'scarf'];
const GESTURES = { wave: 1700, dance: 3400, bow: 1900, sneeze: 2300, flex: 2400, scratch: 2600 };

const between = (low, high) => low + Math.random() * (high - low);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const width = () => document.documentElement.clientWidth;

const remember = (value) => {
    try {
        sessionStorage.setItem(MEMORY, JSON.stringify({ ...value, drops, waryUntil, kissAt, breakAt, repair, patched, wear, wearAt, debut }));
    } catch (e) { /* Private mode: it simply comes back on the next page. */ }
};
const memory = () => {
    try {
        return JSON.parse(sessionStorage.getItem(MEMORY) ?? '{}') ?? {};
    } catch (e) {
        return {};
    }
};

// On the round button it looks as it does elsewhere.
const LOOKS = { bounce: 'jump', press: 'land', tread: 'walk', tumble: 'fall' };

let layer;
let gone = false; // It has left for good.
let el;
let state = 'away';
let x = 0; // Its feet, in page coordinates.
let y = 0;
let vx = 0;
let vy = 0;
let face = 1;
let tilt = 0;
let ledge = null; // What it stands on.
let goal = null; // Where a jump ends.
let highest = 0; // Of the present fall.
let angry = false; // Just back: heads down the page.
let calmAt = 0; // When the sulk is over.
let until = 0; // When the present state ends (ms).
let then = null; // What comes after it.
let decide = 0;
let looked = 0;
let hand = null; // The pointer that holds it.
let last = 0;
let throws = 0; // How often this visitor has thrown it out.
let dropped = false; // It falls because the visitor let go of it.
let mouse = null; // Where the mouse is in the window. A finger is only there when it grabs.
let been = []; // The last edges it was on: it looks for new ones.
let course = 1; // Which way it wanders for a while: 1 down the page, -1 up.
let hops = 0; // Since its last break.
let sunk = 0; // Down behind the top edge of a picture: how far, in px.
let keyAt = 0;
let tricks = []; // Its last tricks with the page, newest first: none of them comes again soon.
let letterAt = 0; // The letter swing, its favourite, not before this time again.
let turns = 0; // How often it turned on this edge: on a narrow box it does not pace to and fro for long.
let fiddleAt = 0; // Not before this time again: a trick with the page every 6 to 12 seconds at most.
/** What it does with the page itself (content.js); also the browser tests' wishes of that name. */
const FIDDLES = ['shove', 'flipper', 'chain', 'hide', 'drum', 'letter', 'lights'];
let climb = null; // { to, hand, part }
let playful = 0; // When it next feels like playing with the round button (ms).
let wish = null; // For the browser tests: which game, at once (session storage, `play`).
let pastime = null; // The last one, so that the next is another.
let game = null; // { name, side, height, speed, left, pace, end }

/** A wish of the browser tests is used up only by what it asked for. */
const own = (names) => {
    if (names.includes(wish)) {
        wish = null;
    }
};

const set = (next, ms = 0, after = null) => {
    if (game && !(next in LOOKS)) { // Leaves the button, for whatever reason.
        toy.rest(game.name === 'treadmill' ? face * game.pace : vx, toy.place()?.r); // The mark spins out with its speed.
        game = null;
        delete el.dataset.on;
        playful = performance.now() + between(35000, 80000);
    }
    if (climb && !['throw', 'cast', 'climb'].includes(next)) {
        climb = null;
        rope.away();
    }
    if (!['walk', 'look', 'crouch', 'jump', 'land'].includes(next)) {
        livelyAt = performance.now();
    }
    rate(1);
    state = next;
    el.dataset.state = LOOKS[next] ?? next;
    until = ms ? performance.now() + ms : 0;
    then = after;
};

/** The speed its own animations play at: the feet keep up with the ground, the legs kick harder when pulled faster. */
const rate = (to) => {
    if (to === rated || (Math.abs(to - rated) < 0.03 && to !== 1)) {
        return;
    }
    rated = to;
    for (const one of el.getAnimations({ subtree: true })) {
        one.playbackRate = to;
    }
};

const paint = () => {
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    el.style.setProperty('--face', face);
};

const other = (list, not) => {
    const rest = list.filter((one) => one !== not);
    return rest[Math.floor(Math.random() * rest.length)];
};

/** Sits down on its edge, legs dangling: plays with a gadget, reads or has a nap. */
const chill = () => {
    pastime = PASTIMES.includes(wish) ? wish : other(PASTIMES, pastime);
    own(PASTIMES);
    const up = () => set('look', 1600, walk);
    if (pastime === 'nap') { // Nobody falls asleep at once: a yawn, heavy eyes, a nod or two. And a good stretch afterwards.
        set('yawn', 2000, () => set('drowsy', 4600, () => set('nap', between(9000, 17000), () => set('wake', 2000, up))));
    } else {
        const thing = pastime; // Bored, it reaches behind its back for the thing, and puts it away there when it has had enough.
        set('bored', 3000, () => set(`fetch-${thing}`, 1300, () => set(thing, between(9000, 17000), () => set(`stow-${thing}`, 900, up))));
    }
};

/** Upside down for a while: it walks on its hands. */
const handstand = () => {
    own(['hands']);
    handsAt = Date.now() + between(60000, 120000);
    set('flip', 620, () => set('hands', between(6000, 10000), () => set('unflip', 520, walk)));
};

/** Big eyes for the visitor, and a kiss from its hand. */
const kiss = () => {
    own(['kiss']);
    kissAt = Date.now() + between(180000, 360000); // One every few minutes is plenty.
    remember({ throws });
    set('kiss', 3600, walk);
};

const walk = () => {
    if (cookie.held() && el.dataset.carry === 'cookie' && ledge?.el) {
        el.dataset.carry = 'eating';
        return feast();
    }
    tilt = 0;
    if (PASTIMES.includes(wish)) {
        return chill();
    }
    if (wish === 'kiss') {
        return kiss();
    }
    if (wish === 'hands') {
        return handstand();
    }
    if (wish in GESTURES || wish === 'dress' || COSTUMES.includes(wish)) {
        return gest();
    }
    if (FIDDLES.includes(wish) && fiddle(wish)) {
        return undefined;
    }
    if (((wish === 'bounce' || wish === 'fail') && bounce()) || ((wish === 'swing' || wish === 'rip') && swingFrom()) || (wish === 'cookie' && snack())) {
        return undefined; // A wish of the browser tests: at the first chance.
    }
    let gait = other(Object.keys(GAITS), el.dataset.gait);
    if (gait === 'moon' && Math.random() < 0.75) { // The moonwalk holds a hand out: now and then only.
        gait = other(Object.keys(GAITS).filter((one) => one !== 'moon'), el.dataset.gait);
    }
    el.dataset.gait = angry ? 'stroll' : roam ? 'march' : gait;
    if (angry && !el.dataset.mood) {
        el.dataset.mood = 'cross';
    }
    decide = performance.now() + (angry ? between(1700, 3400) : between(1600, 4000));
    el.style.setProperty('--cycle', `${(20 / (angry ? 66 : GAITS[el.dataset.gait])).toFixed(2)}s`); // Two steps of 10 px each: the feet do not slide.
    const going = state === 'walk';
    set('walk');
    if (!going) {
        pace = 0.12; // From standing: a few steps to get going.
    }
    hurry = !angry && !roam && ledge?.el && !ledge.text && ledge.right - ledge.left > 640 && Math.random() < 0.35 ? 1.3 : 1;
};

const inView = (at) => at > scrollY + 60 && at < scrollY + innerHeight - 10;

/** Another edge within reach. Angry, it goes down only, and rather far. */
const nextLedge = (fleeing = false) => {
    const options = [];
    const up = roam && course < 0;
    const due = swingDue() && !fleeing;
    const below = due ? ledges(y - 150, y + 460 + swingSet.LENGTH + 40) : null; // Looked up once for every edge it weighs.
    for (const to of ledges(y - (angry ? 0 : up ? 460 : 150), y + (angry ? 360 : up ? 150 : 460))) {
        if (to.el === ledge?.el) {
            continue;
        }
        const spot = clamp(x + face * between(10, 220), to.left + 14, to.right - 14);
        const dx = Math.abs(spot - x);
        if (fleeing && (spot - x) * face < -10) {
            continue;
        }
        const dy = to.y - y;
        if (dx > (angry ? 260 : 320) || dy > 380 || (Math.abs(dy) < 14 && dx < 40)) {
            continue;
        }
        if (roam) {
            if (dy * course > 20) {
                options.push({ ...to, spot, weight: dy * course + (been.includes(to.el) ? 0 : 80) });
            }
        } else if (angry) {
            if (dy > 20) {
                options.push({ ...to, spot, weight: dy + 60 });
            }
        } else {
            let weight = 1 + dx / 200 + Math.abs(dy) / 200; // Rather far than near,
            weight *= been.includes(to.el) ? 0.06 : 1; // rather new than known, a box rather than a text,
            weight *= to.text ? 0.3 : 1;
            weight *= wish === 'break' && breakage.breaks(to.el) ? 40 : 1;
            weight *= performance.now() > fiddleAt && !wish && (to.el?.matches?.(`a, button, [role=button], summary, ${host.breaks}`) || to.el?.closest?.(`${host.main} ul, ${host.main} ol, ${host.main} table`)) ? 4 : 1; // Where a trick fits.
            weight *= dy * course > 0 ? 2.2 : 1; // on its way, and not too long where nobody sees it.
            weight *= due && swingSpot(to, spot, below) !== undefined ? 8 : 1; // Room below for its swing, while one is due.
            if (!inView(to.y) && Date.now() - roamedAt > 90000) { // Not just after a wander: then it stays where it went.
                const back = Math.sign(scrollY + innerHeight / 2 - y);
                weight *= inView(y) ? 0.12 : dy * back > 0 ? 6 : 0.1;
            }
            options.push({ ...to, spot, weight });
        }
    }
    let pick = Math.random() * options.reduce((sum, one) => sum + one.weight, 0);
    return options.find((one) => (pick -= one.weight) <= 0) ?? null;
};

const leap = (to) => {
    const far = Math.abs(to.spot - x);
    let rise = Math.max(to.flip ? 95 : 26, y - to.y + (to.flip ? 95 : 30), far * 0.24);
    let time = 0;
    for (let n = 0; n < 12; n += 1) { // Not faster sideways than a monster can jump: a higher arc for a long way.
        vy = -Math.sqrt(2 * GRAVITY * rise);
        time = (-vy + Math.sqrt(Math.max(0, vy * vy + 2 * GRAVITY * (to.y - y)))) / GRAVITY;
        if (far / time <= 480) {
            break;
        }
        rise *= 1.25;
    }
    to.start = performance.now();
    to.time = time;
    vx = (to.spot - x) / time;
    face = vx < -8 ? -1 : vx > 8 ? 1 : face;
    goal = to;
    ledge = null;
    set(to.flip ? 'flip-air' : 'jump');
};

const hop = (fleeing = false) => {
    const to = nextLedge(fleeing);
    if (!to) {
        return false;
    }
    face = to.spot < x - 8 ? -1 : to.spot > x + 8 ? 1 : face;
    hops += 1;
    if (hops % 6 === 0) {
        course = Math.random() < 0.6 ? -course : course;
    }
    set('crouch', fleeing ? 70 : 240, () => leap(to));
    return true;
};

const fall = () => {
    ledge = null;
    goal = null;
    highest = y;
    set('fall');
};

/** Down in a cloud of dust, over it goes, up again, a few choice words, a sulky stretch, and then it is off down the page. */
const crash = () => {
    const sulk = () => set('stomp', 3400, () => {
        angry = true;
        calmAt = performance.now() + between(20000, 40000);
        walk();
    });
    const swear = () => {
        el.style.setProperty('--shift', `${(clamp(x, scrollX + 58, scrollX + width() - 58) - x).toFixed(0)}px`);
        set('curse', 2500, sulk);
    };
    set('crash', 260, () => set('down', 1300, swear));
};

/** Lands where its swing fits, while one is due: up it goes. */
const swingNow = () => {
    if (!swingDue() || !swingFrom()) {
        return false;
    }
    swingAt = performance.now() + between(45000, 90000);
    return true;
};

/** A line of text gives way under its feet like a rope (content.dent), and its feet go with it. */
const sink = (depth) => (content.dent(x, y, depth) ? { start: performance.now(), depth, text: true } : null);

const land = (on, hard) => {
    const deep = hard && on.y - highest > TOO_HIGH;
    ledge = on;
    turns = 0;
    been = [on.el, ...been.filter((one) => one !== on.el)].slice(0, 7);
    if (dropped && hard) {
        drops += 1;
        if (drops === WARY) {
            waryUntil = Date.now() + between(50000, 70000);
        }
        remember({ throws });
    }
    dropped = false;
    goal = null;
    el.style.setProperty('--impact', (hard ? clamp((on.y - highest) / TOO_HIGH, 0.3, 1) : 0.7).toFixed(2)); // A short drop, a small squash.
    y = on.y;
    vx = vy = tilt = 0;
    textUntil = on.heading ? performance.now() + between(1200, 2200) : on.text ? performance.now() + between(2500, 5000) : Infinity; // A heading: off again soon.
    springy = on.el && !on.text ? swingSet.give(on.el, on.tall, hard ? 1.4 : 1) : on.text ? sink(hard ? 7 : 5) : null;
    if (trick && !hard) {
        return bounced(on);
    }
    trick = null;
    if (rescued) {
        rescued = false;
        if (!deep) { // Set down gently: a sigh of relief, and thanks.
            return set('relief', 1600, () => set('thanks', 2200, walk));
        }
    }
    if (deep) {
        return crash();
    }
    const settle = springy?.text ? content.TEXT_GIVE * 1000 + 120 : 430; // On a line of text: until the line is still again.
    set('land', settle, () => (hard ? set('brush', 1900, walk) : entrance() || swingNow() || (!wish && Math.random() < 0.7 && fiddle()) || walk())); // Often it tries what it landed on.
};

/** Outside: it flies past once, and is back on foot at its time, also on another page. */
const stayOut = ({ plane, back, from }) => {
    if (plane) {
        setTimeout(() => {
            remember({ throws, back });
            flyPast(layer, from);
        }, Math.max(1200, plane - Date.now()));
    }
    setTimeout(() => {
        remember({ throws });
        angry = true;
        calmAt = performance.now() + between(20000, 40000);
        knock();
    }, Math.min(2 ** 31 - 1, Math.max(0, back - Date.now())));
};

/** Off the side of the window: gone for a minute or two, and twice as long every further time. */
const leave = () => {
    dropped = false;
    throws += 1;
    const out = { throws, from: x < scrollX + width() / 2 ? -1 : 1, plane: Date.now() + between(2500, 5000), back: Date.now() + between(60000, 120000) * 2 ** (throws - 1) };
    remember(out);
    set('away');
    el.hidden = true;
    stayOut(out);
};

const handAt = () => ({ x: x + face * 13, y: y - 44 });

/** With hook and rope up to an edge too high for a jump. */
const ropeUp = () => {
    // Only boxes, never a line of text: the hook needs a real edge to catch on.
    const high = ledges(Math.max(y - 560, scrollY + 80), y - 130)
        .filter((one) => !one.text && one.el && one.right - one.left > 60 && x > one.left - 30 && x < one.right + 30);
    const to = high[Math.floor(Math.random() * high.length)];
    if (!to) {
        return false;
    }
    own(['rope']);
    const inset = 16 + (to.radius ?? 0); // Clear of a rounded corner, where the edge curves away under the hook.
    const spot = clamp(x + face * 13, to.left + inset, to.right - inset);
    set('throw', 1000, () => {
        set('cast');
        climb = { to: { ...to, spot }, hand: handAt(), part: 0 };
    });
    return true;
};

const climbOn = (dt, now) => {
    const { to, hand } = climb;
    const there = again(to);
    if (!there || Math.abs(there.y - to.y) > 4) { // The page has moved the edge.
        return fall();
    }
    if (state === 'cast') {
        climb.part = Math.min(1, climb.part + dt * 2.2);
        rope.cast(layer, hand, { x: to.spot, y: to.y - 4 }, climb.part);
        if (climb.part === 1) {
            ledge = null;
            set('climb');
        }
        return;
    }
    y -= 95 * dt * (0.45 + Math.abs(Math.sin(now / 190))); // Hand over hand.
    const done = clamp((hand.y + 44 - y) / Math.max(1, hand.y + 44 - to.y), 0, 1);
    x += (hand.x + (to.spot - hand.x) * done - x) * Math.min(1, dt * 8);
    tilt = Math.sin(now / 300) * 3;
    if (y < to.y + 34) {
        leap(to);
    }
};

/** Over to the round button, when it is near enough. */
const play = (eager = false) => {
    const at = toy.place();
    if (!at || !inView(y)) {
        return false;
    }
    face = at.x < x ? -1 : 1; // Too far away for a jump: at least it goes that way.
    if (!eager && (Math.abs(at.x - x) > 900 || at.y < y - 260)) {
        return false;
    }
    set('crouch', 320, () => {
        const now = toy.place();
        if (now) {
            leap({ el: null, toy: true, spot: now.x, y: now.y });
        } else {
            walk();
        }
    });
    return true;
};

/** Feet on the button: a trampoline, or, while it is folded to its mark, as well a treadmill. */
const board = (at) => {
    const run = at.folded && wish !== 'trampoline' && !showoff && (wish ? true : Math.random() < 0.5);
    showoff = false;
    game = { name: run ? 'treadmill' : 'trampoline', side: 0, height: 0, speed: 0, left: Math.round(between(3, 6)), pace: 40, end: performance.now() + between(5000, 8500) };
    game.slips = run && (wish ? wish === 'slip' : Math.random() < 0.4);
    own(GAMES);
    el.dataset.on = game.name;
    el.dataset.gait = 'stroll';
    tilt = 0;
    toy.hit(run ? 160 : vy);
    if (run) {
        face = Math.random() < 0.75 ? 1 : -1; // To the right: if it slips, it goes down on the side where there is room.
    }
    set(run ? 'tread' : 'press');
};

/** Out of sight below the window; after a while it is back. */
const vanish = () => {
    set('away');
    el.hidden = true;
    setTimeout(knock, between(9000, 20000));
};

const playOn = (dt, now) => {
    if (state === 'tumble') {
        vy += GRAVITY * dt;
        x += vx * dt;
        y += vy * dt;
        tilt += vx * dt * 2.2;
        return y > scrollY + innerHeight + 70 ? vanish() : undefined;
    }
    const at = toy.place();
    if (!at || (game.name === 'treadmill' && !at.folded)) { // The visitor opens the chat, or the button unfolds.
        vx = 0;
        vy = -260;
        return fall();
    }
    if (state === 'press') {
        x = at.x + game.side;
        y = at.y + Math.max(0, toy.pressed());
        if (toy.rising()) {
            game.left -= 1;
            const to = game.left <= 0 && nextLedge();
            if (to) {
                return leap(to);
            }
            game.speed = Math.sqrt(2 * GRAVITY * between(60, 120));
            set('bounce');
        }
    } else if (state === 'bounce') {
        game.speed -= GRAVITY * dt;
        game.height += game.speed * dt;
        el.style.setProperty('--air', clamp(-game.speed / 600, -1, 1).toFixed(2));
        el.style.setProperty('--stretch', Math.min(0.13, Math.abs(game.speed) / 5000).toFixed(3));
        game.side += (Math.sin(now / 400) * 12 - game.side) * Math.min(1, dt * 3);
        x = at.x + game.side;
        y = at.y - game.height;
        if (game.height <= 0 && game.speed < 0) {
            toy.hit(-game.speed);
            game.height = 0;
            if (game.left < -3) { // No edge anywhere near: down it goes.
                return fall();
            }
            set('press');
        }
    } else { // The treadmill: faster and faster, with a breather now and then.
        const rest = (game.end - now) / 1000;
        const wanted = game.slips ? 380 : rest < 1.2 ? 45 : 170 + 130 * Math.sin(now / 900);
        game.pace += (wanted - game.pace) * Math.min(1, dt * 1.3);
        toy.turn(face * game.pace * dt, at.r);
        game.side = Math.sin(now / 260) * 3 - (game.slips ? face * clamp(4 - rest, 0, 4) * 3.5 : 0); // Loses ground before it slips.
        x = at.x + game.side;
        y = at.y + toy.pressed() + at.r - Math.sqrt(at.r * at.r - game.side * game.side);
        tilt = face * clamp(game.pace / 32, 0, 11);
        if (now - looked > 160) {
            looked = now;
            el.getAnimations({ subtree: true }).forEach((one) => /^m-(step|bob|swing)$/.test(one.animationName) && one.updatePlaybackRate(clamp(game.pace / 75, 0.6, 4)));
        }
        if (rest <= 0) {
            if (game.slips) {
                vx = -face * 190;
                vy = -330;
                toy.rest(face * game.pace, at.r);
                return set('tumble');
            }
            tilt = 0;
            const to = nextLedge();
            return to ? leap(to) : fall();
        }
    }
};

/** In view too long in one place: off it goes, a good way down the page (up from its end), so that nothing gets repetitive. */
const restless = () => {
    const now = Date.now();
    if (roam) {
        if ((y - roam.from) * course >= roam.far) {
            roam = null;
            roamedAt = now;
            area = null;
        }
        return !!roam;
    }
    if (!area || Math.abs(y - area.y) > innerHeight * 0.9) {
        area = { y, since: now, stay: between(30000, 60000) };
    }
    if (wish === 'roam' || (inView(y) && now - area.since > area.stay)) {
        own(['roam']);
        course = y + innerHeight * 1.3 < floor() - 60 ? 1 : -1;
        roam = { from: y, far: innerHeight * between(1.2, 2.2) };
        el.dataset.gait = 'march';
    }
    return !!roam;
};

/** Now and then a gesture: a wave, a little dance, a bow, a sneeze, its muscles, a scratch of the head. Or it changes its costume. */
const gest = () => {
    if (Date.now() > wearAt || wish === 'dress' || COSTUMES.includes(wish)) {
        return dress();
    }
    gesture = Object.keys(GESTURES).includes(wish) ? wish : other(Object.keys(GESTURES), gesture);
    own([...Object.keys(GESTURES), 'dress', ...COSTUMES]);
    gestureAt = performance.now() + between(15000, 35000);
    set(gesture, GESTURES[gesture], walk);
};

/** A puff of smoke, a spin, and it has something else on, or nothing. */
const dress = () => {
    const next = COSTUMES.includes(wish) ? wish : wear && Math.random() < 0.35 ? null : other(COSTUMES, wear);
    own(['dress', ...COSTUMES]);
    wearAt = Date.now() + between(120000, 300000);
    set('dress', 1100, () => set('look', 1300, walk));
    setTimeout(() => {
        wear = next;
        el.dataset.wear = wear ?? '';
        remember({ throws });
    }, 450);
};

/** Two or three blocks in a row: a bounce on each (they give a little), a flip off the last, a graceful landing and a wink. */
const bounce = (turned = false) => {
    const chain = [];
    let at = { x, y, el: ledge?.el };
    for (let n = 0; n < 3; n += 1) {
        const near = ledges(at.y - 220, at.y + 220)
            .filter((one) => one.el && one.el !== at.el && !chain.some((done) => done.el === one.el) && inView(one.y) && one.right - one.left > 40)
            .map((one) => ({ ...one, spot: clamp(at.x + face * between(110, 230), one.left + 14, one.right - 14) }))
            .filter((one) => (one.spot - at.x) * face > 50 && Math.abs(one.spot - at.x) < 320);
        const next = near[Math.floor(Math.random() * near.length)];
        if (!next) {
            break;
        }
        chain.push(next);
        at = { x: next.spot, y: next.y, el: next.el };
    }
    if (chain.length < 2) {
        if (turned) {
            face = -face;
            return false;
        }
        face = -face; // Nothing that way: perhaps the other.
        return bounce(true);
    }
    chain.fail = wish === 'fail';
    own(['bounce', 'fail']);
    trick = chain;
    set('crouch', 260, () => leap(trick.shift()));
    return true;
};

/** On it lands, and on to the next one, or the wink. */
const bounced = (on) => {
    springy = on.text ? sink(8) : swingSet.give(on.el, on.tall, 1.6);
    if (trick.length === 1 && (Math.random() < 0.25 || trick.fail)) { // Too much: off it goes, over the far edge and out of sight.
        own(['bounce', 'fail']);
        trick = null;
        missed = true;
        vx = face * between(240, 320);
        vy = -620;
        return fall();
    }
    if (trick.length) {
        const next = trick.shift();
        next.flip = !trick.length;
        set('boing', 150, () => leap(next));
        return;
    }
    trick = null;
    set('pose', 2000, walk);
};

/** Hangs a swing from its edge, where there is room below, and has a go on it. */
/**
 * A free spot along an edge for the swing, the nearest to `near`: nothing below for the length of the ropes (what is in its own box does
 * not count), and room in the window. `below`: the edges under it, if they were looked up already.
 */
const swingSpot = (on, near, below = null) => {
    if (!on?.el || on.text || on.y + swingSet.LENGTH + 70 > scrollY + innerHeight || !inView(on.y)) {
        return undefined;
    }
    const under = (below ?? ledges(on.y + 4, on.y + swingSet.LENGTH + 40))
        .filter((one) => one.y > on.y + 3 && one.y < on.y + swingSet.LENGTH + 40 && !on.el.contains(one.el));
    const spots = [];
    for (let at = on.left + 22; at <= on.right - 22; at += 30) {
        if (!under.some((one) => one.right > at - 60 && one.left < at + 60)) {
            spots.push(at);
        }
    }
    return spots.sort((a, b) => Math.abs(a - near) - Math.abs(b - near))[0];
};

/** Time for its swing (more often): it looks out for an edge with room below. */
const swingDue = () => !angry && !wish && !roam && !swing && performance.now() > swingAt && inView(y) && !navigator.webdriver; // Not in the browser tests.

const swingFrom = () => {
    if (!ledge?.el) { // A box still giving a little after the landing does not matter: the swing allows for it.
        return false;
    }
    const px = swingSpot(ledge, x);
    if (px === undefined) {
        return false;
    }
    const rip = Math.random() < 0.35 || wish === 'rip';
    own(['swing', 'rip']);
    swing = { x: px, y, on: ledge, t: 0, amp: 0, phase: 'go', end: 0, snapped: 0, rip, knots: 0, long: 0 };
    face = px < x ? -1 : 1;
    set('walk'); // Over to the spot first.
    return true;
};

const swingOn = (dt, now) => {
    const there = again(swing.on);
    if (!there || Math.abs(there.y - swing.y) > 12) { // The page moved the edge away (a box that gives a little does not count).
        swingSet.away(true);
        swing = null;
        return fall();
    }
    // Setting up: the coil of rope from behind its back, a knot at the left, a knot at the right, the seat let down hand over hand,
    // and down the rope it climbs onto the seat.
    if (swing.phase === 'go') {
        x += face * 40 * dt;
        if ((swing.x - x) * face <= 0) {
            x = swing.x;
            swing.phase = 'fetch';
            swing.end = now + 1300;
            face = 1;
            set('fetch-coil');
        }
    } else if (swing.phase === 'fetch' && now > swing.end) {
        swing.phase = 'tie';
        swing.end = now + 1300;
        x = swing.x - 18;
        set('tie');
    } else if (swing.phase === 'tie') {
        if (now > swing.end) {
            swing.knots += 1;
            swingSet.draw(layer, swing.x, swing.y, 0, 0, 0, swing.knots);
            if (swing.knots === 2) {
                swing.phase = 'lower';
                swing.end = now + 2000;
                face = -1;
                set('lower');
            } else {
                swing.phase = 'step';
                face = 1;
                set('walk');
            }
        }
    } else if (swing.phase === 'step') { // Over to the other side, for the second knot.
        x += 30 * dt;
        if (x >= swing.x + 18) {
            swing.phase = 'tie';
            swing.end = now + 1300;
            face = -1;
            set('tie');
        }
    } else if (swing.phase === 'lower') {
        x += (swing.x - x) * Math.min(1, dt * 4);
        swing.long = swingSet.LENGTH * clamp(1 - (swing.end - now) / 2000, 0, 1);
        swingSet.draw(layer, swing.x, swing.y, 0, 0, swing.long, 2);
        if (now > swing.end) {
            swing.phase = 'down';
            ledge = null;
            face = 1;
            set('climb');
        }
    } else if (swing.phase === 'down') {
        y += 60 * dt;
        if (y >= swing.y + swingSet.LENGTH + 6) {
            y = swing.y + swingSet.LENGTH + 6;
            swing.phase = 'swing';
            swing.end = now + between(8000, 12000);
            set('swing');
        }
    }
    if (['go', 'fetch', 'tie', 'step', 'lower', 'down'].includes(swing.phase)) {
        return;
    }
    if (swing.phase === 'swing' || swing.phase === 'calm') {
        swing.t += dt;
        swing.amp = swing.phase === 'calm' ? Math.max(0, swing.amp - dt * 0.35) : Math.min(0.62, swing.amp + dt * 0.16);
        const angle = swing.amp * Math.sin(swing.t * 2.7);
        swingSet.draw(layer, swing.x, swing.y, angle);
        const at = swingSet.seat(swing.x, swing.y, angle);
        x = at.x;
        y = at.y + 6;
        tilt = (-angle * 180) / Math.PI;
        face = Math.cos(swing.t * 2.7) >= 0 ? 1 : -1;
        if (now > swing.end && swing.phase === 'swing') {
            if (swing.rip) {
                swing.phase = 'hang';
                swing.snapped = Math.random() < 0.5 ? -1 : 1;
                swing.end = now + between(8000, 12000);
                tilt = 0;
                set('hang');
            } else {
                swing.phase = 'calm';
            }
        } else if (swing.phase === 'calm' && swing.amp === 0) {
            swing.phase = 'climb';
            tilt = 0;
            set('climb');
        }
        return;
    }
    if (swing.phase === 'hang') { // Holds on to the end of the rope that held, legs kicking.
        swingSet.draw(layer, swing.x, swing.y, 0, swing.snapped);
        const at = swingSet.end(swing.x, swing.y, swing.snapped);
        x = at.x + Math.sin(now / 260) * 3;
        y = at.y + 52;
        tilt = Math.sin(now / 260) * 5;
        if (now > swing.end) { // Nobody came.
            swingSet.away(true);
            swing = null;
            vx = 0;
            vy = 0;
            fall();
            highest = y - TOO_HIGH - 60; // It has had enough: the full crash.
        }
        return;
    }
    // Back up the rope, hand over hand, and onto its edge.
    y -= 70 * dt;
    x += (swing.x - x) * Math.min(1, dt * 6);
    if (y <= swing.y) {
        swingSet.away();
        const on = there;
        swing = null;
        y = on.y;
        land(on, false);
    }
};

/** The cookie on the cookie button, when it is near enough: over it goes, and eats it. */
const snack = (eager = false) => {
    const at = cookie.place();
    const keen = wish === 'cookie' || eager;
    if (!at || (!keen && (!inView(y) || Math.abs(at.x - x) > 700 || at.y < y - 200 || at.y > y + 800))) {
        return false;
    }
    own(['cookie']);
    face = at.x < x ? -1 : 1;
    set('crouch', 300, () => {
        const now = cookie.place();
        return now ? leap({ el: null, cookie: true, spot: now.x, y: now.y }) : walk();
    });
    return true;
};

/**
 * On the button: it takes the cookie off (the empty circle stays), holds it up for the visitor with a grin, and makes off with it,
 * down and away from the button. Where it lands it looks round once and eats it there (`feast`).
 */
const munch = () => {
    ledge = { el: null, cookie: true, left: x - 10, right: x + 10, y };
    const away = x - scrollX < innerWidth / 2 ? 1 : -1;
    face = away;
    if (!cookie.grab(el, 380)) { // Down on its knees, both hands round the cookie, and up with it.
        return walk();
    }
    el.dataset.carry = 'cookie';
    layer.style.zIndex = '40'; // Over the cookie button while it takes the cookie off.
    set('grab', 1000, () => {
        layer.style.zIndex = '';
        set('show', 1700, () => {
            face = away;
            ledge = null;
            if (!hop(true)) {
                vx = away * 230;
                vy = -460;
                fall();
            }
        });
    });
};

/** Somewhere safe with the cookie: a look round, then bite after bite, crumbs flying, and a pat on the belly. */
const feast = () => {
    const chew = () => {
        const more = cookie.bite(layer);
        set('munch', 700, more ? chew : () => {
            delete el.dataset.carry;
            set('full', 1600, walk);
        });
    };
    set('look', 900, () => set('munch', 400, chew));
};

/**
 * Something with the page itself: what fits where it stands, in random order, or the one a test wished for.
 * True when it started one.
 */
const fiddle = (only = null) => {
    if (!ledge || !inView(y) || angry || game || climb || swing || (!only && performance.now() < fiddleAt)) {
        return false;
    }
    const all = {
        shove: shoveWord, flipper: flipOff, chain: pullList, hide: hideIn, drum: drumRow, letter: toLetter, lights: toSwitch,
    };
    const now = performance.now();
    const names = only ? [only] : Object.keys(all).filter((name) => !tricks.includes(name) && (name !== 'letter' || now > letterAt))
        .sort(() => Math.random() - 0.5);
    for (const name of names) {
        if (all[name]()) {
            own([name]);
            fiddleAt = performance.now() + between(6000, 12000);
            tricks = [name, ...tricks].slice(0, 4);
            letterAt = name === 'letter' ? performance.now() + between(90000, 150000) : letterAt;
            return true;
        }
    }
    return false;
};

/** On a line of text: a swing of its leg, a kick, and the word flies off its foot and a wave runs on through the line. */
const shoveWord = () => {
    const word = ledge.text && content.kickable(x, y, face);
    if (!word) {
        return false;
    }
    const kicked = face;
    set('kick', 1100, walk);
    setTimeout(() => {
        if (state === 'kick') {
            content.kick(word, kicked);
        }
    }, 330); // The moment its foot meets the word.
    return true;
};

/** On a button: a stomp, and the button flips like a pinball flipper and flings it off. */
const flipOff = () => {
    const button = ledge.el;
    if (!button || ledge.text || !button.matches('a, button, [role=button], input[type=submit], summary')) {
        return false;
    }
    set('crouch', 280, () => {
        content.flipper(button, face);
        ledge = null;
        vx = face * between(200, 300);
        vy = -between(540, 640);
        fall();
    });
    return true;
};

/** On a list: it tugs at it, and the items follow one after another like a paper chain. */
const pullList = () => {
    const items = content.listOf(ledge.el);
    if (!items) {
        return false;
    }
    tilt = -face * 12;
    set('pull', 1600, () => {
        tilt = 0;
        walk();
    });
    content.chain(items, -face);
    return true;
};

/** On a table row: a drum solo, and the cells hop. */
const drumRow = () => {
    const row = content.rowAt(x, y, ledge.el);
    if (row) {
        set('drum', 1300, walk);
        content.drum(row);
        return true;
    }
    const near = content.rowNear(x, y); // A table in view: up onto a row.
    if (!near) {
        return false;
    }
    face = near.spot < x ? -1 : 1;
    set('crouch', 240, () => leap({ el: null, row: near.row, spot: near.spot, y: near.y }));
    return true;
};

/** Down behind the top edge of a picture it stands on: it peeks out, looks round, moves along hidden, and climbs out again. */
const hideIn = () => {
    if (!breakage.breaks(ledge.el) || ledge.right - ledge.left < 160) {
        return false;
    }
    const on = ledge.el;
    const tween = (to, ms) => new Promise((done) => {
        const from = sunk;
        const start = performance.now();
        const step = (now) => {
            if (state !== 'hide' || ledge?.el !== on) {
                return done(false);
            }
            const t = Math.min(1, (now - start) / ms);
            sunk = from + (to - from) * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
            y = ledge.y + sunk;
            el.style.clipPath = sunk > 0.5 ? `inset(-400px -400px ${sunk.toFixed(1)}px -400px)` : '';
            return t < 1 ? requestAnimationFrame(step) : done(true);
        };
        requestAnimationFrame(step);
    });
    const pause = (ms) => new Promise((done) => setTimeout(() => done(state === 'hide' && ledge?.el === on), ms));
    const out = () => {
        sunk = 0;
        el.style.clipPath = '';
    };
    set('hide');
    (async () => {
        const steps = [() => tween(62, 700), () => pause(900), () => tween(24, 450), () => pause(700), () => {
            face = -face;
            return pause(700);
        }, () => tween(62, 350), () => {
            x = clamp(x + face * between(60, 140), ledge.left + 20, ledge.right - 20);
            return pause(900);
        }, () => tween(24, 400), () => pause(900), () => tween(0, 650)];
        for (const next of steps) {
            if (!await next()) {
                return out();
            }
        }
        out();
        walk();
    })();
    return true;
};

/** A heading's first letter above it: up it jumps and hangs from it, the letter tilting under its weight. */
const toLetter = () => {
    const letter = content.letterNear(x, y);
    if (!letter) {
        return false;
    }
    face = letter.left < x ? -1 : 1;
    set('crouch', 240, () => leap({ el: null, letter, spot: letter.left + 3, y: letter.top + 58 }));
    return true;
};

const hangOn = (letter) => {
    const hold = content.swingLetter(letter);
    set('hang');
    const start = performance.now();
    const sway = () => {
        if (state !== 'hang') {
            hold?.letGo();
            return;
        }
        const t = (performance.now() - start) / 1000;
        y = letter.top + 58 + Math.min(1, t / 0.5) * 9; // Down a little with the letter.
        x = letter.left + 3 - Math.min(1, t / 0.5) * 3;
        tilt = Math.sin(t * 5) * 7;
        if (t < 2.6) {
            requestAnimationFrame(sway);
            return;
        }
        hold?.letGo();
        tilt = 0;
        ledge = null;
        vx = 0;
        vy = 0;
        fall();
    };
    requestAnimationFrame(sway);
};

/** The light switch at the top, within reach: up onto it. */
const toSwitch = () => {
    const at = content.switchSpot();
    if (!at || Math.abs(at.x - x) > 520 || at.y < y - 420 || at.y > y + 200) {
        return false;
    }
    face = at.x < x ? -1 : 1;
    set('crouch', 240, () => leap({ el: null, lamp: true, spot: at.x, y: at.y }));
    return true;
};

/** Click: the lights go down, its own shadow looms on the page and it jumps out of its fur; click, light, and off it goes. */
const lights = () => {
    set('click', 450, () => {
        const back = content.dim(layer, el, x, y);
        set('look', 900, () => set('uhoh', 1300, () => set('click', 400, () => {
            back();
            set('relief', 1100, () => {
                ledge = null;
                vx = face * 140;
                vy = -320;
                fall();
            });
        })));
    });
};

/** Too long only walking up and down where it can be seen: something to watch, or off it goes. */
const liven = () => {
    if (Math.random() < 0.85 && fiddle()) {
        return undefined;
    }
    const pick = Math.random();
    if (pick < 0.22) {
        roam = { from: y, far: innerHeight * between(1.2, 2.2) };
        course = y + innerHeight * 1.3 < floor() - 60 ? 1 : -1;
        return hop() || walk();
    }
    if (pick < 0.32 && (Math.random() < 0.5 ? bounce() : swingFrom())) {
        return;
    }
    if (pick < 0.4 && ropeUp()) {
        return;
    }
    if (pick < 0.45 && Date.now() > handsAt) {
        return handstand();
    }
    if (pick < 0.6 && hops > 1) {
        hops = 0;
        return chill();
    }
    return gest();
};

/** Over its sulk: it stops, takes a deep breath and lets it out, and the frown melts into its smile again, slowly. */
const calmDown = () => {
    angry = false;
    el.dataset.mood = 'easy';
    set('sigh', 2000, () => {
        setTimeout(() => {
            if (!angry && el.dataset.mood === 'easy') {
                delete el.dataset.mood;
            }
        }, 1600);
        walk();
    });
};

/**
 * Its entrance: within some seconds of the visitor first seeing it in a visit, it does one of its best things, the
 * cookie or the trampoline on the round button. Neither there: it has another go in a moment, and after a while it lets it be.
 */
const entrance = () => {
    const now = performance.now();
    if (debut || !debutAt || now < debutAt || angry || wish || roam || !inView(y)) {
        return false;
    }
    const plain = !toy.place() && !cookie.place(); // Neither here: one of its other good things.
    const tries = plain ? [() => swingFrom(), () => bounce(), () => ropeUp()] : Math.random() < 0.5 ? [() => snack(true), () => playNow()] : [() => playNow(), () => snack(true)];
    const done = tries.some((one) => one());
    if (done || now > debutAt + 20000) {
        debut = true;
        remember({ throws });
    }
    return done;
};

const playNow = () => {
    showoff = true;
    if (play(true)) {
        return true;
    }
    showoff = false;
    return false;
};

const think = () => {
    if (entrance()) {
        return undefined;
    }
    if (!wish && !roam && performance.now() > fiddleAt && Math.random() < 0.6 && fiddle()) { // A trick with the page, where one fits.
        return undefined;
    }
    if (!wish && !roam && !angry && inView(y) && performance.now() - livelyAt > between(8000, 14000)) {
        return liven();
    }
    if (angry && performance.now() > calmAt) {
        return calmDown();
    }
    if (angry) {
        el.dataset.mood = performance.now() > calmAt - 9000 ? 'sulky' : 'cross'; // The scowl goes first, then the pout.
    }
    if (restless()) { // On a wander it neither plays nor stops. No way on: it turns, and at last it gives up.
        if (hop()) {
            return;
        }
        roam.miss = (roam.miss ?? 0) + 1;
        if (roam.miss === 3) {
            course = -course;
        }
        if (roam.miss < 6) {
            return walk();
        }
        roam = null;
        roamedAt = Date.now();
        area = null;
    }
    const keen = !angry && performance.now() > playful && !!toy.place() && inView(y);
    if (keen && (play() || (GAMES.includes(wish) && hop()))) { // Too far from the button, it turns that way and does what it does elsewhere.
        return;
    }
    if ((wish === 'cookie' || (!angry && Math.random() < 0.5)) && snack()) {
        return;
    }
    if ((wish === 'bounce' || wish === 'fail') && bounce()) {
        return;
    }
    if ((wish === 'swing' || wish === 'rip') && swingFrom()) {
        return;
    }
    if (swingDue() && Math.random() < 0.6 && swingFrom()) { // Its swing, more often.
        swingAt = performance.now() + between(45000, 90000);
        return;
    }
    const chance = Math.random();
    if (!angry && inView(y) && chance > 0.97 && (Math.random() < 0.5 ? bounce() : swingFrom())) {
        return;
    }
    if (!angry && (wish === 'rope' || chance < 0.1) && ropeUp()) {
        return;
    }
    if (chance < (angry ? 0.75 : 0.52) && hop()) {
        return;
    }
    if (angry || (!inView(y) && !wish)) { // Nobody sees it there: no tricks, on it goes.
        return walk();
    }
    const may = { chill: chance < 0.72 && hops > 3, kiss: chance >= 0.72 && chance < 0.86 && Date.now() > kissAt, hands: chance >= 0.72 && chance < 0.86 && Date.now() > handsAt };
    if (may.chill) {
        hops = 0;
        chill();
    } else if (may.kiss) {
        kiss();
    } else if (may.hands) {
        handstand();
    } else if (chance < 0.86) {
        walk();
    } else if (chance < 0.89) {
        set('look', between(1400, 2400), walk);
    } else if (chance < 0.97 && performance.now() > gestureAt) {
        gest();
    } else if (chance < 0.97) {
        walk();
    } else {
        face = -face;
        walk();
    }
};

/** The edge goes on in the next block (cells of a table, words of a heading)? */
const goesOn = () => ledges(y - 6, y + 6).find((one) => one.el !== ledge.el && (face > 0
    ? one.left > ledge.left && one.left - x < 26 && one.right > x + 20
    : one.right < ledge.right && x - one.right < 26 && one.left < x - 20));

/** Instead of pacing to and fro on a narrow box: a trick, a gesture, a sit, or a look round before it walks on. */
const pause = () => {
    const pick = Math.random();
    if (pick < 0.3 && fiddle()) {
        return;
    }
    if (pick < 0.55) {
        gest();
        return;
    }
    if (pick < 0.75) {
        chill();
        return;
    }
    set('look', between(1400, 3000), () => {
        face = Math.random() < 0.5 ? -1 : 1;
        walk();
    });
};

const stride = (dt, now) => {
    const sulking = state === 'stomp' || state === 'hands'; // Stays on its edge meanwhile.
    const fleeing = state === 'flee';
    if (state === 'walk') { // Slower on soft text, slows down before an end or a stop, and gets going again.
        const room = face > 0 ? ledge.right - 12 - x : x - ledge.left - 12;
        const target = (ledge.text ? 0.72 : hurry) * (room < 28 || now > decide - 350 ? 0.4 : 1);
        pace += (target - pace) * Math.min(1, dt * (target < pace ? 7 : 3.2));
        rate(Math.max(0.15, pace));
    }
    x += face * (fleeing ? 230 : state === 'hands' ? 21 : sulking ? 50 : angry ? 66 : GAITS[el.dataset.gait] * pace) * dt;
    if (x > ledge.right - 12 ? face > 0 : x < ledge.left + 12 && face < 0) {
        const on = goesOn();
        if (on) {
            ledge = on;
            y = on.y;
        } else if (fleeing) {
            if (!hop(true)) { // Cornered: over the edge it goes.
                vx = face * 190;
                vy = -330;
                x += face * 14;
                fall();
            }
        } else if (state === 'walk' && !angry && !wish && !roam && !navigator.webdriver && now > teeterAt && Math.random() < 0.45) { // A look over the edge first.
            teeterAt = now + between(9000, 22000);
            x = clamp(x, ledge.left + 10, Math.max(ledge.left + 10, ledge.right - 10));
            pace = 0;
            set('teeter', between(1300, 1900), () => {
                if (Math.random() < 0.5 && hop()) {
                    return;
                }
                face = -face;
                walk();
            });
        } else if (sulking || !(Math.random() < (angry ? 0.95 : 0.85) && hop())) {
            x = clamp(x, ledge.left + 12, Math.max(ledge.left + 12, ledge.right - 12));
            face = -face;
            turns += 1;
            if (!sulking && !angry && !wish && !roam && (turns >= 2 || ledge.right - ledge.left < 220)) {
                turns = 0;
                pause();
            }
        }
    } else if (!sulking && !fleeing && ledge.text && now > textUntil && !roam && !wish) {
        textUntil = now + 1500;
        if (!hop()) {
            if (ledge.heading) { // Nowhere to hop to: down it jumps, past the heading.
                leaving = { el: ledge.el, until: now + 900 };
                vx = face * 120;
                vy = -240;
                fall();
            } else {
                think();
            }
        }
    } else if (!sulking && !fleeing && now > decide) {
        think();
    }
};

const fly = (dt) => {
    const before = y;
    vy = Math.min(vy + GRAVITY * dt, 1700);
    x += vx * dt;
    y += vy * dt;
    if (state === 'flip-air') { // A full turn, over its back.
        const part = clamp((performance.now() - goal.start) / 1000 / goal.time, 0, 1);
        el.style.setProperty('--spin', `${(face * 360 * part).toFixed(0)}deg`);
        if (vy > 0 && y >= goal.y) {
            el.style.setProperty('--spin', '0deg');
            x = goal.spot;
            land(again(goal) ?? goal, false);
        }
        return;
    }
    if (state === 'jump') { // Leans into the jump, stretches with its speed and reaches for the ground with its feet.
        tilt = clamp(vx * 0.05, -16, 16) * clamp(-vy / 450, -0.5, 1);
        el.style.setProperty('--air', clamp(vy / 600, -1, 1).toFixed(2));
        el.style.setProperty('--stretch', Math.min(0.13, Math.abs(vy) / 5000).toFixed(3));
    }
    if (state === 'jump' && goal.cookie) { // The button keeps to the window: the cookie may move on the page while it is in the air.
        const at = cookie.place();
        if (!at) {
            return fall();
        }
        if (vy > 0 && y >= at.y) {
            if (Math.abs(x - at.x) > 40) {
                return fall();
            }
            x = at.x;
            y = at.y;
            vx = vy = tilt = 0;
            goal = null;
            return munch();
        }
        return;
    }
    if (state === 'jump' && (goal.letter || goal.lamp || goal.row)) { // Not an edge: a heading's letter to hang from, or the light switch.
        if (vy > 0 && y >= goal.y) {
            x = goal.spot;
            y = goal.y;
            vx = vy = tilt = 0;
            const to = goal;
            goal = null;
            ledge = { el: null, left: x - 2, right: x + 2, y };
            if (to.row) {
                set('drum', 1300, fall); // Then down again: a row is no place to stay.
                content.drum(to.row);
                return undefined;
            }
            return to.letter ? hangOn(to.letter) : lights();
        }
        return;
    }
    if (state === 'jump' && goal.toy) { // It keeps to the window, so it may move on the page while the monster is in the air.
        const at = toy.place();
        if (!at) {
            return fall();
        }
        if (vy > 0 && y >= at.y) {
            return Math.abs(x - at.x) < 70 ? board(at) : fall();
        }
        return;
    }
    if (state === 'jump') {
        if (vy > 0 && y >= goal.y) {
            x = goal.spot;
            land(again(goal) ?? goal, false);
        }
        return;
    }
    highest = Math.min(highest, y);
    tilt += vx * dt * 0.35; // It turns with its speed,
    if (vy > 150) { // and on the way down it gets its feet under it again, like a cat.
        tilt += (Math.round(tilt / 360) * 360 - tilt) * Math.min(1, dt * 4);
    }
    if (missed && y > scrollY + innerHeight + 40) {
        missed = false;
        swingSet.dust(layer, clamp(x, scrollX + 30, scrollX + width() - 30), scrollY + innerHeight);
        set('away');
        el.hidden = true;
        setTimeout(knock, between(15000, 30000)); // It comes back on foot, a little later.
        return;
    }
    if (missed) {
        return;
    }
    if (x < scrollX - 34 || x > scrollX + width() + 34) {
        if (dropped && Math.abs(vx) > 420) { // Only a throw takes it out. Off the trampoline, a slip or a gentle drop, it bounces off the side of the window.
            return leave();
        }
        x = clamp(x, scrollX - 30, scrollX + width() + 30);
        vx = -vx * (dropped ? 0.5 : 0.35);
    }
    const button = vy > 0 && Math.abs(vx) < THROW && toy.place(); // Set down on the round button, it plays there.
    if (button && before <= button.y + 30 && y >= button.y && Math.abs(x - button.x) < 60) {
        dropped = false;
        y = button.y;
        return board(button);
    }
    if (Math.abs(vx) < THROW) {
        vx *= 1 - 1.6 * dt;
        const hit = vy > 0 && ledges(before - 1, y, true).filter((one) => x > one.left - 8 && x < one.right + 8 && !(one.el === leaving?.el && performance.now() < leaving.until)).sort((a, b) => a.y - b.y)[0];
        if (hit) {
            x = clamp(x, hit.left + 8, hit.right - 8);
            return land(hit, true);
        }
    }
    if (y >= floor()) {
        y = floor();
        land({ el: null, left: scrollX + 24, right: scrollX + width() - 24, y }, true);
    }
};

/** It stays on its edge when the page moves it (an answer opens, a picture arrives). */
const follow = () => {
    if (!ledge?.el) {
        return;
    }
    const now = again(ledge);
    if (!now || x < now.left - 30 || x > now.right + 30) {
        return fall();
    }
    ledge = now;
    y = now.y + sunk;
};

/** On the cookie button, which keeps to the window. */
const perch = () => {
    if (!ledge?.cookie) {
        return;
    }
    const one = cookie.button()?.getBoundingClientRect();
    if (!one?.width) {
        return fall();
    }
    x = one.left + one.width / 2 + scrollX;
    y = one.top + 3 + scrollY;
};

/** While the box under it gives, its feet go with it. */
const ride = (now) => {
    if (!springy || !ledge) {
        springy = null;
        return;
    }
    const t = (now - springy.start) / 1000;
    y = ledge.y + (springy.text ? content.textSag(t, springy.depth) : swingSet.sag(t, springy.depth));
    if (t >= (springy.text ? content.TEXT_GIVE : swingSet.GIVE)) {
        y = ledge.y;
        springy = null;
    }
};

/** Now and then the film or picture it stands on gives way: a tremble, a worried look, and down it goes with it. */
const QUIET = ['walk', 'look', 'bored', 'game', 'read', 'yawn', 'drowsy', 'nap'];
const crack = (dt) => {
    if (!breakage.breaks(ledge?.el) || !QUIET.includes(state) || layer.querySelector('[data-monster-hole]')) {
        return;
    }
    if (wish !== 'break' && !(Date.now() > breakAt && Math.random() < dt / 30)) {
        return;
    }
    own(['break']);
    const under = ledge.el;
    breakAt = Date.now() + between(300000, 600000);
    repair = { path: location.pathname, n: breakage.numberOf(under) };
    remember({ throws });
    tilt = 0;
    breakage.shake(under);
    set('uhoh', 1100, () => {
        const n = breakage.numberOf(under);
        breakage.crumble(under, layer, () => { // Mended while the visitor is still here: its patches show at once.
            const fix = { path: location.pathname, n, seed: Math.floor(between(1, 2147483646)) };
            repair = null;
            patched = [...patched.filter((one) => one.path !== fix.path || one.n !== n), fix].slice(-12);
            breakage.patches(layer, [fix]);
            remember({ throws });
        });
        vx = 0;
        vy = -40;
        fall();
    });
};

/** Let fall twice, it has learned: it runs from the mouse. Asleep it notices late. */
const beware = () => {
    if (drops >= WARY && Date.now() > waryUntil) { // A minute or so: forgiven.
        drops = 0;
        remember({ throws });
        if (state === 'flee') {
            set('look', 900, walk);
        }
    }
    if (drops < WARY || !mouse) {
        return;
    }
    const dx = x - scrollX - mouse.x;
    const far = Math.hypot(dx, y - scrollY - 28 - mouse.y);
    if (state === 'flee') {
        if (far > 260) {
            set('look', 1100, walk);
        }
    } else if (CALM.includes(state) && far < (state === 'nap' ? 48 : 150)) {
        face = dx < 0 ? -1 : 1;
        tilt = 0;
        set('flee');
    }
};

/**
 * It hangs from the point where it is held (`by`: { r, th, w, base, px, py, pvx, pvy }) and swings like a pendulum when that point moves;
 * `r` is the distance from that point to its feet, `th` the angle of that line (0: straight down), `base` its slant at rest.
 */
const pendulum = (by, px, py, dt) => {
    const step = Math.max(dt, 0.008);
    const pvx = by.pvx + ((px - by.px) / step - by.pvx) * Math.min(1, dt * 18);
    const pvy = by.pvy + ((py - by.py) / step - by.pvy) * Math.min(1, dt * 18);
    const ax = clamp((pvx - by.pvx) / step, -12000, 12000);
    const ay = clamp((pvy - by.pvy) / step, -12000, 12000);
    Object.assign(by, { px, py, pvx, pvy });
    by.r += ((by.rest ?? by.r) - by.r) * Math.min(1, dt * 8);
    const pull = (-(GRAVITY + ay) * Math.sin(by.th) - ax * Math.cos(by.th)) / by.r * 0.55 - 5 * by.w; // Damped: it soon hangs still under the hand again.
    by.w = clamp(by.w + pull * dt, -14, 14);
    by.th = clamp(by.th + by.w * dt, by.base - 1.3, by.base + 1.3);
    x = px + by.r * Math.sin(by.th);
    y = py + by.r * Math.cos(by.th);
    tilt = (by.base - by.th) * 57.3;
    return Math.hypot(pvx, pvy);
};

/** Held by the visitor: from where it was taken, its legs kicking harder the faster it is pulled. */
const dangle = (dt) => {
    const speed = pendulum(hand, hand.x + scrollX, hand.y + scrollY, dt);
    rate(1 + Math.min(1.5, speed / 900));
};

/** Where it is taken hold of, as a pendulum: the line from there to its feet, and its slant now. */
const holdAt = (px, py, rest = null) => {
    if (!rest && Math.hypot(x - px, y - py) > 64) { // Not taken by its body (a finger beside it): it hangs straight below.
        return { r: 34, rest: null, th: 0, w: 0, base: 0, px, py, pvx: 0, pvy: 0 };
    }
    const r = Math.max(16, Math.hypot(x - px, y - py));
    const th = Math.atan2(x - px, y - py);
    return { r, rest, th, w: 0, base: rest ? 0 : th + tilt / 57.3, px, py, pvx: 0, pvy: 0 };
};

/**
 * How hard its feet press the text now, of a walking step. Skipping: nothing while it is up in the air, and a
 * sharper, deeper dip each time it comes down, which then eases while it pushes off again.
 */
const press = () => {
    if (state !== 'walk' || el.dataset.gait !== 'skip') {
        return 1;
    }
    const run = el.querySelector('.m-all')?.getAnimations().find((one) => one.animationName === 'm-skip');
    const part = run?.effect?.getComputedTiming().progress;
    if (typeof part !== 'number') {
        return 1;
    }
    if (part > 0.95) {
        return 1.9; // Coming down.
    }
    return part < 0.22 ? 1.9 - (part / 0.22) * 0.9 : 0; // On the ground, pushing off; then in the air.
};

/** Blinks when it likes, now and then twice; not while its eyes do something else. */
const BLINKS = ['walk', 'look', 'wave', 'dance', 'bow', 'flex', 'scratch', 'teeter', 'watch', 'tug', 'brush', 'land', 'flee', 'stomp', 'glare', 'peek', 'kiss', 'puzzled', 'cling'];
const blink = (now) => {
    if (now < blinkAt) {
        return;
    }
    blinkAt = now + between(1800, 6500);
    if (!BLINKS.includes(state)) {
        return;
    }
    const twice = Math.random() < 0.18;
    el.querySelector('.m-lids')?.animate(twice
        ? [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.9)', offset: 0.2 }, { transform: 'scaleY(0)', offset: 0.45 }, { transform: 'scaleY(1.9)', offset: 0.7 }, { transform: 'scaleY(0)' }]
        : [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.9)', offset: 0.45 }, { transform: 'scaleY(0)' }], { duration: twice ? 430 : 170 });
};

/** Its eyes follow what moves: the pointer it holds or that comes near, what was just clicked, a film that plays near it. */
const GAZERS = ['walk', 'look', 'wave', 'teeter', 'watch', 'tug', 'grip', 'held', 'bored', 'bow', 'flex', 'land', 'brush', 'peek', 'glare', 'flee', 'stomp', 'puzzled', 'cling', 'giggle'];
const eyes = (now) => {
    if (now - gazeAt < 90) {
        return;
    }
    gazeAt = now;
    if (now % 1000 < 90) { // About once a second: is a film playing near it?
        film = [...document.querySelectorAll('video')].find((one) => !one.paused && !one.ended && one.getBoundingClientRect().width > 80) ?? null;
    }
    let to = null;
    if (grip) {
        to = { x: grip.fx, y: grip.fy };
    } else if (gaze && now < gaze.until) {
        to = gaze;
    } else if (mouse && now - mouseAt < 4000 && Math.hypot(mouse.x + scrollX - x, mouse.y + scrollY - y + 34) < 300) {
        to = { x: mouse.x + scrollX, y: mouse.y + scrollY };
    } else if (film) {
        const box = film.getBoundingClientRect();
        const at = { x: box.left + box.width / 2 + scrollX, y: box.top + box.height / 2 + scrollY };
        to = Math.hypot(at.x - x, at.y - y) < 700 ? at : null;
    }
    let gx = 0;
    let gy = 0;
    if (to && GAZERS.includes(state)) {
        const dx = to.x - x;
        const dy = to.y - (y - 34);
        const far = Math.hypot(dx, dy) || 1;
        gx = (dx / far) * 2.6 * (el.dataset.gait === 'moon' && state === 'walk' ? -face : face); // Its face is drawn mirrored when it faces left.
        gy = (dy / far) * 2.2;
    }
    el.style.setProperty('--gx', gx.toFixed(2));
    el.style.setProperty('--gy', gy.toFixed(2));
};

/** The page scrolled fast under it: it holds on and sways, and shakes itself when it stops. */
const hold = (dt, now) => {
    const fast = now - scrolled.at < 120 && Math.abs(scrolled.v) > 2200;
    if (fast && !wish && !navigator.webdriver && ledge && ['walk', 'look', 'bored', 'watch'].includes(state) && inView(y)) {
        pace = 0;
        set('cling');
    }
    if (state !== 'cling') {
        return;
    }
    tilt += (clamp((now - scrolled.at < 120 ? scrolled.v : 0) * 0.004, -14, 14) - tilt) * Math.min(1, dt * 6);
    if (now - scrolled.at > 380) {
        tilt = 0;
        set('brush', 1200, walk);
    }
};

/** Somebody selects the text it stands on: it looks down, puzzled, and sometimes slips off. */
const selected = () => {
    const now = performance.now();
    if (!ledge?.text || now < slipAt || !['walk', 'look', 'bored'].includes(state)) {
        return;
    }
    const chosen = getSelection();
    if (!chosen || chosen.isCollapsed || !chosen.rangeCount || !chosen.getRangeAt(0).intersectsNode(ledge.el)) {
        return;
    }
    slipAt = now + 6000;
    pace = 0;
    set('puzzled', 1400, () => {
        if (Math.random() < 0.55) {
            vx = face * 80;
            vy = -150;
            tilt = 0;
            fall();
        } else {
            walk();
        }
    });
};

/** Somebody types in a field near it: it stops and watches, until the typing stops. */
const typed = (event) => {
    const field = event.target;
    if (!(field instanceof HTMLElement) || !field.matches('input, textarea, [contenteditable]') || !ledge || wish) {
        return;
    }
    if (!['walk', 'look', 'bored', 'watch'].includes(state)) {
        return;
    }
    const box = field.getBoundingClientRect();
    const at = { x: box.left + Math.min(box.width / 2, 60) + scrollX, y: box.top + box.height / 2 + scrollY };
    if (Math.hypot(at.x - x, at.y - y) > 520) {
        return;
    }
    face = at.x < x ? -1 : 1;
    gaze = { ...at, until: performance.now() + 2600 };
    if (state === 'watch') {
        until = performance.now() + 2600;
    } else {
        pace = 0;
        set('watch', 2600, walk);
    }
};

/**
 * The visitor's mouse pointer, resting within its reach: it reaches up and takes it. The real pointer is hidden and
 * one is drawn in its hand. Standing, it tugs at it; when the mouse moves it hangs from it and may lose its grip, the faster the more
 * likely. A click, a key, the wheel or leaving the window give the pointer back at once; a click that would land somewhere else than
 * where the drawn pointer stands does nothing. Only with a mouse, and never on a link, a button or a field.
 */
const FINE = matchMedia('(hover: hover) and (pointer: fine)');
const ARROW = '<svg viewBox="0 0 12 19" width="12" height="19"><path d="M.5.5v15.6l3.7-3.6 2.4 5.6 2.4-1-2.4-5.5h5.1z" fill="#000" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>';
const covets = (now) => {
    if (grip || hand || !mouse || !FINE.matches || drops >= WARY || angry || roam || !ledge || !['walk', 'look', 'bored'].includes(state)) {
        return false;
    }
    if (wish !== 'pointer' && (wish || navigator.webdriver || now < pointerAt)) {
        return false;
    }
    if (now - mouseAt < 650 || now - mouseAt > 5000) { // Resting, but not forgotten.
        return false;
    }
    const mx = mouse.x + scrollX;
    const my = mouse.y + scrollY;
    if (Math.abs(mx - x) > 64 || my > y - 20 || my < y - 120) {
        return false;
    }
    const under = document.elementFromPoint(mouse.x, mouse.y);
    if (!under || (under.closest('a, button, input, select, textarea, label, summary, [contenteditable], [role=button], [tabindex]') && !under.closest('.monster-layer, .monster-root'))) {
        return false;
    }
    if (!getSelection()?.isCollapsed) {
        return false;
    }
    own(['pointer']);
    pointerAt = now + between(70000, 150000);
    face = mx < x ? -1 : 1;
    pace = 0;
    const was = mouseAt;
    set('reach', 520, () => {
        if (!mouse || mouseAt !== was) { // Moved away in time: it looks after it.
            return set('look', 900, walk);
        }
        take();
    });
    return true;
};

const take = () => {
    const now = performance.now();
    grip = { fx: mouse.x + scrollX, fy: mouse.y + scrollY, start: now, moved: 0, still: now, off: { x: 0, y: 0 }, from: { x: mouse.x, y: mouse.y }, by: null };
    document.documentElement.classList.add('monster-pointer');
    fake = document.createElement('b');
    fake.className = 'monster-pointer-fake';
    fake.innerHTML = ARROW;
    layer.append(fake);
    set('tug');
};

/** The pointer back: the real one shows again where it is. */
const giveBack = () => {
    if (!grip) {
        return;
    }
    grip = null;
    fake?.remove();
    fake = null;
    document.documentElement.classList.remove('monster-pointer');
};

/** Let go while hanging, or pulled away from it while standing. */
const loseGrip = () => {
    const by = grip?.by;
    giveBack();
    if (by) {
        vx = clamp(by.pvx * 0.6, -900, 900);
        vy = clamp(by.pvy * 0.6, -900, 600);
        dropped = false;
        return fall();
    }
    tilt = 0;
    vx = -face * 70; // It stumbles back.
    vy = -180;
    return fall();
};

const tugOn = (dt, now) => {
    const rx = mouse ? mouse.x + scrollX : grip.fx;
    const ry = mouse ? mouse.y + scrollY : grip.fy;
    if (state === 'tug') {
        const moved = mouse ? Math.hypot(mouse.x - grip.from.x, mouse.y - grip.from.y) : 999;
        if (moved > 24) { // Pulled away: it holds on and is lifted off, or loses it.
            const speed = mouse?.v ?? 0;
            if (speed > 1400 && Math.random() < 0.5) {
                return loseGrip();
            }
            grip.by = holdAt(grip.fx, grip.fy, 55); // Its hands meet above its head.
            grip.off = { x: grip.fx - rx, y: grip.fy - ry }; // The drawn pointer glides back to the real one.
            grip.still = now;
            grip.hung = now;
            ledge = null;
            content.lift();
            set('grip');
            return undefined;
        }
        if (now - grip.start > 5500) { // Enough: it lets go and looks pleased.
            giveBack();
            tilt = 0;
            return set('wave', 1700, walk);
        }
        const t = (now - grip.start) / 1000;
        const jerk = Math.max(0, Math.sin(t * 9)) ** 3; // Little jerks.
        const handX = x + face * 20; // Its long arm, up.
        const handY = y - 56;
        const want = Math.min(1, t / 1.2) * (0.6 + 0.4 * jerk);
        const dx = (handX - rx) * want;
        const dy = (handY - ry) * want;
        const far = Math.hypot(dx, dy);
        const cap = far > 40 ? 40 / far : 1; // The drawn pointer stays close to the real one.
        grip.fx = rx + dx * cap;
        grip.fy = ry + dy * cap;
        tilt = -face * (5 + 7 * jerk);
    } else {
        grip.off.x *= 1 - Math.min(1, dt * 3);
        grip.off.y *= 1 - Math.min(1, dt * 3);
        grip.fx = rx + grip.off.x;
        grip.fy = ry + grip.off.y;
        const speed = pendulum(grip.by, grip.fx, grip.fy, dt);
        rate(1 + Math.min(1.5, speed / 900));
        if (speed > 60) {
            grip.still = now;
        }
        const chance = dt * (0.12 + clamp((speed - 700) / 1600, 0, 3)); // The faster it is pulled, the sooner it slips.
        if (Math.random() < chance || now - grip.still > 1600 || now - grip.hung > 7000) {
            return loseGrip();
        }
    }
    fake.style.transform = `translate3d(${grip.fx.toFixed(1)}px, ${grip.fy.toFixed(1)}px, 0)`;
    return undefined;
};

/** A click, a key, the wheel or the window left behind: the pointer is given back at once. */
const free = (event) => {
    if (!grip) {
        return;
    }
    if (event?.type === 'pointerdown' && mouse && Math.hypot(grip.fx - scrollX - mouse.x, grip.fy - scrollY - mouse.y) > 6) {
        event.preventDefault(); // It would land elsewhere than where the drawn pointer is: this click only takes the pointer back.
        event.stopPropagation();
        swallow = performance.now() + 600;
    }
    if (state === 'grip') {
        return loseGrip();
    }
    giveBack();
    tilt = 0;
    return set('look', 900, walk);
};

const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let treading = false;
    if (state === 'away' || gone) {
        giveBack();
        content.lift();
        return;
    }
    if (grip && (state === 'tug' || state === 'grip')) {
        tugOn(dt, now);
    } else if (grip) {
        giveBack();
    }
    if (state === 'held') {
        dangle(dt);
    } else if (state === 'grip' || state === 'tug') {
        // The pointer it holds moves it.
    } else if (state === 'jump' || state === 'fall' || state === 'flip-air') {
        fly(dt);
    } else if (swing) {
        swingOn(dt, now);
    } else if (climb) {
        climbOn(dt, now);
    } else if (game) {
        playOn(dt, now);
    } else {
        if (now - looked > 250 && state !== 'peek' && state !== 'glare') {
            looked = now;
            follow();
        }
        if (!debut && !debutAt && !el.hidden && inView(y) && !navigator.webdriver) { // First seen: its entrance comes soon.
            debutAt = now + between(4000, 10000);
        }
        ride(now);
        if (ledge?.text && !springy && state !== 'kick') { // On a line of text its feet always press the letters down a little.
            treading = true;
            y = ledge.y + content.tread(x, ledge, dt, press());
        }
        perch();
        beware();
        crack(dt);
        hold(dt, now);
        covets(now);
        if (until && now > until) {
            until = 0;
            then?.();
        } else if (state === 'walk' && debutAt && !debut && now > debutAt && entrance()) {
            // Off to its entrance.
        } else if (state === 'walk' && now > swingTry && (swingTry = now + 1000) && swingNow()) {
            // Room below its edge, while a swing is due: off to the spot.
        } else if (state === 'walk' || state === 'stomp' || state === 'flee' || state === 'hands') {
            stride(dt, now);
            if (ledge?.el?.closest?.('header') && now - keyAt > 90) { // The menu links tap down like keys.
                keyAt = now;
                content.key(x, y);
            }
        } else if (state === 'peek') {
            x += face * 17 * dt * (Math.sin(now / 170) > -0.2 ? 1.5 : 0); // In little pushes.
        }
    }
    if (!treading) {
        content.lift(true);
    }
    blink(now);
    eyes(now);
    paint();
    requestAnimationFrame(tick);
};

const grab = (event) => {
    if (event.button > 0 || state === 'away') {
        return;
    }
    event.preventDefault();
    el.setPointerCapture(event.pointerId);
    if (swing) {
        rescued = swing.phase === 'hang';
        swingSet.away(swing.phase === 'hang');
        swing = null;
    }
    trick = null;
    missed = false;
    hand = { id: event.pointerId, x: event.clientX, y: event.clientY, trail: [], start: performance.now(), from: [event.clientX, event.clientY], was: ledge, touch: event.pointerType === 'touch',
        ...holdAt(event.clientX + scrollX, event.clientY + scrollY) };
    ledge = null;
    goal = null;
    angry = false;
    delete el.dataset.mood;
    set('held');
};

const drag = (event) => {
    if (hand?.id !== event.pointerId) {
        return;
    }
    hand.x = event.clientX;
    hand.y = event.clientY;
    const now = performance.now();
    hand.trail = [...hand.trail.filter((one) => now - one.t < 110), { t: now, x: event.clientX, y: event.clientY }];
};

const release = (event) => {
    if (hand?.id !== event.pointerId) {
        return;
    }
    const { trail, x: handX, start, from, was, touch } = hand;
    const now = performance.now();
    const recent = trail.filter((one) => now - one.t < 130);
    const first = recent[0];
    const time = recent.length > 1 ? Math.max(0.016, (recent[recent.length - 1].t - first.t) / 1000) : 0;
    vx = time ? clamp((recent[recent.length - 1].x - first.x) / time, -2600, 2600) : 0;
    vy = time ? clamp((recent[recent.length - 1].y - first.y) / time, -1500, 1200) : 0;
    const tapped = now - start < 260 && Math.hypot(event.clientX - from[0], event.clientY - from[1]) < 8;
    hand = null;
    if (tapped && was && touch && again(was)) { // Poked with a finger: it giggles and steps aside.
        ledge = again(was);
        y = ledge.y;
        x = clamp(x, ledge.left + 12, Math.max(ledge.left + 12, ledge.right - 12));
        vx = vy = tilt = 0;
        return set('giggle', 1000, () => {
            face = Math.random() < 0.5 ? -1 : 1;
            walk();
        });
    }
    if (tapped && was) { // Only poked: it jumps with fright and stays.
        y = was.y;
        vx = 0;
        vy = -420;
        tilt = 0;
        return fall();
    }
    if (handX < 14 || handX > width() - 14) { // Let go at the side of the window.
        vx = (handX < 14 ? -1 : 1) * Math.max(Math.abs(vx), 900);
    }
    face = vx < 0 ? -1 : 1;
    dropped = true;
    fall();
};

/** An edge in the middle of the window, for its entrance. */
const stage = () => {
    const within = (from, to) => ledges(scrollY + innerHeight * from, scrollY + innerHeight * to).filter((one) => one.right - one.left > 120);
    const reach = (list) => list.filter((one) => Math.min(one.left - scrollX, scrollX + width() - one.right) < 260); // A short hop in from the side.
    const middle = reach(within(0.35, 0.88));
    const near = middle.length ? middle : reach(within(0.15, 0.95)).length ? reach(within(0.15, 0.95)) : within(0.15, 0.95); // A large picture can fill the middle.
    if (near.length) {
        return near[Math.floor(Math.random() * near.length)];
    }
    // A page with next to nothing on it: any edge in the window, or the end of the page.
    return ledges(scrollY + 60, scrollY + innerHeight)[0]
        ?? (inView(floor() - 10) ? { el: null, left: scrollX + 24, right: scrollX + width() - 24, y: floor() } : null);
};

const enter = (to) => {
    const left = (to.left + to.right) / 2 < scrollX + width() / 2;
    face = left ? 1 : -1;
    el.hidden = false;
    last = performance.now();
    const side = left ? scrollX : scrollX + width();
    const spot = clamp(side + face * between(90, 240), to.left + 14, to.right - 14);
    const come = () => leap({ ...to, spot });
    if (angry) { // Creeps in, gives the visitor a look, and goes its way.
        x = side - face * 26;
        y = to.y;
        tilt = face * 9;
        set('peek', 2600, () => set('glare', 2300, () => {
            tilt = 0;
            come();
        }));
    } else {
        x = side - face * 30;
        y = to.y - 20;
        come();
    }
    paint();
    requestAnimationFrame(tick);
};

/** Already somewhere on the page, out of view: on an edge above or below the window, busy with itself. */
const hideout = () => {
    const away = ledges(0, floor()).filter((one) => !inView(one.y) && one.right - one.left > 120 && !one.text);
    const to = away[Math.floor(Math.random() * away.length)];
    if (!to) {
        return false;
    }
    x = between(to.left + 20, to.right - 20);
    y = to.y;
    ledge = to;
    face = Math.random() < 0.5 ? -1 : 1;
    el.hidden = false;
    roamedAt = Date.now(); // It stays out there for a while: no heading for the window.
    last = performance.now();
    walk();
    paint();
    requestAnimationFrame(tick);
    return true;
};

const knock = () => {
    if (sneak && !angry && !document.hidden) {
        sneak = false;
        if (hideout()) {
            return;
        }
    }
    const to = !document.hidden && stage();
    if (to) {
        enter(to);
    } else {
        setTimeout(knock, 1500);
    }
};

/**
 * Reads its memory and lays out the layer and the patches of mended panels. On a page with a mended panel this runs as soon as the
 * page is read (`early`), so the patches are there from the first frame; the monster itself still comes later.
 */
let prepared = null;
const prepare = () => {
    if (host.banned?.()) {
        return false;
    }
    const asked = new URLSearchParams(location.search).get('monster');
    if (asked === 'break') { // …?monster=break: it comes at once and breaks the next film or picture it stands on.
        remember({ throws: 0, play: 'break', sneak: false });
    } else if (asked !== null) { // Forgets the throws: …?monster brings it back at once.
        remember({});
    }
    const past = memory();
    if (past.home) { // The browser tests keep it at home.
        return false;
    }
    throws = past.throws ?? 0;
    drops = past.drops ?? 0;
    waryUntil = past.waryUntil ?? (drops >= WARY ? Date.now() + 60000 : 0);
    kissAt = past.kissAt ?? Date.now() + between(60000, 150000);
    breakAt = past.breakAt ?? Date.now() + between(90000, 240000);
    wear = past.wear ?? null;
    debut = past.debut ?? false;
    swingAt = performance.now() + between(15000, 35000);
    wearAt = past.wearAt ?? Date.now() + between(40000, 150000);
    if (host.shy && !Object.keys(past).length) { // Not on the first page a visitor sees: it is not that eager.
        remember({ throws });
        return false;
    }
    patched = past.patched ?? [];
    if (past.repair?.path === location.pathname) { // Put right since: patched up, with tape and nails at its edges.
        const fix = past.repair;
        patched = [...patched.filter((one) => one.path !== fix.path || one.n !== fix.n), { ...fix, seed: Math.floor(between(1, 2147483646)) }].slice(-12);
        const { repair: done, ...rest } = past;
        remember(rest);
    } else if (past.repair) { // On another page: the repair waits until the visitor is back there.
        repair = past.repair;
    }
    handsAt = Date.now() + between(15000, 45000);
    wish = past.play ?? null;
    sneak = !wish && (past.sneak ?? (!navigator.webdriver && Math.random() < host.sneak));
    playful = GAMES.includes(wish) ? 0 : performance.now() + between(12000, 30000);
    gestureAt = wish ? 0 : performance.now() + between(8000, 20000);
    livelyAt = performance.now();
    if (!past.back) {
        remember({ throws });
    }

    layer = document.createElement('div');
    layer.className = 'monster-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `<div class="monster" data-monster hidden>${drawing}<b class="monster-words">#@%&amp;*!</b><b class="monster-q">?</b></div>`;
    el = layer.firstElementChild;
    el.dataset.wear = wear ?? '';
    host.mount(layer);
    breakage.patches(layer, patched); // The patched-up panels of this visit.
    return past;
};

/** On a page with a mended panel: right away, before the monster comes. */
export const early = () => {
    prepared ??= prepare();
};

/** Everything that can be asked of it, and the edges on which it works (none given: any). */
const ASKED = {
    break: (one) => breakage.breaks(one.el),
    hide: (one) => breakage.breaks(one.el) && one.right - one.left >= 160,
    shove: (one) => one.text,
    flipper: (one) => one.el.matches('a, button, [role=button], input[type=submit], summary'),
    chain: (one) => Boolean(content.listOf(one.el)),
    drum: null,
    letter: null,
    swing: (one) => swingSpot(one, one.left) !== undefined,
    rip: (one) => swingSpot(one, one.left) !== undefined,
    rope: null,
    bounce: null,
    pointer: null,
    kiss: null,
    hands: null,
    dress: null,
    ...Object.fromEntries([...PASTIMES, ...Object.keys(GESTURES), ...COSTUMES].map((name) => [name, null])),
};
export const names = () => Object.keys(ASKED);

let later = 0;

/** Asks it for one of its tricks: where it stands, or over on an edge in the window where the trick works. False when it cannot now. */
export const ask = (name) => {
    if (gone || !el || !(name in ASKED) || state === 'away' || hand || swing || climb || grip) {
        return false;
    }
    angry = false;
    delete el.dataset.mood;
    wish = name;
    setTimeout(() => own([name]), 25000); // It found no place for it.
    if (!CALM.includes(state)) { // In the middle of something: right after it.
        clearTimeout(later);
        later = setTimeout(() => wish === name && ask(name), 300);
        return true;
    }
    content.lift();
    sunk = 0;
    tilt = 0;
    until = 0;
    const fits = ASKED[name];
    if (inView(y) && ledge && (!fits || (ledge.el && fits(ledge)))) {
        walk();
        return true;
    }
    const seen = ledges(scrollY + 80, scrollY + innerHeight - 30).filter((one) => one.right - one.left > 60 && one.el !== ledge?.el);
    const good = fits ? seen.filter(fits) : seen;
    const to = good[Math.floor(Math.random() * good.length)];
    if (!to) {
        own([name]);
        return false;
    }
    if (!inView(y)) { // Somewhere else on the page: in from the side of the window.
        ledge = null;
        face = Math.random() < 0.5 ? -1 : 1;
        x = face > 0 ? scrollX + 6 : scrollX + width() - 6;
        y = to.y - 20;
    }
    leap({ ...to, spot: clamp(x + face * between(40, 200), to.left + 20, to.right - 20) });
    return true;
};

/** It goes for good, or until it is called again. */
export const goodbye = () => {
    el.classList.add('m-gone');
    setTimeout(() => {
        gone = true;
        layer.remove();
    }, 900);
};

export const start = () => {
    prepared ??= prepare();
    if (!prepared) {
        return;
    }
    const past = prepared;
    host.farewell?.(goodbye);
    const fit = () => {
        layer.style.height = `${Math.floor(floor() + 6)}px`;
    };
    fit();
    survey(y);
    const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 50));
    setInterval(() => document.hidden || idle(() => {
        if (!gone) {
            survey(y);
            fit();
        }
    }), 6000);
    addEventListener('resize', () => {
        fit();
        x = clamp(x, scrollX + 20, scrollX + width() - 20);
    });
    addEventListener('pointermove', (event) => {
        const now = performance.now();
        const v = mouse && now > mouseAt ? Math.hypot(event.clientX - mouse.x, event.clientY - mouse.y) / Math.max(0.008, (now - mouseAt) / 1000) : 0;
        const before = now - mouseAt < 150 ? mouse?.v ?? 0 : 0; // A speed from long ago does not count.
        mouse = event.pointerType === 'mouse' ? { x: event.clientX, y: event.clientY, v: before * 0.6 + v * 0.4 } : null;
        mouseAt = now;
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
        mouse = null;
        free();
    });
    addEventListener('pointerdown', (event) => {
        if (grip) {
            return free(event);
        }
        if (!event.composedPath().includes(el)) { // What was clicked gets a glance.
            gaze = { x: event.clientX + scrollX, y: event.clientY + scrollY, until: performance.now() + 1400 };
        }
        return undefined;
    }, true);
    addEventListener('click', (event) => {
        if (performance.now() < swallow) {
            swallow = 0;
            event.preventDefault();
            event.stopPropagation();
        }
    }, true);
    addEventListener('keydown', () => free(), true);
    addEventListener('wheel', () => free(), { passive: true, capture: true });
    addEventListener('blur', () => free());
    document.addEventListener('visibilitychange', () => free());
    addEventListener('scroll', (event) => {
        if (event.target !== document) { // A box that scrolls inside the page: its edge moves with it.
            looked = 0;
            return;
        }
        const now = performance.now();
        const v = (scrollY - scrolled.y) / Math.max(0.016, (now - scrolled.at) / 1000);
        scrolled = { at: now, y: scrollY, v: now - scrolled.at < 200 ? scrolled.v * 0.5 + v * 0.5 : 0 };
    }, { passive: true, capture: true });
    document.addEventListener('selectionchange', selected);
    document.addEventListener('input', typed, true);
    el.addEventListener('pointerdown', grab);
    el.addEventListener('pointermove', drag);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('dragstart', (event) => event.preventDefault());

    if (past.back) {
        stayOut(past);
    } else {
        knock();
    }
};
