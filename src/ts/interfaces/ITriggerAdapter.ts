/**
 * How a host's own trigger markup is recognised, beyond the
 * `data-arts-lightbox*` vocabulary. All the gate needs: it is inlined in
 * every page, so the engine's half of the adapter stays out of it.
 */
export interface ITriggerAdapter {
  /** Selector arms ORed onto the core's own candidate selector. */
  readonly selector: string
  /** Vetoes an element the combined selector matched; true leaves the click to the page. */
  refuses(el: HTMLElement): boolean
  /** A plain link claimed while `elementor.nativeFallback` is on. */
  claimsBareLink(anchor: HTMLElement): boolean
  /** `location.hash` on load names a trigger, so the gate loads eagerly. */
  isDeepLink(hash: string): boolean
}
