"use client"

import * as React from "react"
import { useAnimationFrame, useReducedMotion } from "motion/react"

import { TechIcon } from "@/components/common/tech-icon"
import { techCategories, techs, techsByCategory } from "@/content/stack"
import { SectionHeading, type StackProps } from "../shared"

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(n: number): [number, number, number][] {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    return [Math.cos(theta) * r, y, Math.sin(theta) * r]
  })
}

const IDLE_SPIN = 0.25 // rad/s around Y when the cursor is away

/**
 * Logos on a rotating 3D sphere, projected to 2D each frame. The cursor steers the
 * spin; hovering a logo pauses it. Positions are written straight to the DOM so the
 * animation never re-renders React.
 */
export function SphereStack({ copy }: StackProps) {
  const reduce = useReducedMotion()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const itemRefs = React.useRef<(HTMLLIElement | null)[]>([])
  const points = React.useMemo(() => fibonacciSphere(techs.length), [])
  const motionState = React.useRef({
    rotX: -0.35,
    rotY: 0,
    velX: 0,
    velY: IDLE_SPIN,
    targetX: 0,
    targetY: IDLE_SPIN,
    paused: false,
    radius: 200,
  })

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const measure = () => {
      motionState.current.radius = Math.min(el.clientWidth, 560) / 2 - 40
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    const s = motionState.current
    const dt = Math.min(delta, 50) / 1000
    if (!reduce && !s.paused) {
      s.velX += (s.targetX - s.velX) * 0.05
      s.velY += (s.targetY - s.velY) * 0.05
      s.rotX += s.velX * dt
      s.rotY += s.velY * dt
    }
    const [cx, sx, cy, sy] = [Math.cos(s.rotX), Math.sin(s.rotX), Math.cos(s.rotY), Math.sin(s.rotY)]

    points.forEach(([x, y, z], i) => {
      const el = itemRefs.current[i]
      if (!el) return
      // Rotate around Y, then X.
      const x1 = x * cy + z * sy
      const z1 = -x * sy + z * cy
      const y2 = y * cx - z1 * sx
      const z2 = y * sx + z1 * cx
      const depth = (z2 + 1) / 2 // 0 = back, 1 = front
      el.style.transform = `translate3d(${x1 * s.radius}px, ${y2 * s.radius}px, 0) scale(${0.55 + depth * 0.6})`
      el.style.opacity = String(0.15 + depth * 0.85)
      el.style.zIndex = String(Math.round(depth * 100))
      el.style.filter = depth < 0.35 ? `blur(${((0.35 - depth) * 6).toFixed(2)}px)` : "none"
    })
  })

  const steer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    motionState.current.targetY = nx * 1.4
    motionState.current.targetX = -ny * 1.4
  }

  const release = () => {
    motionState.current.targetY = IDLE_SPIN
    motionState.current.targetX = 0
  }

  return (
    <section
      id="stack"
      className="relative mx-auto grid max-w-6xl items-center gap-12 overflow-hidden px-6 py-32 md:grid-cols-[1fr_1.2fr] md:px-8"
    >
      <div>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-8">
          {techCategories.map((category) => (
            <li key={category} className="flex items-baseline justify-between gap-2 text-sm">
              <span>{copy.categories[category]}</span>
              <span className="font-mono text-xs text-primary">{techsByCategory(category).length}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 hidden font-mono text-xs text-muted-foreground md:block">{copy.sphereHint}</p>
        {/* The sphere is decorative motion; this is the accessible list. */}
        <ul className="sr-only">
          {techs.map((t) => (
            <li key={t.name}>{t.name}</li>
          ))}
        </ul>
      </div>

      <div
        ref={containerRef}
        aria-hidden
        onPointerMove={steer}
        onPointerLeave={release}
        className="relative mx-auto aspect-square w-full max-w-[560px] touch-pan-y"
      >
        <div className="absolute inset-[8%] rounded-full border border-white/5 bg-[radial-gradient(circle_at_50%_40%,var(--brand-muted),transparent_65%)]" />
        <ul>
          {techs.map((tech, i) => (
            <li
              key={tech.name}
              ref={(el) => {
                itemRefs.current[i] = el
              }}
              onPointerEnter={() => (motionState.current.paused = true)}
              onPointerLeave={() => (motionState.current.paused = false)}
              style={{ opacity: 0 }}
              className="group absolute top-1/2 left-1/2 -mt-6 -ml-6 will-change-transform"
            >
              <span className="grid size-12 place-items-center rounded-xl border border-border bg-black text-muted-foreground shadow-[0_0_20px_-8px] shadow-brand/40 transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
                <TechIcon tech={tech} className="size-6" />
              </span>
              <span className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-md border border-border bg-black px-2 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {tech.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
