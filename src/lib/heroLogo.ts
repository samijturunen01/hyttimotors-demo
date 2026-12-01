import { useSyncExternalStore } from 'react'

/**
 * Whether the large homepage logo is on screen. While it is, the small header logo stays hidden
 * so the brand is not shown twice; it fades in once the hero logo scrolls away. Defaults to
 * "visible" so the prerendered homepage and the first client render agree.
 */
let visible = true
const listeners = new Set<() => void>()

export function setHeroLogoVisible(next: boolean) {
  if (next === visible) return
  visible = next
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useHeroLogoVisible(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => visible,
    () => true,
  )
}
