import { sectionIds, type SectionId } from "@/content/site"
import type { NavDict } from "@/components/layout/header/types"

/** Empty anchored sections so headers can track scroll. Replaced step by step (see README). */
export function PlaceholderSections({
  nav,
  step,
  ids = sectionIds,
}: {
  nav: NavDict
  step: string
  ids?: readonly SectionId[]
}) {
  return ids.map((id) => {
    const i = sectionIds.indexOf(id)
    return (
      <section
        key={id}
        id={id}
        className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center border-t px-6 md:px-8"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          0{i + 1} - {step} {i + 3}
        </p>
        <h2 className="mt-4 text-title font-semibold">{nav[id]}</h2>
      </section>
    )
  })
}
