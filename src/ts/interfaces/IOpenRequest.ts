import type { IGallery } from './IGallery'
import type { ILightboxAdapter } from './ILightboxAdapter'

/** A resolved click: which gallery, which slide, which DOM element it came from. */
export interface IOpenRequest {
  gallery: IGallery
  index: number
  sourceElement: HTMLElement
  /** The host adapter that resolved it, for the pswp factory and both choreographies. */
  adapter?: ILightboxAdapter
}
