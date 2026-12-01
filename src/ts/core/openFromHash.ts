import type { ILightbox } from '../interfaces'
import type { ILightboxAdapter } from '../interfaces/ILightboxAdapter'

/** A page loaded with a deep link opens its trigger at once; only a host's adapter knows one. */
export function openFromHash(lightbox: ILightbox, adapter?: ILightboxAdapter): void {
  const el = adapter?.findDeepLink(window.location.hash)
  if (el) {
    lightbox.open(el)
  }
}
