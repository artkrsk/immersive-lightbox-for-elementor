import { createLightboxWithLifecycle } from '../core/createLightbox'
import type { ILightbox, IOptions } from '../interfaces'
import type { TDeepPartial } from '../types'
import { elementorTriggers } from './elementorTriggers'

/** The root's engine: the neutral core with the plugin's adapter. */
export function createLightbox(options?: TDeepPartial<IOptions>): ILightbox {
  return createLightboxWithLifecycle(options, undefined, elementorTriggers)
}
