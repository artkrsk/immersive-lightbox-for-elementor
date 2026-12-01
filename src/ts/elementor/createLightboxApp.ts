import { composeLightboxApp } from '../core/createLightboxApp'
import type { ILightboxApp } from '../interfaces/ILightboxApp'
import type { ILightboxAppOptions } from '../interfaces/ILightboxAppOptions'
import { elementorTriggers } from './elementorTriggers'

/** The root's app: the neutral core with the plugin's adapter. */
export function createLightboxApp(appOptions?: ILightboxAppOptions): ILightboxApp {
  return composeLightboxApp(appOptions, elementorTriggers)
}
