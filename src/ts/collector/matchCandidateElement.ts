import { ATTR_OFF } from '../constants'
import type { ITriggerAdapter } from '../interfaces/ITriggerAdapter'
import { candidateSelector } from './candidateSelector'

/**
 * The one click-time candidate resolver — every input path (the gate, the
 * engine's delegation, hover prefetch) routes through here so the explicit
 * vocabulary and the kit-switch bare-link fallback can never drift apart.
 * `nativeFallback` is the PHP-resolved `global_image_lightbox` state; only
 * an adapter can claim a bare link.
 */
export function matchCandidateElement(
  target: Element | null,
  nativeFallback: boolean,
  adapter?: ITriggerAdapter
): HTMLElement | null {
  // The author opted out: neither explicit vocabulary nor Elementor's
  // bare-link fallback may claim a click here.
  if (target?.closest(`[${ATTR_OFF}]`)) {
    return null
  }
  const explicit = target?.closest<HTMLElement>(candidateSelector(adapter))
  if (explicit) {
    return adapter?.refuses(explicit) ? null : explicit
  }
  if (!nativeFallback || !adapter) {
    return null
  }
  const anchor = target?.closest<HTMLElement>('a[href]')
  return anchor && adapter.claimsBareLink(anchor) ? anchor : null
}
