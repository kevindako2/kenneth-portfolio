"use client"

import * as React from "react"
import { motion } from "motion/react"

import { LiveDot } from "@/components/common/live-dot"
import { SectionHeading } from "@/components/common/section-heading"
import { site } from "@/content/site"
import { ease, inView } from "@/lib/motion"
import { ContactForm } from "../contact-form"
import { CopyEmail, SocialLinks, type ContactProps } from "../shared"

/** Heading and direct channels on the left; validated form on the right. */
export function FormContact({ copy, available }: ContactProps) {
  // Bumping the key remounts the form, resetting its action state.
  const [formKey, setFormKey] = React.useState(0)

  return (
    <section id="contact" className="relative mx-auto grid max-w-6xl gap-14 px-6 py-32 md:grid-cols-[0.9fr_1.1fr] md:px-8">
      <div className="flex flex-col">
        <SectionHeading eyebrow={copy.eyebrow} title={`${copy.title} ${copy.titleAccent}`} intro={copy.intro} />

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8">
          <p className="flex items-center gap-2 text-sm">
            <LiveDot />
            {available}
          </p>
          <div>
            <p className="font-mono text-xs text-muted-foreground">{copy.emailLabel}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 inline-block text-lg underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {site.email}
            </a>
            <CopyEmail copy={copy} className="mt-3 flex w-fit" />
          </div>
          <div>
            <p className="mb-3 font-mono text-xs text-muted-foreground">{copy.socials}</p>
            <SocialLinks cvLink={copy.cvLink} />
          </div>
          <p className="font-mono text-xs text-muted-foreground">{copy.response}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.7, ease: ease.out }}
        className="flex flex-col rounded-3xl border border-border bg-surface/60 p-6 backdrop-blur md:p-8 [&>*]:flex-1"
      >
        <ContactForm key={formKey} copy={copy} onReset={() => setFormKey((k) => k + 1)} />
      </motion.div>
    </section>
  )
}
