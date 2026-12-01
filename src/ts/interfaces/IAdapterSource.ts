import type { IAdapterPayload } from './IAdapterPayload'

/** A trigger's source as its host reads it. */
export interface IAdapterSource {
  /** The href, or '' when it only carries a payload. */
  hrefSrc: string
  /** The href is the poster of the payload's video, not a source. */
  hrefIsPoster: boolean
  /** Consulted when the href yields nothing, or outranks it outright. */
  payload: IAdapterPayload | null
}
