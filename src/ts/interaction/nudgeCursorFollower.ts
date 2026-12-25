/** The slice of Arts Cursor Follower's global we depend on — nothing more. */
interface ICursorFollowerGlobal {
  get(): { refresh?(): void } | null
}

/**
 * Tell a cursor follower that what its rules match has changed.
 *
 * Our slides change under a parked pointer, and a slide's zoomability is
 * only known once its real dimensions arrive, so the follower is told.
 *
 * Duck-typed all the way down: the plugin may be absent, not yet booted, or
 * older than the method. Its own call is silent when nothing resolves
 * differently, so this is safe to fire on any state change.
 */
export function nudgeCursorFollower(): void {
  const follower = (window as { artsCursor?: ICursorFollowerGlobal }).artsCursor
  follower?.get()?.refresh?.()
}
