/**
 * Cross-realm-safe replacement for `instanceof HTML*Element`: a node created in
 * another window's realm fails `instanceof` against this frame's constructors.
 * `nodeType`/`tagName` are host-DOM
 * properties, identical across realms (the framework-wide mitigation — see
 * ArtsUtilities' isHTMLElement / ArtsComponentRuntime's isElement).
 *
 * Vendored locally: the engine has no npm runtime dependencies, period.
 */
export function isTagElement<K extends keyof HTMLElementTagNameMap>(
  value: unknown,
  tag: K
): value is HTMLElementTagNameMap[K] {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as Node).nodeType === 1 &&
    (value as Element).tagName.toLowerCase() === tag
  )
}
