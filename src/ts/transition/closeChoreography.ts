import { CLOSING_CLASS, TRANSITIONING_CLASS } from '../constants'
import { EASINGS } from '../core/easings'
import type { IFlightSource, IFlightTarget, ISlideData, ITransitionContext } from '../interfaces'
import { LOAD_STATE } from '../photoswipe/util/util'
import { isReducedMotion } from '../utils/isReducedMotion'
import { captureFlightSource } from './captureFlightSource'
import { createClock } from './clock'
import { findCloseSource } from './findCloseSource'
import { interpolateFlight } from './interpolateFlight'
import { paintCoverlessFade } from './paintCoverlessFade'
import { setChrome } from './setChrome'
import { slideFlies } from './slideFlies'
import { currentSlideTarget } from './slideTarget'

/**
 * Mounts the return flight when the current slide has a visual to fly:
 * videos fly their poster, images the full-size image once it has loaded.
 * The landing spot hides until the flight settles on it (it may be a
 * different clone than the one the open launched from).
 */
function mountCloseFlight(
  ctx: ITransitionContext,
  target: IFlightTarget,
  sourceEl: HTMLElement,
  closeSource: IFlightSource,
  slideData: ISlideData | undefined
): boolean {
  // A flight needs something real to paint at BOTH ends. Slide type alone was
  // never that test — a button, a text link or a dynamic-tag trigger opens an
  // image slide while owning no visual, and the photo morphed down into the
  // button on close. This is the rule the open already applies
  // (`openSource.src`), so a close now flies exactly where its own open flew.
  if (!closeSource.src || !slideFlies(slideData, sourceEl, ctx.req.adapter)) {
    return false
  }
  // The full-size image is what's on screen once it has loaded — paint the
  // flight with it so the swap is invisible. Until then a flight carrying it
  // would be empty, so the page's own picture flies; posters for videos.
  const loaded = ctx.pswp.currSlide?.content?.state === LOAD_STATE.LOADED
  const src =
    slideData?.type === 'image' && loaded ? slideData.src || closeSource.src : closeSource.src
  // The landing element's own extras, captured fresh: what fades in is what
  // the page shows once the flight is gone.
  ctx.flight.mount({ w: target.rect.w, h: target.rect.h }, { src }, closeSource.extras)
  // The open's curve run backwards: progress 0 is the slide, 1 the page.
  ctx.flight.fly(
    (progress) => interpolateFlight(closeSource, target, 1 - progress),
    ctx.opts.transition.duration,
    ctx.opts.transition.easing
  )
  if (slideData?.type === 'video') {
    // A poster hard-mounted over a PLAYING video is a visible content cut —
    // fade the cover in instead.
    ctx.flight.arrive()
  }
  ctx.hidden.hide(closeSource.element)
  return true
}

/** The close reveal: the same shared clock, run in reverse. */
export function runCloseChoreography(ctx: ITransitionContext): Promise<void> {
  const { pswp, opts, req, flight, backdrop, hidden } = ctx
  return new Promise((resolve) => {
    const finish = (): void => {
      backdrop.current?.destroy()
      backdrop.current = null
      // Out of the root before the root goes: the flight lives inside it so
      // it paints under the chrome, but it has to survive the teardown.
      flight.detach()
      pswp.destroy() // restores hidden sources
      flight.unmountLater(2)
      requestAnimationFrame(() => {
        resolve()
      })
    }
    // Straight to the teardown, with no flight to cover it. PhotoSwipe removes
    // the root a task later and a frame can paint in between (one does after a
    // key press), so the root goes blank and the source comes back first: that
    // frame shows the closed page rather than the slide over a page with a hole.
    if (isReducedMotion(opts)) {
      if (pswp.element) {
        pswp.element.classList.add(TRANSITIONING_CLASS)
        setChrome(pswp.element, 0)
      }
      hidden.restore()
      finish()
      return
    }
    const target = currentSlideTarget(pswp)
    const sourceEl = findCloseSource(pswp, req)
    const slideData = req.gallery.slides[pswp.currIndex]
    // Fresh measure: the page may have scrolled and the slide may have
    // changed; the return flight re-applies the source's current parallax.
    const closeSource = sourceEl ? captureFlightSource(sourceEl) : null
    const flies =
      target && closeSource && sourceEl
        ? mountCloseFlight(ctx, target, sourceEl, closeSource, slideData)
        : false

    // With a covering flight the container can vanish instantly — the flight
    // masks the cut. A cover-less slide (html, a video with nothing to fly)
    // fades on the shared clock instead of hard-vanishing.
    const container = pswp.element?.querySelector<HTMLElement>('.pswp__container') ?? null
    if (flies) {
      pswp.element?.classList.add(TRANSITIONING_CLASS)
    }
    // Nothing in here can be acted on once the close is running, so it stops
    // answering the pointer entirely: hovering the departing slide was still
    // offering a zoom, and a click could still land on chrome that is on its
    // way out. Covers both closes — the flight-covered one and the fade.
    pswp.element?.classList.add(CLOSING_CLASS)
    backdrop.current?.beginClose()

    const ease = EASINGS[opts.transition.easing]
    createClock(
      opts.transition.duration,
      ease,
      (eased, raw) => {
        const rt = 1 - eased
        backdrop.current?.paint(rt, true)
        if (!flies && container) {
          paintCoverlessFade(container, raw, ease)
        }
        if (pswp.element) {
          setChrome(pswp.element, rt)
        }
      },
      finish
    )
  })
}
