// The cookie on the cookie settings button: near it, the monster climbs on, takes the cookie off the button
// (the button's empty circle is left), holds it up for the visitor to see, runs off with it and eats it somewhere else, bite by bite.
// The button keeps working; on the next page the cookie is back.
const BITES = [[19, 5], [22, 14], [12, 21], [4, 13], [11, 10]]; // Where it bites, in the cookie's 24 × 24, last the middle.

import { host } from './host';

let taken = false;
let eaten = 0;
let prop = null; // The cookie in its hands: an SVG group inside the monster, between its body and its arms.
let mask = null;
let arm = null; // The arm that is drawn behind the body, brought in front while it holds the cookie.
let armHome = null;
let ink = 'currentColor'; // Outline and crumbs: the button's text colour.
let dough = 'transparent'; // Inside of the cookie: the button's background.

const NS = 'http://www.w3.org/2000/svg';

export const button = () => (host.cookie ? document.querySelector(host.cookie) : null);

/** Where its feet go on the button: page coordinates of the top of the circle. Null when there is no button or no cookie on it. */
export const place = () => {
    const one = button();
    if (!one || taken || getComputedStyle(one).display === 'none') {
        return null;
    }
    const box = one.getBoundingClientRect();
    return box.width ? { x: box.left + box.width / 2 + scrollX, y: box.top + 3 + scrollY } : null;
};

/**
 * Takes the cookie off the button into both hands: a cookie drawn from the icon's own outline, in the button's colours. It appears in its hands
 * at the moment they close on it (`lift` ms), and the icon on the button goes at the same moment (the empty circle stays).
 */
export const grab = (monster, lift) => {
    const icon = button()?.querySelector('svg');
    const body = monster.querySelector('.m-body');
    if (!icon || !body) {
        return false;
    }
    taken = true;
    const outline = [...icon.querySelectorAll('path')].map((one) => one.getAttribute('d')).join(' ');
    const look = getComputedStyle(button()); // The button's own colours: the cookie in its hands is the one from the button.
    ink = look.color;
    dough = look.backgroundColor;
    const id = `m-bites-${Math.floor(Math.random() * 1e9)}`;
    prop = document.createElementNS(NS, 'g');
    prop.setAttribute('class', 'm-cookie');
    prop.innerHTML = `<svg x="21" y="35" width="22" height="22" viewBox="0 0 24 24" overflow="visible"><mask id="${id}" maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><rect x="-6" y="-6" width="36" height="36" fill="#fff"/></mask><g mask="url(#${id})"><path d="${outline}" fill="${dough}" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
    mask = prop.querySelector('mask');
    arm = body.querySelector('.m-arm-a');
    armHome = arm?.nextSibling ?? null;
    const front = body.querySelector('.m-arm-b');
    body.insertBefore(prop, front);
    if (arm) {
        body.insertBefore(arm, front);
    }
    setTimeout(() => {
        icon.style.transition = 'opacity .08s';
        icon.style.opacity = '0';
    }, lift);
    return true;
};

/** One bite more of the cookie in its hands, with crumbs. True while some is left; the last bite takes it away. */
export const bite = (layer) => {
    if (!prop) {
        return false;
    }
    eaten += 1;
    const [bx, by] = BITES[eaten - 1];
    const gap = document.createElementNS(NS, 'circle');
    gap.setAttribute('cx', bx);
    gap.setAttribute('cy', by);
    gap.setAttribute('r', eaten === BITES.length ? 30 : 5.5);
    gap.setAttribute('fill', '#000');
    mask.append(gap);
    const box = prop.getBoundingClientRect();
    for (let n = 0; n < 7; n += 1) {
        const crumb = document.createElement('i');
        crumb.className = 'monster-crumb';
        crumb.style.background = dough;
        crumb.style.borderColor = ink;
        crumb.style.left = `${box.left + scrollX + (bx * box.width) / 24}px`;
        crumb.style.top = `${box.top + scrollY + (by * box.height) / 24}px`;
        layer.append(crumb);
        const dx = (Math.random() - 0.5) * 50;
        crumb.animate([{ transform: 'translate(0, 0) rotate(0)', opacity: 1 }, { transform: `translate(${dx}px, ${-12 - Math.random() * 14}px) rotate(90deg)`, opacity: 1, offset: 0.3 },
            { transform: `translate(${dx * 1.5}px, ${30 + Math.random() * 20}px) rotate(220deg)`, opacity: 0 }], { duration: 800 + Math.random() * 400, easing: 'ease-in' }).onfinish = () => crumb.remove();
    }
    if (eaten < BITES.length) {
        return true;
    }
    prop.remove();
    prop = null;
    if (arm?.parentNode) { // The arm back behind the body.
        arm.parentNode.insertBefore(arm, armHome);
    }
    return false;
};

/** Still holding it (from the button to the place where it eats it). */
export const held = () => prop !== null;

export const BITE_COUNT = BITES.length;
