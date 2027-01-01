=== Arts Immersive Lightbox for Elementor ===
Contributors: artemsemkin
Tags: lightbox, elementor, gallery, photoswipe, video lightbox
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 8.0
Stable tag: 1.0.15
License: GPLv3
License URI: https://www.gnu.org/licenses/gpl-3.0
GitHub Plugin URI: https://github.com/artkrsk/immersive-lightbox-for-elementor/

A PhotoSwipe lightbox that replaces Elementor's native one: cinematic transitions, mousemove explore pan, video galleries, any link as a trigger.

== Description ==

Your Elementor images, galleries and videos already open in a lightbox. This plugin makes that moment the best part of the page. Activate it and the native lightbox is replaced with an immersive, PhotoSwipe-powered one: the kind of cinematic, premium feel that usually stays locked inside high-end portfolio themes, now on any Elementor site with zero setup.

= ✅ Used in these themes =

These portfolio themes open their images and videos in this lightbox. Each has a live demo:

* **[Velum](https://artemsemkin.com/themes/velum/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=immersive-lightbox-for-elementor)**: for architects and interior designers
* **[Trigger](https://artemsemkin.com/themes/trigger/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=immersive-lightbox-for-elementor)**: for photographers and filmmakers
* **[Asli](https://artemsemkin.com/themes/asli/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=immersive-lightbox-for-elementor)**: for photographers and creative studios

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

= 1.0.15 – January 1, 2027 =

* fixed: the opening picture no longer starts larger than it was on hover-zoom cards.
* fixed: the clicked picture no longer shows beside the flying copy near the screen edge.
* fixed: on right-to-left pages, the thumbnail strip follows the active slide.

= 1.0.14 – December 29, 2026 =

* fixed: closing the lightbox right after opening it no longer makes the picture vanish.
* fixed: on phones, the arrows stay at the screen edge when thumbnails sit on a side.

= 1.0.13 – December 22, 2026 =

* fixed: with Arts Cursor Follower, the zoom icon no longer blends into the cursor.

= 1.0.12 – December 1, 2026 =

* added: a lightbox build without Elementor and WooCommerce code, for developers.

= 1.0.11 – December 1, 2026 =

* improved: the lightbox build for sites without WordPress has no admin bar styles.

= 1.0.10 – November 30, 2026 =

* added: in Chrome on Android, the back gesture closes the lightbox.
* fixed: the Tab key no longer leaves the open lightbox for the page behind it.
* fixed: the Tab key no longer stops on the controls of off-screen videos.
* fixed: Escape closes the lightbox even while a self-hosted video is focused.
* fixed: screen readers announce the lightbox buttons and thumbnails by name.
* fixed: keyboard focus returns to the WooCommerce product image after closing.
* fixed: with Header Engine, a header at rest stays in place when the lightbox opens.

= 1.0.9 – November 24, 2026 =

* improved: confirmed compatibility with WordPress 7.2.
* fixed: existing pages no longer keep old lightbox styles after a plugin update.

= 1.0.8 – November 16, 2026 =

* added: visitors who prefer reduced motion see the lightbox open, close and zoom at once.
* added: the arts/reduced_motion/enabled filter to switch this off.

= 1.0.7 – November 10, 2026 =

* fixed: a zoomed picture no longer follows the pointer too fast on 120 Hz screens.

= 1.0.6 – November 7, 2026 =

* fixed: on iPhone and iPad, another slide's caption no longer shows as a faint ghost.

= 1.0.5 – November 2, 2026 =

* fixed: opening no longer shifts the page in themes that reserve space for the scrollbar.

= 1.0.4 – October 29, 2026 =

* added: in themes that support it, a card's caption and tint travel with the picture.
* improved: opening and closing large pictures puts less load on the browser.
* fixed: opening a picture no longer flashes the page background in its place.

= 1.0.3 – October 8, 2026 =

* added: the lightbox takes over WooCommerce's classic product gallery lightbox.
* added: product images and videos open as one gallery per product.
* added: a standalone browser build of the lightbox for themes and custom integrations.
* fixed: product pages no longer show a second lightbox without its dark backdrop.
* fixed: the lightbox styles no longer affect other lightboxes on the page.

= 1.0.2 – September 20, 2026 =

* added: artsLightbox.observeRoots() tells custom code when a lightbox opens or closes.
* added: lightbox events carry sourceElement, the element that opened the lightbox.
* fixed: a clicked thumbnail no longer keeps a focus outline when you move on by keyboard.
* fixed: on right-to-left sites, the arrow keys follow the reading direction.
* fixed: pictures cropped at the sides stay aligned as the lightbox opens and closes.
* fixed: a card's caption and badge no longer disappear while its picture is open.

= 1.0.1 – September 11, 2026 =

* added: the data-arts-lightbox-thumb attribute sets the thumbnail of a text link.
* improved: self-hosted videos on the page get a thumbnail even without a poster image.
* improved: the first open is faster, as the lightbox loads while the page is idle.

= 1.0.0 – August 31, 2026 =
Initial release.
