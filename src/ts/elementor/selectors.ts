import { ELEMENTOR_ATTR_LIGHTBOX_JSON, ELEMENTOR_ATTR_OPEN_LIGHTBOX } from './elementorAttributes'

/** Stamped by PHP on a WooCommerce gallery root the plugin has taken over. */
const WC_GALLERY_CLASS = 'arts-lightbox-wc-gallery'

/** WooCommerce owns the DOM shape; PHP only marks a gallery we take over. */
export const WC_GALLERY_SELECTOR = `.${WC_GALLERY_CLASS}`
export const WC_ANCHOR_SELECTOR = `${WC_GALLERY_SELECTOR} .woocommerce-product-gallery__image a[href]`

/**
 * The plugin's arms of the candidate selector, after the core's own.
 * Elementor's Video widget rides its own arm, its trigger being a poster div
 * with the payload in an attribute.
 *
 * The Elementor arm matches only the explicit "yes" its PHP always stamps on
 * its own widgets' eligible links — "no" and unstamped links fall through
 * (the kit-switch bare-link fallback is a predicate, not a selector).
 *
 * The action-hash arm is deliberately broad — only `elementor-action`
 * survives the href's percent-encoding — so the adapter's `refuses` releases
 * non-lightbox actions (popups, scroll-to) to Elementor's own handler.
 */
export const ELEMENTOR_CANDIDATE_SELECTOR =
  `a[${ELEMENTOR_ATTR_OPEN_LIGHTBOX}="yes"], [${ELEMENTOR_ATTR_LIGHTBOX_JSON}], ` +
  `a[href^="#elementor-action"], ${WC_ANCHOR_SELECTOR}`
