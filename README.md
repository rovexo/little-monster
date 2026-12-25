# Little Monster

A pet for your website. It walks on your headings, ties a swing to your boxes, breaks a picture now and then and steals the mouse pointer.

![A picture gives way under the little monster, and the page's own source shows in the hole](media/break.gif)

**[Try it](https://www.cbx-configurator.com/en/little-monster)** · **[How it works](https://www.cbx-configurator.com/en/little-monster/how-it-works)**

It finds its way around by itself: every bordered box, button, picture and line of text on the page is something to walk on. The letters give a little under its feet. Pick it up, drop it, throw it out of the window. It comes back, in a plane.

- No dependencies, 40 KB compressed
- Lives in a shadow root: your styles do not reach it, its styles do not reach your page
- Works under a strict Content-Security-Policy, and next to React and other frameworks
- Sends nothing anywhere and sets no cookies
- Stays away from people who prefer reduced motion

## Give it a home

| | |
|---|---|
| WordPress | [Plugin](https://www.cbx-configurator.com/en/little-monster/wordpress) |
| Joomla 5 and 6 | [Plugin](https://www.cbx-configurator.com/en/little-monster/joomla) |
| Chrome, Edge, Brave | [Extension](https://www.cbx-configurator.com/en/little-monster/chrome) for the page you are looking at |
| Your bookmarks bar | [Bookmarklet](https://www.cbx-configurator.com/en/little-monster/any-website#bookmark) |
| Anything else | One line, below |

```html
<script src="https://cdn.jsdelivr.net/gh/rovexo/little-monster@1/dist/little-monster.min.js" data-auto defer></script>
```

## Options

As `data-` attributes of the script tag, or as an object for `LittleMonster.start({ … })`:

| Option | Default | |
|---|---|---|
| `breaks` | `video, img` | What can give way under it. `false`: nothing |
| `mend` | `20000` | Milliseconds until it is put right |
| `shy` | `false` | Waits for the second page of a visit |
| `trampoline` | | Selector of a round button that keeps to the window |
| `except` | | Selector; it stays away from pages that have such an element |
| `skip` | `iframe, [data-monster-skip]` | Selector of parts it never stands on |
| `force` | `false` | Comes also with reduced motion. Only after a click of the person's own, please |

```js
LittleMonster.start();
LittleMonster.play('swing');
LittleMonster.tricks;  // everything it can do
LittleMonster.stop();
```

## Development

```sh
npm install
npm run build     # dist/, and the copies in the WordPress, Joomla and Chrome folders
npm test          # needs Chrome; the extension test needs: npx playwright install chromium
npm run package   # packages/: what people install
```

Everything about the page it lives on is in [`src/host.js`](src/host.js). The rest of `src/` is developed on our own website, where the monster first moved in, and is copied here from there. Pull requests are welcome all the same: we carry them over.

## Licence

MIT. The WordPress and Joomla plugins around it are GPL-2.0-or-later, as those platforms ask.

Made by the people behind [CBX](https://www.cbx-configurator.com/en), a product configurator for things that are built to order.
