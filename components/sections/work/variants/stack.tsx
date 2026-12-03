"use client"

import * as React from "react"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { projects, type Project } from "@/content/projects"
import { scrollSpring } from "@/lib/motion"
import { ProjectCover } from "../project-cover"
import {
  ProjectDialog,
  ProjectStack,
  SectionHeading,
  useProjectDialog,
  type WorkCopy,
  type WorkProps,
} from "../shared"

/** Full-width cards pin one after another; earlier cards shrink back as later ones cover them. */
export function StackWork({ copy }: WorkProps) {
  const dialog = useProjectDialog()
  const openProject = projects.find((p) => p.slug === dialog.open) ?? null
  const containerRef = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] })
  const progress = useSpring(scrollYProgress, scrollSpring)

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <div ref={containerRef} className="relative mt-16">
        {projects.map((project, i) => (
          <StackCard
            key={project.slug}
            project={project}
            copy={copy}
            index={i}
            total={projects.length}
            progress={progress}
            onOpen={() => dialog.show(project.slug)}
          />
        ))}
        {/* Rest: the finished pile stays pinned a moment before the page moves on. */}
        <div aria-hidden className="h-[40svh]" />
      </div>

      <ProjectDialog project={openProject} copy={copy} onClose={dialog.close} />
    </section>
  )
}

function StackCard({
  project,
  copy,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project
  copy: WorkCopy
  index: number
  total: number
  progress: MotionValue<number>
  onOpen: () => void
}) {
  const item = copy.items[project.slug]
  // Each card starts shrinking once it is pinned; the deeper in the pile, the smaller.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index) * 0.04])

  return (
    <div className="sticky top-24 flex h-[78svh] items-start" style={{ paddingTop: index * 20 }}>
      <motion.article
        style={{ scale }}
        className="group grid h-[66svh] w-full origin-top overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_-20px_60px_-30px] shadow-black md:grid-cols-[1fr_1.15fr]"
      >
        <div className="flex flex-col gap-4 p-6 md:p-10">
          <p className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>
              <span className="text-primary">0{index + 1}</span> / 0{total}
            </span>
            <span>{project.year}</span>
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{item.category}</p>
          <h3 className="text-[clamp(2rem,3vw+1rem,3.25rem)] leading-none font-semibold tracking-tight">
            {item.title}
          </h3>
          <p className="text-lg text-muted-foreground">{item.summary}</p>
          <div className="mt-auto hidden md:block">
            <ProjectStack names={project.stack} />
          </div>
          <Button size="pill" variant="outline" onClick={onOpen} className="self-start">
            {copy.viewProject}
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>
        <div onClick={onOpen} className="hidden cursor-pointer md:block">
          <ProjectCover
            project={project}
            className="aspect-auto h-full"
            sizes="(min-width: 768px) 55vw, 100vw"
            fit="contain"
            labels={{ previous: copy.previous, next: copy.next }}
          />
        </div>
      </motion.article>
    </div>
  )
}
