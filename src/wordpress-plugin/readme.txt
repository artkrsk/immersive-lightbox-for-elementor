=== Arts Immersive Lightbox for Elementor ===
Contributors: artemsemkin
Tags: lightbox, elementor, gallery, photoswipe, video lightbox
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 8.0
Stable tag: 1.0.14
License: GPLv3
License URI: https://www.gnu.org/licenses/gpl-3.0
GitHub Plugin URI: https://github.com/artkrsk/immersive-lightbox-for-elementor/

A PhotoSwipe lightbox that replaces Elementor's native one: cinematic transitions, mousemove explore pan, video galleries, any link as a trigger.

== Description ==

Your Elementor images, galleries and videos already open in a lightbox. This plugin makes that moment the best part of the page. Activate it and the native lightbox is replaced with an immersive, PhotoSwipe-powered one: the kind of cinematic, premium feel that usually stays locked inside high-end portfolio themes, now on any Elementor site with zero setup.

= ✅ Used in Velum and Trigger themes =

Velum, my portfolio theme for architects and studios, opens its images and videos in this lightbox. Trigger, my AJAX portfolio theme, installs it during setup for the same job. [Velum's page](https://artemsemkin.com/themes/velum/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=immersive-lightbox-for-elementor) and [Trigger's page](https://artemsemkin.com/themes/trigger/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=immersive-lightbox-for-elementor) have live demos to try it.

= What you get =

* **Cinematic open and close** — the image you click travels into the lightbox and settles back exactly where it came from, however far the visitor has scrolled. The kind of detail people notice before they can say why.
* **Explore pan** — zoom into a high-resolution photo and it glides with the mouse: visitors wander across every detail just by moving the cursor, the way they'd lean closer to a print. A gift for photographers. Your work gets studied, not skimmed.
* **Any link opens the lightbox** — every Elementor URL field gains an "Open in lightbox" checkbox: buttons, icons, text links, widgets from any addon. Paste a YouTube or Vimeo link and it opens as video.
* **Drag navigation on desktop** — pull slides across with the mouse, with the same physics as a touch swipe.
* **Thumbnail navigation** — a rail of thumbnails for jumping straight to any slide.
* **Video slides** — YouTube, Vimeo and self-hosted video files, detected straight from the link. No setup.
* **Grouped galleries** — images from different widgets and sections can join one gallery.
* **Captions and counter** — the caption reads the same title and description fields as the native lightbox, so nothing needs re-entering.
* **Styled in Site Settings** — Elementor's existing Lightbox settings (colors, typography, counter) drive this lightbox, editable live in the editor.
* **Touch gestures and keyboard** — swipe, pinch zoom, arrow keys, Esc, looping galleries.

= Light by design =

* The engine loads only when a visitor opens the lightbox; until that first click the page carries just a tiny loader script.
* Zero dependencies — the engine bundles its own tuned PhotoSwipe fork and needs nothing else, not even jQuery.
* Everything ships in the free plugin. There is no Pro tier, your dashboard stays free of ads and nag screens, and nothing ever calls an external server.

= Works with =

* Elementor Free — Image, Basic Gallery, Image Carousel and every widget that opens the native lightbox. Elementor Pro widgets, including the Media Carousel's video slides, work too.
* WooCommerce — when your theme turns on WooCommerce's classic product gallery lightbox, product images and supported product videos open here instead, one gallery per product. The hover zoom stays.
* Any theme.
* Arts Cursor Follower for Elementor — adds a hover hint (magnifier, plus, or a text pill) over lightbox links.

= For developers =

The plugin fires CustomEvents (`arts-lightbox:open`, `arts-lightbox:change`, `arts-lightbox:destroy`), exposes CSS custom properties for sizing and theming, and understands a small `data-arts-lightbox-*` attribute vocabulary for captions, groups, HTML slides and opt-outs. The TypeScript source and the full contract live on GitHub: https://github.com/artkrsk/immersive-lightbox-for-elementor

== Installation ==

1. Install and activate the plugin. Elementor must be active.
2. There is no step 2 — links Elementor would open in its lightbox now open in this one, following the same rules (including the Image Lightbox switch in Site Settings).
3. To restyle it, open Site Settings → Lightbox in the Elementor editor.

== Frequently Asked Questions ==

= Does it require Elementor Pro? =

No. The free Elementor plugin is enough. If you have Pro, its gallery and carousel widgets work as well.

= Do I need to configure anything? =

No. The plugin follows Elementor's own lightbox rules: whatever would open in the native lightbox opens here instead. Widgets with "Lightbox: No" stay excluded, and the kit's Image Lightbox switch still governs plain image links.

= Does it work with YouTube and Vimeo? =

Yes. YouTube and Vimeo URLs and video files open as video slides automatically — the plugin detects them from the link itself.

= Can a button or an icon open the lightbox? =

Yes — any element with a link. Every Elementor URL control has an "Open in lightbox" checkbox: tick it and the link opens in the lightbox instead of a new page. That covers image links as well as YouTube, Vimeo and video file URLs.

= How do I change the lightbox colors and fonts? =

In the Elementor editor, open Site Settings → Lightbox. Background, UI and text colors plus caption and counter typography apply to this lightbox, with a live preview.

= Can images from different sections join one gallery? =

Yes. Widgets already grouped by Elementor's slideshow setting stay grouped, and a `data-arts-lightbox-group` attribute joins anything else across containers.

= Will it slow down my site? =

No. Nothing heavy loads up front — the engine and its styles are fetched the first time a visitor opens the lightbox, and the plugin has zero dependencies.

= Does it work with WooCommerce product galleries? =

Yes. If your theme turns on WooCommerce's classic gallery lightbox, the plugin switches that one off and opens its images here, so a product page runs one lightbox instead of two. Each product's images and enabled product videos form one gallery. Captions follow the current image when a variation changes it.

= What happens if I deactivate the plugin? =

Elementor's native lightbox returns exactly as it was, and so does WooCommerce's product gallery lightbox. The plugin claims clicks in the browser and never rewrites your content.

== Screenshots ==

1. The lightbox open on a gallery: thumbnail rail, slide counter and arrows, with video slides sitting in the same strip as the images.
2. Site Settings → Lightbox in the Elementor editor — every setting for this plugin lives inside Elementor's own panel.
3. Lightbox Transitions: a Curtain or Fade opening style, the curtain's edge shape, and how long the transition runs.
4. Lightbox Interface: the thumbnail rail and its position, captions, counter typography, backdrop opacity and slide corner radius.
5. Lightbox Behavior: gallery looping, uniting galleries on a page, zoom mode, mouse-wheel zoom, explore pan and video autoplay.
6. Every Elementor URL field gains an "Open in lightbox" checkbox — buttons, icons and text links, including YouTube and Vimeo URLs.

== Changelog ==

= 1.0.14 – December 29, 2026 =

* fixed: closing the lightbox right after opening it no longer makes the picture vanish.
* fixed: on phones, the arrows stay at the screen edge when thumbnails sit on a side.

= 1.0.13 – December 22, 2026 =

* fixed: with Arts Cursor Follower, the zoom and close icon in the cursor is no longer invisible when the cursor's ring and background share the same color.

= 1.0.12 – December 1, 2026 =

* improved: sites built without WordPress can load the lightbox without its Elementor and WooCommerce code; the plugin claims the same links as before.

= 1.0.11 – December 1, 2026 =

* improved: the lightbox stylesheet shared with sites built without WordPress no longer carries WordPress admin bar rules; the plugin's own stylesheet is unchanged.

= 1.0.10 – November 30, 2026 =

* fixed: with the lightbox open, Tab no longer reaches the page behind it or off-screen slides, and Escape closes it even while a video is focused.
* fixed: the lightbox buttons now have translated names for screen readers, and focus returns to the clicked item after closing.
* fixed: a header at rest no longer slides out of view when the lightbox opens; a stuck header still does.

= 1.0.9 – November 24, 2026 =

* fixed: after an update, Elementor now clears its stored page styles and markup once, so changes to the lightbox settings and widgets show up on existing pages right away.

= 1.0.8 – November 16, 2026 =

* added: the lightbox now opens, closes and click-zooms at once for visitors whose system asks for reduced motion; moving between slides is unchanged. Developers can switch this off with the arts/reduced_motion/enabled filter.

= 1.0.7 – November 10, 2026 =

* fixed: panning around a zoomed picture now follows the pointer at the same pace on high refresh rate screens.

= 1.0.6 – November 7, 2026 =

* fixed: on iPhone and iPad, a faint ghost of the neighbouring slide's caption no longer shows beside the current one.

= 1.0.5 – November 2, 2026 =

* fixed: the page no longer narrows or shifts while the lightbox opens on themes that reserve space for the scrollbar.

= 1.0.4 – October 29, 2026 =

* added: a card's overlaid caption and hover tint now stay visible and travel with the picture as the lightbox opens and closes.
* fixed: opening an image no longer flashes the page background where the picture was.

= 1.0.3 – October 8, 2026 =

* added: the lightbox now takes over the WooCommerce product gallery, including image and video items grouped per product, and hover zoom keeps working.
* added: themes and custom integrations can now use a standalone browser build of the lightbox with a clean open and close lifecycle.
* fixed: product pages no longer show a second lightbox without its dark backdrop, and the lightbox styles no longer affect other lightboxes on the page.

= 1.0.2 – September 20, 2026 =

* added: active lightbox-root observation and the opening source element in lightbox events make custom widget integrations more reliable.
* improved: clicking a thumbnail no longer leaves an unnecessary keyboard-focus outline behind after navigation.
* fixed: lightbox navigation with the Left and Right Arrow keys now follows reading direction on right-to-left sites.
* fixed: opening and closing transitions now stay visually aligned with horizontally cropped media, and no longer hide a linked card’s caption, badge, or other surrounding content.

= 1.0.1 – September 11, 2026 =

* improved: thumbnail navigation can now show a preview from self-hosted videos without poster images, when the browser allows it.
* improved: the lightbox now prepares in idle time on pages that use it, making the first open feel faster.

= 1.0.0 – August 31, 2026 =
Initial release.
