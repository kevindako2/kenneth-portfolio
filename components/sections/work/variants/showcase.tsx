"use client"

import * as React from "react"
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { projects } from "@/content/projects"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ProjectCover } from "../project-cover"
import { ProjectDialog, ProjectStack, SectionHeading, useProjectDialog, type WorkProps } from "../shared"

const DWELL = 6 // seconds per project

/**
 * Spotlight that advances on its own. Each project has a timer bar; hovering the
 * section pauses it, picking a project restarts the timer from there.
 */
export function ShowcaseWork({ copy }: WorkProps) {
  const dialog = useProjectDialog()
  const openProject = projects.find((p) => p.slug === dialog.open) ?? null
  const reduce = useReducedMotion()
  const [active, setActive] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const timer = useMotionValue(0)
  const controls = React.useRef<AnimationPlaybackControls | null>(null)

  React.useEffect(() => {
    timer.set(0)
    if (reduce) return
    controls.current = animate(timer, 1, {
      duration: DWELL,
      ease: "linear",
      onComplete: () => setActive((i) => (i + 1) % projects.length),
    })
    return () => controls.current?.stop()
  }, [active, reduce, timer])

  const holding = paused || dialog.open !== null
  React.useEffect(() => {
    if (holding) controls.current?.pause()
    else controls.current?.play()
  }, [holding, active])

  const project = projects[active]

  return (
    <section
      id="work"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative mx-auto max-w-6xl px-6 py-32 md:px-8"
    >
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <div className="mt-14 grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
        <ol className="flex flex-col">
          {projects.map((p, i) => {
            const isActive = i === active
            const it = copy.items[p.slug]
            return (
              <li key={p.slug} className="border-t border-border first:border-t-0">
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActive(i)}
                  className="w-full py-5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-baseline gap-4">
                    <span className={cn("font-mono text-xs", isActive ? "text-primary" : "text-muted-foreground")}>
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "text-xl font-semibold tracking-tight transition-colors duration-300",
                        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {it.title}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: ease.out }}
                        className="block overflow-hidden pl-9"
                      >
                        <span className="block pt-2 text-muted-foreground">{it.summary}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span aria-hidden className="mt-4 block h-px overflow-hidden bg-white/10">
                    {isActive && (
                      <motion.span style={{ scaleX: reduce ? 1 : timer }} className="block h-full origin-left bg-brand" />
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, scale: 1.06, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                transition={{ duration: 0.6, ease: ease.out }}
              >
                <ProjectCover project={project} className="aspect-[4/3]" sizes="(min-width: 768px) 55vw, 100vw" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ProjectStack names={project.stack} />
            <Button size="pill" onClick={() => dialog.show(project.slug)}>
              {copy.viewProject}
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>

      <ProjectDialog project={openProject} copy={copy} onClose={dialog.close} />
    </section>
  )
}
