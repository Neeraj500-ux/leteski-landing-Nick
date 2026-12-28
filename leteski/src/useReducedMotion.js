import { useSyncExternalStore } from 'react'

const media = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(update) {
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}

// Match the prerendered markup during hydration, then apply the device preference.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => media.matches, () => false)
}
