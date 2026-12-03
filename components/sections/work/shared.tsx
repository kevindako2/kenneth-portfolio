"use client"

import * as React from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react"
import { Dialog } from "radix-ui"
import { ArrowUpRight, X } from "lucide-react"
import { siGithub } from "simple-icons"

import { Button } from "@/components/ui/button"
import { TechChip } from "@/components/sections/stack/shared"
import type { Project, ProjectSlug } from "@/content/projects"
import { techs } from "@/content/stack"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { spring } from "@/lib/motion"
import { ProjectCover } from "./project-cover"

export type WorkCopy = Dictionary["work"]
export type WorkProps = { copy: WorkCopy }

export { SectionHeading } from "@/components/common/section-heading"

/** Stack names that match a known tech render with its mark. */
export function ProjectStack({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const tech = techs.find((t) => t.name === name)
        return (
          <li key={name}>
            {tech ? (
              <TechChip tech={tech} className="py-1 text-xs" />
            ) : (
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{name}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** Open/close state for the detail dialog, shared by all variants. */
export function useProjectDialog() {
  const [open, setOpen] = React.useState<ProjectSlug | null>(null)
  return { open, show: setOpen, close: () => setOpen(null) }
}

/**
 * Project detail dialog. With `layoutPrefix`, the panel and cover share layout ids with
 * the card that opened it (`${prefix}-card-${slug}` / `${prefix}-cover-${slug}`) and
 * morph out of it; otherwise the panel rises in.
 */
export function ProjectDialog({
  project,
  copy,
  onClose,
  layoutPrefix,
}: {
  project: Project | null
  copy: WorkCopy
  onClose: () => void
  layoutPrefix?: string
}) {
  return (
    <Dialog.Root open={project !== null} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <div className="pointer-events-none fixed inset-0 z-[81] grid place-items-center p-3 md:p-8">
              <Dialog.Content asChild forceMount aria-describedby={undefined}>
                <motion.div
                  layoutId={layoutPrefix && `${layoutPrefix}-card-${project.slug}`}
                  initial={layoutPrefix ? undefined : { opacity: 0, y: 40, scale: 0.97 }}
                  animate={layoutPrefix ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  exit={layoutPrefix ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
                  transition={spring.dialog}
                  style={{ borderRadius: 24 }}
                  className="@container pointer-events-auto relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden border border-border bg-surface outline-none"
                >
                  <DialogBody project={project} copy={copy} layoutPrefix={layoutPrefix} />
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

// Cover heights in panel width (cqw) units, capped by the viewport.
const COVER_FULL = "min(62.5cqw, 45svh)"
const COVER_STRIP = "min(25cqw, 15svh)"

function DialogBody({
  project,
  copy,
  layoutPrefix,
}: {
  project: Project
  copy: WorkCopy
  layoutPrefix?: string
}) {
  const item = copy.items[project.slug]
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: scrollRef })
  // Cover and body scroll together; the cover sticks once only its 4:1 strip is left, and the
  // image slides down with the scroll so the strip keeps showing the top of the screenshot.
  const imageY = useTransform(scrollY, (v) => `min(${v}px, ${COVER_FULL} - ${COVER_STRIP})`)
  const hasLinks = Boolean(project.links?.live || project.links?.repo)

  return (
    <>
      <Dialog.Close asChild>
        <button
          type="button"
          aria-label={copy.close}
          className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-full border border-border bg-black/70 backdrop-blur outline-none transition-colors hover:border-brand hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <X className="size-4" />
        </button>
      </Dialog.Close>

      <motion.div ref={scrollRef} layoutScroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <motion.div
          layoutId={layoutPrefix && `${layoutPrefix}-cover-${project.slug}`}
          style={{ height: COVER_FULL, top: `calc(${COVER_STRIP} - ${COVER_FULL})` }}
          className="sticky z-10 overflow-hidden"
        >
          <motion.div style={{ y: imageY }} className="h-full">
            <ProjectCover
              project={project}
              className="aspect-auto h-full"
              sizes="(min-width: 768px) 768px, 100vw"
              labels={{ previous: copy.previous, next: copy.next }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.4 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="p-6 md:p-10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary">{item.category}</p>
          <Dialog.Title className="mt-3 text-title font-semibold">{item.title}</Dialog.Title>
          <p className="mt-4 text-lg text-muted-foreground">{item.description}</p>

          <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs text-muted-foreground">{copy.role}</dt>
              <dd className="mt-1">{item.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">{copy.year}</dt>
              <dd className="mt-1">{project.year}</dd>
            </div>
            <div className="sm:col-span-3">
              <dt className="font-mono text-xs text-muted-foreground">{copy.stack}</dt>
              <dd className="mt-2">
                <ProjectStack names={project.stack} />
              </dd>
            </div>
          </dl>

          <h3 className="mt-8 font-mono text-xs text-muted-foreground">{copy.highlights}</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {item.highlights.map((h) => (
              <li key={h} className="rounded-xl border border-border bg-black/40 p-4 text-sm">
                <span className="mb-2 block size-1.5 rounded-full bg-brand" />
                {h}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {hasLinks && (
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.25, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="flex shrink-0 flex-wrap gap-3 border-t border-border bg-surface px-6 py-4 md:px-10"
        >
          {project.links?.live && (
            <Button asChild size="pill">
              <a href={project.links.live} target={project.links.live.startsWith("/") ? undefined : "_blank"} rel="noreferrer">
                {copy.live}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          )}
          {project.links?.repo && (
            <Button asChild size="pill" variant="outline">
              <a href={project.links.repo} target="_blank" rel="noreferrer">
                <svg data-icon="inline-start" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d={siGithub.path} />
                </svg>
                {copy.code}
              </a>
            </Button>
          )}
        </motion.footer>
      )}
    </>
  )
}
