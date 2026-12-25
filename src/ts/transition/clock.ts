/**
 * The one-clock rule: one duration and curve per transition. This rAF driver
 * paints backdrop and chrome; the flight's compositor animations take the same
 * pair instead of being timed on their own.
 */
export function createClock(
  durationMs: number,
  ease: (t: number) => number,
  onFrame: (eased: number, raw: number) => void,
  onDone: () => void
): { cancel(): void } {
  const start = performance.now()
  let cancelled = false
  const step = (now: number) => {
    if (cancelled) {
      return
    }
    const raw = Math.min(1, Math.max(0, (now - start) / durationMs))
    onFrame(ease(raw), raw)
    if (raw < 1) {
      requestAnimationFrame(step)
    } else {
      onDone()
    }
  }
  requestAnimationFrame(step)
  return {
    cancel: () => {
      cancelled = true
    }
  }
}
