import { vi } from 'vitest'

/**
 * Force the shipped code path. The engine guards its dev-only diagnostics with
 * `import.meta.env?.DEV` (the optional access is deliberate, see env.d.ts),
 * and without this stub tests would run the dev branches instead of the ones
 * that ship.
 */
vi.stubEnv('DEV', false)
