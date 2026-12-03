"use client"

import type { Dictionary } from "@/i18n/dictionaries/en"
import { cn } from "@/lib/utils"

export type AboutCopy = Dictionary["about"]
export type AboutProps = { copy: AboutCopy; statLabels: Dictionary["hero"]["stats"] }

export { SectionHeading } from "@/components/common/section-heading"

export type EmphasisWord = { text: string; emphasis: boolean }

/** Splits copy into words; `*word*` marks emphasis (trailing punctuation stays attached). */
export function parseEmphasis(text: string): EmphasisWord[] {
  return text.split(/\s+/).map((word) => {
    const match = word.match(/^\*(.+?)\*(.*)$/)
    return match
      ? { text: match[1] + match[2], emphasis: true }
      : { text: word, emphasis: false }
  })
}

/** Static rendering of `*emphasis*` copy. */
export function Emphasized({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {parseEmphasis(text).map((w, i) => (
        <span key={i} className={cn(w.emphasis && "text-brand")}>
          {w.text}{" "}
        </span>
      ))}
    </span>
  )
}
