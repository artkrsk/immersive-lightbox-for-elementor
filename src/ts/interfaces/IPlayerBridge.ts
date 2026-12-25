/**
 * Readiness-queued control surface over an embed player iframe. Commands
 * sent before the provider confirms readiness are queued, never dropped;
 * readiness resets on every iframe load (re-appends reload the document).
 */
export interface IPlayerBridge {
  play(): void
  pause(): void
  setMuted(muted: boolean): void
  /** One-shot: runs at the first reported playback, at once if this load already played. */
  onPlaying(callback: () => void): void
  destroy(): void
}
