import type { TSlideType } from '../types/TSlideType'
import type { IAdapterSource } from './IAdapterSource'
import type { ITriggerAdapter } from './ITriggerAdapter'

/**
 * Everything else the engine asks a host about its markup. Each hook sits
 * below the `data-arts-lightbox*` vocabulary it extends: ours wins, except
 * that a `readSource` payload outranks our type attribute, and our width and
 * height too when it declares its own.
 */
export interface ILightboxAdapter extends ITriggerAdapter {
  readSource(el: HTMLElement): IAdapterSource
  /** The caption tier between ours and `figcaption`. */
  caption(
    el: HTMLElement,
    img: HTMLImageElement | null,
    video: HTMLVideoElement | null
  ): string | undefined
  /** The description tier after ours. */
  description(el: HTMLElement): string | undefined
  /** The type the context implies when the trigger names none. */
  impliedType(el: HTMLElement, video: HTMLVideoElement | null): TSlideType | null
  /** The group id below ours. */
  groupId(el: HTMLElement): string | null
  /** The container that buckets an ungrouped trigger instead of its parent. */
  bucket(el: HTMLElement): Element | null
  /** The element a deep link in `location.hash` opens on load. */
  findDeepLink(hash: string): HTMLElement | null
  /** Something the host paints over the trigger, so no flight launches or lands there. */
  coversSource(el: HTMLElement): boolean
  /** Pixels a bar of the host's takes from the top of the viewport, read per call. */
  topInset(): number
}
