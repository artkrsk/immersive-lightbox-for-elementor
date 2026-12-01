import { ATTR_LIGHTBOX } from '../constants/attributes'
import type { ILightboxAdapter } from '../interfaces/ILightboxAdapter'
import { decodeActionHash } from './decodeActionHash'
import {
  ELEMENTOR_ATTR_DESCRIPTION,
  ELEMENTOR_ATTR_LIGHTBOX_VIDEO,
  ELEMENTOR_ATTR_SLIDESHOW,
  ELEMENTOR_ATTR_TITLE
} from './elementorAttributes'
import { elementorTriggers } from './elementorTriggers'
import { findDeepLink } from './findDeepLink'
import { measureAdminBarOffset } from './measureAdminBarOffset'
import { resolveElementorSource } from './resolveElementorSource'
import { WC_GALLERY_SELECTOR } from './selectors'

// An action-hash trigger carries its slideshow id inside the payload.
function hashGroupId(el: HTMLElement): string | null {
  const slideshow = decodeActionHash(el.getAttribute('href') ?? '')?.slideshow
  return typeof slideshow === 'string' && slideshow ? slideshow : null
}

// WooCommerce updates data-caption in place when a variation replaces the
// image. Read it at open time rather than freezing the attachment caption
// into an anchor attribute. A detached template decodes markup to text
// without inserting author content into the page.
function wooCaption(
  el: HTMLElement,
  img: HTMLImageElement | null,
  video: HTMLVideoElement | null
): string | undefined {
  if (!el.closest(WC_GALLERY_SELECTOR)) {
    return undefined
  }
  const raw = (img ?? video)?.getAttribute('data-caption')
  if (!raw) {
    return undefined
  }
  const template = el.ownerDocument.createElement('template')
  template.innerHTML = raw
  return template.content.textContent?.trim() || undefined
}

/** The plugin's adapter: Elementor's and WooCommerce's markup, read the way the plugin always has. */
export const elementorAdapter: ILightboxAdapter = {
  ...elementorTriggers,
  // An action-hash href is a payload carrier, never a source itself; the
  // Pro Media Carousel video marker outranks the href outright — that href
  // is only the poster — unless our own vocabulary claimed the element.
  // Elementor's structured payloads are consulted only when the href yields
  // nothing: ours always wins, enforced structurally rather than by
  // attribute priority.
  readSource(el) {
    const href = el.getAttribute('href') ?? ''
    const hrefSrc = href.startsWith('#elementor-action') ? '' : href
    const hrefIsPoster =
      !el.hasAttribute(ATTR_LIGHTBOX) && el.hasAttribute(ELEMENTOR_ATTR_LIGHTBOX_VIDEO)
    const payload = !hrefSrc || hrefIsPoster ? resolveElementorSource(el) : null
    return { hrefSrc, hrefIsPoster, payload }
  },
  // Elementor resolves its lightbox_title_src kit setting server-side into
  // its title attribute, so reading it inherits that setting for free.
  caption(el, img, video) {
    return wooCaption(el, img, video) || el.getAttribute(ELEMENTOR_ATTR_TITLE)?.trim() || undefined
  },
  description(el) {
    return el.getAttribute(ELEMENTOR_ATTR_DESCRIPTION)?.trim() || undefined
  },
  // A wrapped <video> in a WooCommerce gallery is a video, whatever its URL.
  impliedType(el, video) {
    return video && el.closest(WC_GALLERY_SELECTOR) ? 'video' : null
  },
  // Below our own group attribute: the slideshow id Elementor stamps per
  // widget, on the trigger or an ancestor, then the action hash's own.
  groupId(el) {
    return (
      el.getAttribute(ELEMENTOR_ATTR_SLIDESHOW) ??
      el.closest(`[${ELEMENTOR_ATTR_SLIDESHOW}]`)?.getAttribute(ELEMENTOR_ATTR_SLIDESHOW) ??
      hashGroupId(el)
    )
  },
  bucket(el) {
    return el.closest(WC_GALLERY_SELECTOR)
  },
  findDeepLink,
  // jquery.zoom appends `img.zoomImg` beside the anchor and fades its opacity
  // inline: while it shows, its magnified crop covers the trigger.
  coversSource(el) {
    const zoom = el.closest('.woocommerce-product-gallery__image')?.querySelector('img.zoomImg')
    if (!zoom) {
      return false
    }
    return Number.parseFloat(getComputedStyle(zoom).opacity) > 0
  },
  topInset: measureAdminBarOffset
}
