import { CANDIDATE_SELECTOR } from '../constants/selectors'
import type { ITriggerAdapter } from '../interfaces/ITriggerAdapter'

/**
 * The selector a scan or a click resolves against: ours, the adapter's arms,
 * and — for a sweep under the native fallback — every link, which only an
 * adapter can claim.
 */
export function candidateSelector(adapter?: ITriggerAdapter, nativeFallback = false): string {
  if (!adapter) {
    return CANDIDATE_SELECTOR
  }
  const selector = `${CANDIDATE_SELECTOR}, ${adapter.selector}`
  return nativeFallback ? `${selector}, a[href]` : selector
}
