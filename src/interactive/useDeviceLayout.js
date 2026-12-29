import { useSyncExternalStore } from "react"

// Keep narrow browser windows usable, including landscape phones. A wide
// touch tablet can still have as many CSS pixels as a laptop.
const compact = matchMedia("(max-width: 1024px), (max-width: 1366px) and (pointer: coarse), (max-width: 1366px) and (orientation: portrait)")
const tablet = matchMedia("(min-width: 680px) and (min-height: 540px)")

function subscribe(notify) {
  compact.addEventListener("change", notify)
  tablet.addEventListener("change", notify)
  return () => {
    compact.removeEventListener("change", notify)
    tablet.removeEventListener("change", notify)
  }
}

function layout() {
  if (!compact.matches) return "desktop"
  return tablet.matches ? "tablet" : "phone"
}

export function useDeviceLayout() {
  return useSyncExternalStore(subscribe, layout)
}
