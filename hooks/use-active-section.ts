"use client"

import * as React from "react"

/**
 * Returns the id of the section crossing the middle band of the viewport,
 * or null when none is (e.g. while the hero is on screen).
 */
export function useActiveSection<T extends string>(ids: readonly T[]) {
  const [active, setActive] = React.useState<T | null>(null)
  const key = ids.join(",")

  React.useEffect(() => {
    const visible = new Set<T>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as T
          if (entry.isIntersecting) visible.add(id)
          else visible.delete(id)
        }
        // Prefer document order when two sections share the band.
        setActive(ids.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` tracks ids by value
  }, [key])

  return active
}
