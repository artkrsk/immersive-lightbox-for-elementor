import type { TEasingName } from '../types'
import type { TFlightMedia } from '../types/TFlightMedia'
import type { IFlightBox } from './IFlightBox'
import type { IFlightExtra } from './IFlightExtra'
import type { IFlightFrame } from './IFlightFrame'

/**
 * The promoted element that travels above the curtain: a fixed-position box
 * the size of the landing rect, clipped, carrying one img. It is rastered
 * ONCE — nothing about it changes size — and the compositor moves it: the
 * flight is keyframes on the outer and inner transforms, plus a radius track
 * of its own on the main thread, driven beside the JS clock with the same
 * duration and curve.
 *
 * It mounts inside the pswp root, between the slides and the controls, so the
 * travelling image passes under the chrome rather than over it.
 *
 * Extras ride inside it: a veil is a tint layer over the picture that
 * inherits the box's motion, a caption is a clone that keeps its screen size
 * at its corner. Both fade on the same clock, out on the open and back in on
 * the close, so what the page overlays on the picture never cuts.
 */
export interface IFlightLayer {
  /** Replaces any flight still up. The returned element names this one for `leave`. */
  mount(box: IFlightBox, media: TFlightMedia, extras?: readonly IFlightExtra[]): HTMLElement
  /**
   * Run the flight: `frameAt` is sampled over eased progress 0..1 and the
   * result handed to the compositor. Replaces any flight in progress.
   */
  fly(frameAt: (progress: number) => IFlightFrame, duration: number, easing: TEasingName): void
  /** Re-sample a flight in progress for a landing rect that moved; the
   *  animation keeps its time, only its keyframes change. */
  retarget(frameAt: (progress: number) => IFlightFrame): void
  /**
   * Whether `mounted` has shown its picture: true once the picture is decoded
   * and a frame has painted it, false when that cannot be told (a picture that
   * failed, no `decode()`) or another flight has replaced `mounted` meanwhile.
   */
  painted(mounted: HTMLElement | null): Promise<boolean>
  /** Fade IN from transparent right after mount — the close cover for a
   *  playing video dissolves over it instead of hard-swapping. */
  arrive(): void
  /** Fade out and unmount when the fade finishes, unless another flight has
   *  replaced `mounted`. Open hand-off only — the close needs its cover to
   *  disappear outright, see `unmountLater`. */
  leave(mounted: HTMLElement | null): void
  /** Move to `body`, for the frames that have to outlive the root's teardown. */
  detach(): void
  unmount(): void
  /** Unmount after N painted frames, so the close flight outlives the root's
   *  teardown; aborts if the layer was remounted meanwhile. */
  unmountLater(frames: number): void
}
