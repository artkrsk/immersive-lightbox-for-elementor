import { composeLightboxGate } from '../gate/createLightboxGate'
import type { ILightboxGate } from '../interfaces/ILightboxGate'
import type { TLightboxGateOptions } from '../types/TLightboxGateOptions'
import { elementorTriggers } from './elementorTriggers'

/** The `/gate` entry's gate: the neutral gate with the plugin's trigger adapter. */
export function createLightboxGate(config: TLightboxGateOptions): ILightboxGate {
  return composeLightboxGate(config, elementorTriggers)
}
