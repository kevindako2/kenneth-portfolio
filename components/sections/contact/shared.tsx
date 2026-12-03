"use client"

import { ArrowUpRight, Check, Copy } from "lucide-react"
import {
  CopyButton,
  CopyButtonIcon,
  useCopyButton,
} from "@animate-ui/react/primitives/buttons/copy"

import { BrandIcon } from "@/components/common/brand-icon"
import { site, contactLinks } from "@/content/site"
import type { Dictionary } from "@/i18n/dictionaries/en"
import { cn } from "@/lib/utils"

export type ContactCopy = Dictionary["contact"]
/** `available` comes from the hero copy so the wording stays in one place. */
export type ContactProps = { copy: ContactCopy; available: string }

/** Copies the email address; the icon swaps to a check and the label confirms. */
export function CopyEmail({ copy, className }: { copy: ContactCopy; className?: string }) {
  return (
    <CopyButton
      content={site.email}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm outline-none transition-colors hover:border-brand/50 focus-visible:ring-3 focus-visible:ring-ring/50 data-[copied]:border-brand data-[copied]:text-primary",
        className
      )}
    >
      <CopyButtonIcon icon={<Copy className="size-4" />} copiedIcon={<Check className="size-4" />} />
      <CopyLabel copy={copy} />
    </CopyButton>
  )
}

function CopyLabel({ copy }: { copy: ContactCopy }) {
  const { copied } = useCopyButton()
  return <span aria-live="polite">{copied ? copy.copied : copy.copy}</span>
}

/** Social profile links with brand marks. */
export function SocialLinks({
  className,
  cvLink,
  variant = "pills",
}: {
  className?: string
  cvLink: ContactCopy["cvLink"]
  variant?: "pills" | "rows"
}) {
  const socials = contactLinks(cvLink)
  if (variant === "rows") {
    return (
      <ul className={cn("flex flex-col", className)}>
        {socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-border py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="flex items-center gap-3">
                <BrandIcon icon={s.icon} label={s.name} className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />
                {s.name}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                {s.handle}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            title={s.name}
            className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground outline-none transition-[color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <BrandIcon icon={s.icon} label={s.name} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  )
}
