"use client"

import { ArrowUp } from "lucide-react"

import { Marquee } from "@/components/common/marquee"
import { site } from "@/content/site"
import { CopyEmail, SocialLinks, type ContactProps } from "../shared"

/** Giant scrolling call to action that links to email, doubling as the site footer. */
export function MarqueeContact({ copy, available }: ContactProps) {
  const phrase = (
    <span className="flex items-center gap-[0.3em] pr-[0.3em]">
      {copy.marquee}
      <span className="text-[0.45em] text-brand [-webkit-text-stroke:0]">✦</span>
    </span>
  )

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,var(--brand-muted),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{copy.eyebrow}</p>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">{copy.intro}</p>
      </div>

      <a
        href={`mailto:${site.email}`}
        aria-label={`${copy.marquee}: ${site.email}`}
        className="group relative mt-12 block py-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {/* Tight tracking overlaps glyphs; painting the stroke under the fill (3px, half
            hidden) keeps each letter's outline from crossing its neighbours. */}
        <Marquee
          items={[phrase, phrase, phrase]}
          duration={25}
          className="text-[clamp(4rem,13vw,11rem)] leading-none font-semibold tracking-[-0.05em] text-background uppercase transition-[color,-webkit-text-stroke-color] duration-500 [paint-order:stroke_fill] [-webkit-text-stroke:3px_var(--foreground)] group-hover:text-brand group-hover:[-webkit-text-stroke-color:var(--brand)]"
        />
      </a>

      <div className="relative mx-auto mt-12 grid max-w-6xl gap-10 px-6 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{copy.emailLabel}</p>
          <a href={`mailto:${site.email}`} className="mt-2 block text-lg transition-colors hover:text-primary">
            {site.email}
          </a>
          <CopyEmail copy={copy} className="mt-3 flex w-fit" />
        </div>
        <div>
          <p className="font-mono text-xs text-muted-foreground">{copy.socials}</p>
          <SocialLinks cvLink={copy.cvLink} variant="rows" className="mt-2" />
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="flex items-center gap-2 text-sm">
            <span aria-hidden className="size-2 rounded-full bg-brand shadow-[0_0_10px] shadow-brand" />
            {available}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm outline-none transition-colors hover:border-brand hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {copy.backToTop}
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-6 font-mono text-xs text-muted-foreground md:px-8">
        <span>
          {site.logo.first}
          <span className="text-brand">.</span>
          {site.logo.last}
        </span>
        <span>{copy.credit}</span>
      </div>
    </footer>
  )
}
