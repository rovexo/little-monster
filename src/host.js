// How the monster fits into a page it has never seen. The engine asks everything about its surroundings here.
import css from './monster.css';

const FOREIGN = '.monster-layer{z-index:2147483000}'; // Above whatever the page has.
const PAGE = '.monster-pointer,.monster-pointer *{cursor:none!important}'; // The only style the page itself gets.

let root = null;
let sheet = null;
let end = { at: -Infinity, y: 0 };

const styles = (target, text) => {
    try { // A constructed style sheet also works under a strict Content-Security-Policy.
        const made = new CSSStyleSheet();
        made.replaceSync(text);
        target.adoptedStyleSheets = [...target.adoptedStyleSheets, made];
        return () => {
            target.adoptedStyleSheets = [...target.adoptedStyleSheets].filter((one) => one !== made);
        };
    } catch (e) {
        const made = document.createElement('style');
        made.textContent = text;
        (target.head ?? target).append(made);
        return () => made.remove();
    }
};

export const host = {
    memory: 'little-monster',
    surface: 'body *',
    reach: 2.5,
    main: 'body',
    skip: 'iframe, [data-monster-skip]',
    film: 'video',
    breaks: 'video, img',
    pictures: true,
    cookie: null,
    lamp: null,
    shy: false,
    sneak: 0,
    mend: 20000,
    trampoline: null, // A selector: a round button that keeps to the window, such as "back to top".

    toy: () => {
        const button = host.trampoline ? document.querySelector(host.trampoline) : null;
        return button ? { frame: button, button, mark: button.querySelector('svg, img, i') } : null;
    },

    // In a shadow root of its own: the page's styles do not reach the monster, and the monster's styles do not reach the page.
    // Outside of <body>, which may belong to a framework.
    mount: (layer) => {
        root = document.createElement('little-monster');
        root.className = 'monster-root';
        root.setAttribute('aria-hidden', 'true');
        const shadow = root.attachShadow({ mode: 'open' });
        styles(shadow, css + FOREIGN);
        sheet = styles(document, PAGE);
        shadow.append(layer);
        document.documentElement.append(root);
        return layer;
    },

    unmount: () => {
        sheet?.();
        root?.remove();
        root = sheet = null;
    },

    // Some pages keep <body> as high as the window and let its content overflow: the scroll height knows better. Measured without the
    // monster's own layer, and at most every two seconds.
    bottom: () => {
        const now = performance.now();
        if (now - end.at > 2000) {
            const layer = root?.shadowRoot.querySelector('.monster-layer');
            const was = layer?.style.height;
            if (layer) {
                layer.style.height = '0';
            }
            end = { at: now, y: Math.max(document.body.getBoundingClientRect().bottom + scrollY, document.documentElement.scrollHeight) };
            if (layer) {
                layer.style.height = was;
            }
        }
        return end.y - scrollY;
    },
};
