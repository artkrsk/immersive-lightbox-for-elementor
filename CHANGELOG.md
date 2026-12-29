# Changelog

## 1.0.14 – December 29, 2026

* fixed: closing the lightbox right after opening it no longer makes the picture vanish.
* fixed: on phones, the arrows stay at the screen edge when thumbnails sit on a side.

## 1.0.13 – December 22, 2026

* fixed: with Arts Cursor Follower, the zoom and close icon in the cursor is no longer invisible when the cursor's ring and background share the same color.

## 1.0.12 – December 1, 2026

* improved: sites built without WordPress can load the lightbox without its Elementor and WooCommerce code; the plugin claims the same links as before.

## 1.0.11 – December 1, 2026

* improved: the lightbox stylesheet shared with sites built without WordPress no longer carries WordPress admin bar rules; the plugin's own stylesheet is unchanged.

## 1.0.10 – November 30, 2026

* fixed: with the lightbox open, Tab no longer reaches the page behind it or off-screen slides, and Escape closes it even while a video is focused.
* fixed: the lightbox buttons now have translated names for screen readers, and focus returns to the clicked item after closing.
* fixed: a header at rest no longer slides out of view when the lightbox opens; a stuck header still does.

## 1.0.9 – November 24, 2026

* fixed: after an update, Elementor now clears its stored page styles and markup once, so changes to the lightbox settings and widgets show up on existing pages right away.

## 1.0.8 – November 16, 2026

* added: the lightbox now opens, closes and click-zooms at once for visitors whose system asks for reduced motion; moving between slides is unchanged. Developers can switch this off with the arts/reduced_motion/enabled filter.

## 1.0.7 – November 10, 2026

* fixed: panning around a zoomed picture now follows the pointer at the same pace on high refresh rate screens.

## 1.0.6 – November 7, 2026

* fixed: on iPhone and iPad, a faint ghost of the neighbouring slide's caption no longer shows beside the current one.

## 1.0.5 – November 2, 2026

* fixed: the page no longer narrows or shifts while the lightbox opens on themes that reserve space for the scrollbar.

## 1.0.4 – October 29, 2026

* added: a card's overlaid caption and hover tint now stay visible and travel with the picture as the lightbox opens and closes.
* fixed: opening an image no longer flashes the page background where the picture was.

## 1.0.3 – October 8, 2026

* added: the lightbox now takes over the WooCommerce product gallery, including image and video items grouped per product, and hover zoom keeps working.
* added: themes and custom integrations can now use a standalone browser build of the lightbox with a clean open and close lifecycle.
* fixed: product pages no longer show a second lightbox without its dark backdrop, and the lightbox styles no longer affect other lightboxes on the page.

## 1.0.2 – September 20, 2026

* added: active lightbox-root observation and the opening source element in lightbox events make custom widget integrations more reliable.
* improved: clicking a thumbnail no longer leaves an unnecessary keyboard-focus outline behind after navigation.
* fixed: lightbox navigation with the Left and Right Arrow keys now follows reading direction on right-to-left sites.
* fixed: opening and closing transitions now stay visually aligned with horizontally cropped media, and no longer hide a linked card’s caption, badge, or other surrounding content.

## 1.0.1 – September 11, 2026

* improved: thumbnail navigation can now show a preview from self-hosted videos without poster images, when the browser allows it.
* improved: the lightbox now prepares in idle time on pages that use it, making the first open feel faster.

## 1.0.0 – August 31, 2026

Initial release.
