"use client"

import * as React from "react"
import { motion, useMotionValue } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react"
import "swiper/css"

import { projects } from "@/content/projects"
import { ProjectCover } from "../project-cover"
import { ProjectDialog, SectionHeading, useProjectDialog, type WorkProps } from "../shared"

/** Swiper track of large cards: drag or use the arrows above it to move, with a progress line. */
export function CarouselWork({ copy }: WorkProps) {
  const dialog = useProjectDialog()
  const openProject = projects.find((p) => p.slug === dialog.open) ?? null
  const [swiper, setSwiper] = React.useState<SwiperClass | null>(null)
  const [edges, setEdges] = React.useState({ start: true, end: false })
  const progress = useMotionValue(0)

  const sync = (s: SwiperClass) => {
    progress.set(s.progress)
    setEdges({ start: s.isBeginning, end: s.isEnd })
  }

  return (
    <section id="work" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl items-center gap-2 px-6 md:px-8">
        <ArrowButton label={copy.previous} disabled={edges.start} onClick={() => swiper?.slidePrev()}>
          <ArrowLeft className="size-4" />
        </ArrowButton>
        <ArrowButton label={copy.next} disabled={edges.end} onClick={() => swiper?.slideNext()}>
          <ArrowRight className="size-4" />
        </ArrowButton>
      </div>

      {/* Sized to the heading's content box so the track starts and ends on its edges; cards
          stay visible beyond it and the section clips them at the screen edge. */}
      <div className="mx-auto mt-6 max-w-6xl px-6 md:px-8">
        <Swiper
          onSwiper={(s) => {
            setSwiper(s)
            sync(s)
          }}
          onProgress={sync}
          onResize={sync}
          slidesPerView="auto"
          spaceBetween={24}
          grabCursor
          className="overflow-visible!"
        >
          {projects.map((project, i) => {
            const item = copy.items[project.slug]
            return (
              <SwiperSlide key={project.slug} className="w-[82vw]! md:w-[min(42rem,60vw)]!">
                <article className="group overflow-hidden rounded-3xl border border-border bg-surface/60 transition-colors duration-500 select-none hover:border-brand/40">
                  {/* Pointer shortcut to the dialog; keyboard users have the arrow button below.
                      Swiper swallows the click that ends a drag. */}
                  <div onClick={() => dialog.show(project.slug)} className="cursor-pointer">
                    <ProjectCover
                      project={project}
                      className="aspect-[2/1]"
                      sizes="(min-width: 768px) 60vw, 82vw"
                      labels={{ previous: copy.previous, next: copy.next }}
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4 p-6 md:p-8">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">
                        <span className="text-primary">0{i + 1}</span> · {item.category} · {project.year}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dialog.show(project.slug)}
                      aria-label={`${copy.viewProject}: ${item.title}`}
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground outline-none transition-transform duration-300 group-hover:rotate-45 focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <ArrowUpRight className="size-5" />
                    </button>
                  </div>
                </article>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl items-center gap-6 px-6 md:px-8">
        <div aria-hidden className="h-px flex-1 bg-border">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-brand" />
        </div>
        <p className="font-mono text-xs text-muted-foreground">{copy.dragHint}</p>
      </div>

      <ProjectDialog project={openProject} copy={copy} onClose={dialog.close} />
    </section>
  )
}

function ArrowButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-border outline-none transition-colors hover:border-brand hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  )
}
