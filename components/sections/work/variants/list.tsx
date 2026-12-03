"use client"

import * as React from "react"
import { motion, useMotionValue, useSpring } from "motion/react"

import { projects } from "@/content/projects"
import { fadeUp, inView, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ProjectCover } from "../project-cover"
import { ProjectDialog, SectionHeading, useProjectDialog, type WorkProps } from "../shared"

/**
 * Editorial index. On pointer devices a cover preview follows the cursor; the covers sit
 * in a vertical reel that slides to the hovered project.
 */
export function ListWork({ copy }: WorkProps) {
  const dialog = useProjectDialog()
  const openProject = projects.find((p) => p.slug === dialog.open) ?? null
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [lastHovered, setLastHovered] = React.useState(0)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const px = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 })
  const py = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 })

  const hover = (i: number | null) => {
    setHovered(i)
    if (i !== null) setLastHovered(i)
  }

  return (
    <section
      id="work"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - rect.left)
        y.set(e.clientY - rect.top)
      }}
      className="relative mx-auto max-w-6xl px-6 py-32 md:px-8"
    >
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <motion.ul
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        onPointerLeave={() => hover(null)}
        className="group/list mt-14 border-t border-border"
      >
        {projects.map((project, i) => {
          const item = copy.items[project.slug]
          return (
            <motion.li key={project.slug} variants={fadeUp} className="border-b border-border">
              <button
                type="button"
                onPointerEnter={() => hover(i)}
                onFocus={() => hover(i)}
                onBlur={() => hover(null)}
                onClick={() => dialog.show(project.slug)}
                className={cn(
                  "group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left outline-none transition-opacity duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 md:grid-cols-[3rem_1fr_auto_4rem] md:gap-6 md:py-8",
                  hovered !== null && hovered !== i && "md:opacity-35"
                )}
              >
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <span className="text-[clamp(1.75rem,3vw+0.75rem,3.5rem)] leading-none font-semibold tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-3">
                  {item.title}
                </span>
                <span className="hidden text-sm text-muted-foreground md:block">{item.category}</span>
                <span className="text-right font-mono text-xs text-muted-foreground">{project.year}</span>
              </button>
            </motion.li>
          )
        })}
      </motion.ul>

      {/* Cursor-following preview (pointer devices only; decorative). */}
      <motion.div
        aria-hidden
        style={{ x: px, y: py }}
        animate={{ opacity: hovered === null ? 0 : 1, scale: hovered === null ? 0.6 : 1 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden w-80 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-border shadow-[0_30px_80px_-20px] shadow-brand/40 [@media(pointer:fine)]:block"
      >
        <div className="aspect-[16/10] overflow-hidden">
          <motion.div
            // Percentages are relative to the whole reel, so one step is one cover's share of it.
            animate={{ y: `${(-lastHovered * 100) / projects.length}%` }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          >
            {projects.map((project) => (
              <ProjectCover key={project.slug} project={project} sizes="320px" still />
            ))}
          </motion.div>
        </div>
      </motion.div>

      <ProjectDialog project={openProject} copy={copy} onClose={dialog.close} />
    </section>
  )
}
