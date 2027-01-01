# Changelog

## 1.0.15 – January 1, 2027

* fixed: the opening picture no longer starts larger than it was on hover-zoom cards.
* fixed: the clicked picture no longer shows beside the flying copy near the screen edge.
* fixed: on right-to-left pages, the thumbnail strip follows the active slide.

## 1.0.14 – December 29, 2026

* fixed: closing the lightbox right after opening it no longer makes the picture vanish.
* fixed: on phones, the arrows stay at the screen edge when thumbnails sit on a side.

## 1.0.13 – December 22, 2026

* fixed: with Arts Cursor Follower, the zoom icon no longer blends into the cursor.

## 1.0.12 – December 1, 2026

* added: a lightbox build without Elementor and WooCommerce code, for developers.

## 1.0.11 – December 1, 2026

* improved: the lightbox build for sites without WordPress has no admin bar styles.

## 1.0.10 – November 30, 2026

* added: in Chrome on Android, the back gesture closes the lightbox.
* fixed: the Tab key no longer leaves the open lightbox for the page behind it.
* fixed: the Tab key no longer stops on the controls of off-screen videos.
* fixed: Escape closes the lightbox even while a self-hosted video is focused.
* fixed: screen readers announce the lightbox buttons and thumbnails by name.
* fixed: keyboard focus returns to the WooCommerce product image after closing.
* fixed: with Header Engine, a header at rest stays in place when the lightbox opens.

## 1.0.9 – November 24, 2026

* improved: confirmed compatibility with WordPress 7.2.
* fixed: existing pages no longer keep old lightbox styles after a plugin update.

## 1.0.8 – November 16, 2026

* added: visitors who prefer reduced motion see the lightbox open, close and zoom at once.
* added: the arts/reduced_motion/enabled filter to switch this off.

## 1.0.7 – November 10, 2026

* fixed: a zoomed picture no longer follows the pointer too fast on 120 Hz screens.

## 1.0.6 – November 7, 2026

* fixed: on iPhone and iPad, another slide's caption no longer shows as a faint ghost.

## 1.0.5 – November 2, 2026

* fixed: opening no longer shifts the page in themes that reserve space for the scrollbar.

## 1.0.4 – October 29, 2026

* added: in themes that support it, a card's caption and tint travel with the picture.
* improved: opening and closing large pictures puts less load on the browser.
* fixed: opening a picture no longer flashes the page background in its place.

## 1.0.3 – October 8, 2026

* added: the lightbox takes over WooCommerce's classic product gallery lightbox.
* added: product images and videos open as one gallery per product.
* added: a standalone browser build of the lightbox for themes and custom integrations.
* fixed: product pages no longer show a second lightbox without its dark backdrop.
* fixed: the lightbox styles no longer affect other lightboxes on the page.

## 1.0.2 – September 20, 2026

* added: artsLightbox.observeRoots() tells custom code when a lightbox opens or closes.
* added: lightbox events carry sourceElement, the element that opened the lightbox.
* fixed: a clicked thumbnail no longer keeps a focus outline when you move on by keyboard.
* fixed: on right-to-left sites, the arrow keys follow the reading direction.
* fixed: pictures cropped at the sides stay aligned as the lightbox opens and closes.
* fixed: a card's caption and badge no longer disappear while its picture is open.

## 1.0.1 – September 11, 2026

* added: the data-arts-lightbox-thumb attribute sets the thumbnail of a text link.
* improved: self-hosted videos on the page get a thumbnail even without a poster image.
* improved: the first open is faster, as the lightbox loads while the page is idle.

## 1.0.0 – August 31, 2026

Initial release.
