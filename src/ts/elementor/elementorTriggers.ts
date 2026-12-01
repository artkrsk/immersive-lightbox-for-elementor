import { ATTR_LIGHTBOX } from '../constants/attributes'
import type { ITriggerAdapter } from '../interfaces/ITriggerAdapter'
import { ELEMENTOR_ATTR_OPEN_LIGHTBOX } from './elementorAttributes'
import { isEligibleBareLink } from './isEligibleBareLink'
import { isLightboxActionHash } from './isLightboxActionHash'
import { passesElementorAnchorGuard } from './passesElementorAnchorGuard'
import { ELEMENTOR_CANDIDATE_SELECTOR, WC_ANCHOR_SELECTOR } from './selectors'

/** Woo gallery links are implicit opt-ins; downloads and Elementor "no" still win. */
function refusesWooGalleryAnchor(el: HTMLElement): boolean {
  if (!el.matches(WC_ANCHOR_SELECTOR) || el.hasAttribute(ATTR_LIGHTBOX)) {
    return false
  }
  return el.hasAttribute('download') || el.getAttribute(ELEMENTOR_ATTR_OPEN_LIGHTBOX) === 'no'
}

/** Elementor's and WooCommerce's trigger markup, as the plugin recognises it. */
export const elementorTriggers: ITriggerAdapter = {
  selector: ELEMENTOR_CANDIDATE_SELECTOR,
  refuses(el) {
    // The selector's action-hash arm is broader than what we own: a popup or
    // scroll-to action must reach Elementor's handler, not die on our
    // preventDefault. Only the lightbox action is ours.
    const href = el.getAttribute('href') ?? ''
    if (href.startsWith('#elementor-action') && !isLightboxActionHash(href)) {
      return true
    }
    if (refusesWooGalleryAnchor(el)) {
      return true
    }
    // Elementor-stamped anchors keep Elementor's own anchor guard: its
    // client rejects a stamped link that carries `download` or a non-image
    // href without the video marker, and claiming one would turn a download
    // or a plain navigation into a broken slide. Our vocabulary is exempt —
    // explicit opt-in is its own contract.
    return (
      el.hasAttribute(ELEMENTOR_ATTR_OPEN_LIGHTBOX) &&
      !el.hasAttribute(ATTR_LIGHTBOX) &&
      !passesElementorAnchorGuard(el)
    )
  },
  claimsBareLink: isEligibleBareLink,
  isDeepLink: isLightboxActionHash
}
