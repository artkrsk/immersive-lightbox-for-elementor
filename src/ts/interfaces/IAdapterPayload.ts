import type { TSlideType } from '../types/TSlideType'

/** A host's structured lightbox payload, parsed rather than re-derived. */
export interface IAdapterPayload {
  src: string
  type: TSlideType
  autoplay?: boolean
  width?: number
  height?: number
}
