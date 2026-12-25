import type PhotoSwipe from '../photoswipe/photoswipe'

/**
 * The initial pan seeded from the opening click, read by the fork's
 * zoomAndPanToInitial. Cleared when the user takes over (a mousemove over a
 * zoomed slide, or the click zoom toggle) and on `change` — which the fork's
 * init() itself dispatches right after building the first slide, so later
 * re-inits no longer see it.
 */
export function createSeedPan(
  pswp: PhotoSwipe,
  pointer01: { x: number; y: number }
): { clear(): void } {
  const options = pswp.options as typeof pswp.options & {
    artsSeedPan?: { x: number; y: number }
  }
  const clear = (): void => {
    if (options.artsSeedPan) {
      Reflect.deleteProperty(options, 'artsSeedPan')
    }
  }
  options.artsSeedPan = { ...pointer01 }
  pswp.on('change', clear)
  return { clear }
}
