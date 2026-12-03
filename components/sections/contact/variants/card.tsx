"use client"

import { motion, useMotionTemplate, useMotionValue } from "motion/react"
import { ArrowUpRight, Mail } from "lucide-react"
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight"

import { BrandIcon } from "@/components/common/brand-icon"
import { LiveDot } from "@/components/common/live-dot"
import { site, contactLinks } from "@/content/site"
import { ease, inView } from "@/lib/motion"
import { CopyEmail, type ContactProps } from "../shared"

/**
 * Centered card whose 1px border is a cyan spotlight tracking the cursor; contact
 * channels are rows with a sliding hover highlight.
 */
export function CardContact({ copy, available }: ContactProps) {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const border = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, var(--brand), transparent 60%)`
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, var(--brand-muted), transparent 60%)`

  const rows = [
    { name: copy.emailLabel, handle: site.email, href: `mailto:${site.email}`, icon: <Mail className="size-4" /> },
    ...contactLinks(copy.cvLink).map((s) => ({
      name: s.name,
      handle: s.handle,
      href: s.href,
      icon: <BrandIcon icon={s.icon} label={s.name} className="size-4" />,
    })),
  ]

  return (
    <section id="contact" className="relative mx-auto max-w-3xl px-6 py-32 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={inView}
        transition={{ duration: 0.8, ease: ease.out }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          x.set(e.clientX - rect.left)
          y.set(e.clientY - rect.top)
        }}
        onPointerLeave={() => {
          x.set(-500)
          y.set(-500)
        }}
        className="relative rounded-[28px] bg-border p-px"
      >
        {/* Border spotlight: the 1px gap around the inner card shows this gradient. */}
        <motion.div aria-hidden style={{ background: border }} className="absolute inset-0 rounded-[28px]" />

        <div className="relative overflow-hidden rounded-[27px] bg-surface p-8 md:p-12">
          <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />

          <div className="relative">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <LiveDot />
              {available}
            </p>
            <h2 className="mt-6 text-title font-semibold">
              {copy.title} <span className="text-primary">{copy.titleAccent}</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{copy.intro}</p>

            <Highlight controlledItems hover click={false} className="rounded-2xl bg-white/5">
              <ul className="mt-10 flex flex-col">
                {rows.map((row) => (
                  <li key={row.name}>
                    <HighlightItem value={row.name}>
                      <a
                        href={row.href}
                        target={row.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noreferrer"
                        className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl px-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <span className="grid size-10 place-items-center rounded-xl border border-border bg-black text-muted-foreground transition-colors group-hover:border-brand/50 group-hover:text-brand">
                          {row.icon}
                        </span>
                        <span>
                          <span className="block font-medium">{row.name}</span>
                          <span className="block font-mono text-xs text-muted-foreground">{row.handle}</span>
                        </span>
                        <ArrowUpRight className="size-5 text-muted-foreground transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </a>
                    </HighlightItem>
                  </li>
                ))}
              </ul>
            </Highlight>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <CopyEmail copy={copy} />
              <p className="font-mono text-xs text-muted-foreground">{copy.response}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
