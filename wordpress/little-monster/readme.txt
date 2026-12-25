=== Little Monster ===
Contributors: rovexo
Tags: animation, mascot, fun, easter egg, pet
Requires at least: 6.3
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A little monster that lives on your website. It walks on your headings, swings from your boxes and steals the mouse pointer.

== Description ==

Activate the plugin, open your website, and wait a moment. A small blue monster walks in and makes itself at home.

It finds the edges of your boxes, buttons, pictures and lines of text by itself and walks on them. The letters give a little under its feet. It ties a swing to a box, climbs a rope, hangs from the first letter of a heading, reads a book, takes a nap and changes its costume. Now and then it takes hold of the mouse pointer.

Your visitors can pick it up and put it down somewhere else. Thrown out of the window, it comes back in a plane to complain.

= What it does not do =

* It does not track anybody and sends nothing anywhere. The script is part of the plugin.
* It sets no cookies. The browser's session storage remembers its costume and whether somebody threw it out.
* It does not come to the cart, the checkout or the account pages of WooCommerce.
* It does not come to visitors who asked their system for less motion, and screen readers do not notice it.
* It does not change your content. Letters it moves are put back as they were.

= Settings =

Under Settings > Little Monster you decide whether it may break pictures (they are mended after 20 seconds), on which pages it stays away, and which round button it may use as a trampoline.

= Source =

The readable source of the script is at https://github.com/rovexo/little-monster

== Installation ==

1. Install the plugin under Plugins > Add New and activate it.
2. Open your website and wait a few seconds.
3. Change what it may do under Settings > Little Monster.

== Frequently Asked Questions ==

= I do not see it =

Look at the settings of your computer or phone first: with "reduce motion" switched on, the monster stays away. It also needs a page with something to stand on. If you use a caching plugin, clear its cache.

= Does it slow my website down? =

The script loads at the end of the page and the monster comes after everything else is done. The file is about 130 KB, about 40 KB as it travels. It rests while the tab is in the background.

= Can I start its tricks myself? =

Yes: `LittleMonster.play('swing')` in your own script. The list is in the documentation on GitHub.

== Changelog ==

= 1.0.0 =
* First release.
