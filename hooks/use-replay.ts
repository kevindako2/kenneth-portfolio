"use client"

import * as React from "react"

/**
 * A counter to use as a `key` for replaying mount animations (e.g. RollingText).
 * `replay` is throttled so a twitchy pointer can't stack runs.
 */
export function useReplay(throttleMs = 900) {
  const [run, setRun] = React.useState(0)
  const last = React.useRef(0)

  const replay = React.useCallback(() => {
    const now = performance.now()
    if (now - last.current < throttleMs) return
    last.current = now
    setRun((n) => n + 1)
  }, [throttleMs])

  return [run, replay] as const
}
