import type { IFlightSource, IRect } from '../interfaces'
import { isTagElement } from '../utils/isTagElement'
import { captureFlightExtras } from './captureFlightExtras'
import { measureFlightAxis } from './measureFlightAxis'

const CLIPS = /hidden|clip|scroll|auto/

/** Nearest clipping ancestor from `walkStart` up to and including
 *  `sourceEl` — the box the user actually SEES. */
function findClipBox(walkStart: HTMLElement, sourceEl: HTMLElement): HTMLElement | null {
  let el: HTMLElement | null = walkStart
  while (el) {
    if (CLIPS.test(getComputedStyle(el).overflow)) {
      return el
    }
    if (el === sourceEl) {
      return null
    }
    el = el.parentElement
  }
  return null
}

/**
 * What shows of the frame. Every further box that clips, between the frame and
 * the clicked element, cuts it down: a wrapper that shrinks on hover around a
 * frame that grows shows less of the picture than the frame's own box, and a
 * flight launched on that box would start larger than the picture was. The
 * rounding the user sees is that of the box whose edges remain.
 */
function visibleFrame(
  frame: HTMLElement,
  sourceEl: HTMLElement,
  radius: number
): { rect: IRect; radius: number } {
  const own = frame.getBoundingClientRect()
  let rounding = radius
  let left = own.left
  let top = own.top
  let right = own.left + own.width
  let bottom = own.top + own.height
  let el: HTMLElement | null = frame
  while (el && el !== sourceEl) {
    el = el.parentElement
    if (!el) {
      break
    }
    const style = getComputedStyle(el)
    // An inline box cannot clip, and its rect is a line box.
    if (style.display === 'inline' || !CLIPS.test(style.overflow)) {
      continue
    }
    const box = el.getBoundingClientRect()
    const boxRight = box.left + box.width
    const boxBottom = box.top + box.height
    // A box that misses the frame altogether clips nothing the user clicked.
    if (
      Math.min(right, boxRight) <= Math.max(left, box.left) ||
      Math.min(bottom, boxBottom) <= Math.max(top, box.top)
    ) {
      continue
    }
    if (box.left >= left && box.top >= top && boxRight <= right && boxBottom <= bottom) {
      rounding = Number.parseFloat(style.borderRadius) || 0
    }
    left = Math.max(left, box.left)
    top = Math.max(top, box.top)
    right = Math.min(right, boxRight)
    bottom = Math.min(bottom, boxBottom)
  }
  return { rect: { x: left, y: top, w: right - left, h: bottom - top }, radius: rounding }
}

/** The flight is always an img, so it needs an IMAGE source: the img's own src, or a
 *  video's poster (a video file URL is not a portable <img> source). */
function mediaSrc(img: HTMLImageElement | HTMLVideoElement | null): string {
  if (isTagElement(img, 'video')) {
    return img.poster || img.getAttribute('poster') || ''
  }
  return img?.currentSrc || img?.getAttribute('src') || ''
}

/** The inner media's geometry relative to the frame — parallax measured as
 *  rects, so any mechanism (transform, translate/scale properties, inline
 *  styles) is captured identically. */
function measureInner(
  img: HTMLElement | null,
  frame: IRect
): {
  innerWidthPct: number
  innerHeightPct: number
  innerOffsetXPct: number
  innerOffsetYPct: number
} {
  if (!img) {
    return { innerWidthPct: 100, innerHeightPct: 100, innerOffsetXPct: 0, innerOffsetYPct: 0 }
  }
  const imgRect = img.getBoundingClientRect()
  const [innerWidthPct, innerOffsetXPct] = measureFlightAxis(
    imgRect.left,
    imgRect.width,
    frame.x,
    frame.w
  )
  const [innerHeightPct, innerOffsetYPct] = measureFlightAxis(
    imgRect.top,
    imgRect.height,
    frame.y,
    frame.h
  )
  return { innerWidthPct, innerHeightPct, innerOffsetXPct, innerOffsetYPct }
}

/**
 * Captures the clicked element's visual state for the flight.
 *
 * The measured frame is the box the user actually SEES: the nearest
 * ancestor of the inner img (up to and including the clicked element) that
 * clips — real-world markup often carries the radius+overflow on an
 * intermediate frame (a parallax wrapper's `.arts-parallax__frame`, say),
 * not on the anchor — cut down to what the clipping boxes above it leave.
 * Without a clipping ancestor, the visible rounding is the img's own (plain
 * grids) or the clicked element's.
 */
export function captureFlightSource(sourceEl: HTMLElement): IFlightSource {
  const img = sourceEl.querySelector('img, video') as HTMLImageElement | HTMLVideoElement | null

  let frame: HTMLElement = sourceEl
  let radius = Number.parseFloat(getComputedStyle(sourceEl).borderRadius) || 0

  const walkStart = img?.parentElement ?? null
  if (walkStart) {
    const clipBox = findClipBox(walkStart, sourceEl)
    if (clipBox) {
      frame = clipBox
      radius = Number.parseFloat(getComputedStyle(clipBox).borderRadius) || 0
    } else if (!radius && img) {
      // Nothing clips and the clicked element is square — the visible
      // rounding, if any, is the img's own.
      radius = Number.parseFloat(getComputedStyle(img).borderRadius) || 0
    }
  }

  // An inline frame cannot clip, and its rect is a text LINE BOX — plain WP
  // content (<p><a><img>) measures the anchor as a ~20px sliver at the
  // baseline with the image floating far above it, so the flight would
  // launch from a collapsed strip. The box the user actually sees is the
  // media's own.
  if (img && getComputedStyle(frame).display === 'inline') {
    frame = img
  }

  const visible = visibleFrame(frame, sourceEl, radius)
  return {
    rect: visible.rect,
    radius: visible.radius,
    src: mediaSrc(img),
    element: frame,
    ...measureInner(img, visible.rect),
    extras: captureFlightExtras(sourceEl, visible.rect)
  }
}
