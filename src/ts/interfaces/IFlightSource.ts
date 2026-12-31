import type { IFlightExtra } from './IFlightExtra'
import type { IRect } from './IRect'

/**
 * The clicked element's visual state, captured geometrically: the inner
 * image's overscan and offset are measured from bounding rects, so any
 * parallax mechanism (transform, top offset, scale) is captured the same way.
 */
export interface IFlightSource {
  rect: IRect
  radius: number
  /** Inner image width as % of the frame (100 = no overscan). */
  innerWidthPct: number
  /** Inner image height as % of the frame (100 = no overscan). */
  innerHeightPct: number
  /** Inner image left offset as % of the frame width (0 = flush). */
  innerOffsetXPct: number
  /** Inner image top offset as % of the frame height (0 = flush). */
  innerOffsetYPct: number
  /** The source element's displayed image — the img's own src, or a video's
   *  poster. */
  src: string
  /** The box the flight stands in for, so it is the one that gets hidden (once
   *  the open's flight has painted, and under the close flight). `rect` is
   *  what shows of it. Chrome around it (a caption, a counter) inside the
   *  same clicked element stays on the page, unless it rides the flight. */
  element: HTMLElement
  /** Marked descendants of the clicked element that ride the flight; empty
   *  when nothing is marked. */
  extras: IFlightExtra[]
}
