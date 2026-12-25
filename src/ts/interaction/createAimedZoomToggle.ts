import { power2InOut } from '../core/power2InOut'
import type { IOptions } from '../interfaces'
import type PhotoSwipe from '../photoswipe/photoswipe'
import { createClock } from '../transition/clock'
import { isReducedMotion } from '../utils/isReducedMotion'
import { canSlideZoom } from './canSlideZoom'
import { mapPointerToPan } from './mapPointerToPan'

const FIT_EPSILON = 0.001
const AIMED_ZOOM_MS = 350
const AIMED_ZOOM_EASE = power2InOut

/**
 * Click-toggle between fit and the model's zoomed level on our own clock,
 * with the pan continuously aimed at the live mouse each frame — landing
 * exactly where the pointer is, so the following mousemove is seamless. (At
 * fit the pan range is degenerate, so the same mapping centers
 * automatically.) The zoomed level is wherever a click lands: fill under the
 * fill model (the slide opened there), the click level under the fit model
 * — `max(initial, secondary)`, the same reading canSlideZoom takes.
 */
export function createAimedZoomToggle(
  pswp: PhotoSwipe,
  opts: IOptions,
  pointer01: { x: number; y: number },
  onStart: () => void
): { toggle(): void; cancel(): void; active(): boolean } {
  let clock: { cancel(): void } | null = null

  const toggle = (): void => {
    const slide = pswp.currSlide
    if (!slide || clock) {
      return
    }
    // A guessed box's range is a placeholder about to be replaced, and a
    // collapsed one has nowhere to go — neither is worth animating toward.
    if (!canSlideZoom(slide)) {
      return
    }
    const { fit, initial, secondary } = slide.zoomLevels
    if (typeof fit !== 'number' || typeof initial !== 'number' || typeof secondary !== 'number') {
      return
    }
    const from = slide.currZoomLevel
    const dest = from > fit + FIT_EPSILON ? fit : Math.max(initial, secondary)
    onStart()
    // Announce the destination first, as the fork's zoomTo does: the zoom cursor
    // reads it to flip on the click rather than on the last frame.
    pswp.dispatch('beforeZoomTo', {
      destZoomLevel: dest,
      centerPoint: undefined,
      transitionDuration: AIMED_ZOOM_MS
    })
    const paint = (eased: number): void => {
      const s = pswp.currSlide
      if (!s) {
        return
      }
      s.setZoomLevel(from + (dest - from) * eased)
      const aimed = mapPointerToPan(pointer01, s.bounds)
      s.pan.x = aimed.x
      s.pan.y = aimed.y
      s.applyCurrentZoomPan()
    }
    // Lands on the pointer at once; the clock never starts, so `active()` stays false.
    if (isReducedMotion(opts)) {
      paint(1)
      return
    }
    clock = createClock(AIMED_ZOOM_MS, AIMED_ZOOM_EASE, paint, () => {
      clock = null
    })
  }

  return {
    toggle,
    cancel: () => {
      clock?.cancel()
      clock = null
    },
    active: () => clock !== null
  }
}
