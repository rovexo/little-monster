// The public face: window.LittleMonster.
import { host } from './host';
import * as monster from './monster';

const SETTINGS = ['skip', 'breaks', 'film', 'trampoline', 'cookie', 'lamp', 'shy', 'sneak', 'mend', 'reach', 'surface', 'main'];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let running = false;

const LittleMonster = {
    version: __VERSION__,

    /**
     * Lets it loose. `options`: the settings of host.js, `except` (a selector: on a page that has it, the monster stays away) and
     * `force` (also for people who asked their system for less motion: only after a click of their own).
     */
    start(options = {}) {
        if (running || !document.body || (calm() && !options.force) || (options.except && document.querySelector(options.except))) {
            return false;
        }
        for (const name of SETTINGS) {
            if (name in options) {
                host[name] = options[name];
            }
        }
        if (options.breaks === false) {
            host.breaks = '.monster-breaks-nothing';
        }
        running = true;
        monster.start();
        return true;
    },

    /** One of `tricks`. False when it cannot at the moment. */
    play(trick) {
        return running && monster.ask(trick);
    },

    /** Sends it home until the page is loaded again. */
    stop() {
        if (running) {
            monster.goodbye();
            setTimeout(() => host.unmount(), 1000);
        }
    },

    get tricks() {
        return monster.names();
    },

    get running() {
        return running;
    },
};

if (!window.LittleMonster) {
    window.LittleMonster = LittleMonster;
    // <script src="little-monster.min.js" data-auto>: starts by itself once the page is done.
    const own = document.currentScript;
    if (own?.hasAttribute('data-auto')) {
        const options = {};
        for (const [name, value] of Object.entries(own.dataset)) {
            if (SETTINGS.includes(name) || name === 'except') {
                options[name] = value === 'false' ? false : value === 'true' ? true : /^\d+(\.\d+)?$/.test(value) ? Number(value) : value;
            }
        }
        const come = () => setTimeout(() => LittleMonster.start(options), 1500);
        if (document.readyState === 'complete') {
            come();
        } else {
            addEventListener('load', come, { once: true });
        }
    }
}
