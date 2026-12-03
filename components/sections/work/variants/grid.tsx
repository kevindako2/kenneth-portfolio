"use client"

import { motion, type Variants } from "motion/react"
import { ArrowUpRight } from "lucide-react"

import { projects } from "@/content/projects"
import { ease, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ProjectCover } from "../project-cover"
import { ProjectDialog, SectionHeading, useProjectDialog, type WorkProps } from "../shared"

const cardIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
}

const LAYOUT = "work-grid"

/** Featured first card, then a two-column grid; a clicked card morphs into the dialog. */
export function GridWork({ copy }: WorkProps) {
  const dialog = useProjectDialog()
  const openProject = projects.find((p) => p.slug === dialog.open) ?? null

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-32 md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-14 grid gap-4 md:grid-cols-2"
      >
        {projects.map((project, i) => {
          const item = copy.items[project.slug]
          const featured = i === 0
          return (
            <motion.li key={project.slug} variants={cardIn} className={cn(featured && "md:col-span-2")}>
              <motion.article
                layoutId={`${LAYOUT}-card-${project.slug}`}
                style={{ borderRadius: 24 }}
                className={cn(
                  "group relative h-full overflow-hidden border border-border bg-surface/60 transition-colors duration-500 hover:border-brand/40",
                  featured && "md:grid md:grid-cols-[1.4fr_1fr]"
                )}
              >
                <motion.div layoutId={`${LAYOUT}-cover-${project.slug}`} className="overflow-hidden">
                  <ProjectCover
                    project={project}
                    className={cn(featured && "md:aspect-auto md:h-full md:min-h-80")}
                  />
                </motion.div>
                <div className="flex flex-col gap-3 p-6 md:p-8">
                  <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span className="text-primary">{item.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="text-muted-foreground">{item.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm">
                    {copy.viewProject}
                    <ArrowUpRight className="size-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                {/* Whole-card hit area. */}
                <button
                  type="button"
                  onClick={() => dialog.show(project.slug)}
                  aria-label={`${copy.viewProject}: ${item.title}`}
                  className="absolute inset-0 rounded-[24px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </motion.article>
            </motion.li>
          )
        })}
      </motion.ul>

      <ProjectDialog project={openProject} copy={copy} onClose={dialog.close} layoutPrefix={LAYOUT} />
    </section>
  )
}
