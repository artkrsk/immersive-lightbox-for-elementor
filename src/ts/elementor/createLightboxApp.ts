import { composeLightboxApp } from '../core/createLightboxApp'
import type { ILightboxApp } from '../interfaces/ILightboxApp'
import type { ILightboxAppOptions } from '../interfaces/ILightboxAppOptions'
import { elementorAdapter } from './elementorAdapter'

/** The root's app: the neutral core with the plugin's adapter. */
export function createLightboxApp(appOptions?: ILightboxAppOptions): ILightboxApp {
  return composeLightboxApp(appOptions, elementorAdapter)
}
