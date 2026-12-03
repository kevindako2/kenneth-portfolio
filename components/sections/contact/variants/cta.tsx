"use client"

import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting"

import { LiveDot } from "@/components/common/live-dot"
import { site } from "@/content/site"
import { fadeUp, inView, staggerContainer } from "@/lib/motion"
import { CopyEmail, SocialLinks, type ContactProps } from "../shared"

const wordIn = {
  initial: { opacity: 0, y: "0.6em", filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
}

/** Oversized headline and a magnetic email link with one-click copy. */
export function CtaContact({ copy, available }: ContactProps) {
  return (
    <section id="contact" className="relative overflow-hidden bg-grid py-32 md:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,var(--brand-muted),transparent_70%)]" />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="relative mx-auto flex max-w-6xl flex-col items-center px-6 text-center md:px-8"
      >
        <motion.p
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-black/50 px-3 py-1.5 font-mono text-xs text-muted-foreground"
        >
          <LiveDot />
          {available}
        </motion.p>

        <h2 className="mt-8 text-display font-semibold">
          <SplittingText text={copy.title} type="words" inView inViewOnce {...wordIn} />{" "}
          {/* Animated as one piece so the gradient clips on the moving element itself. */}
          <motion.span
            className="text-gradient-brand inline-block"
            initial={wordIn.initial}
            whileInView={wordIn.animate}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          >
            {copy.titleAccent}
          </motion.span>
        </h2>

        <motion.p variants={fadeUp} className="mt-6 max-w-lg text-lg text-muted-foreground">
          {copy.intro}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-12">
          <Magnetic strength={0.2} range={160}>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 rounded-full border border-border bg-black/50 py-4 pr-5 pl-7 text-[clamp(1.1rem,2.5vw,2rem)] font-medium outline-none backdrop-blur transition-colors duration-300 hover:border-brand hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {site.email}
              <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <CopyEmail copy={copy} />
          <SocialLinks cvLink={copy.cvLink} />
        </motion.div>

        <motion.p variants={fadeUp} className="mt-8 font-mono text-xs text-muted-foreground">
          {copy.response}
        </motion.p>
      </motion.div>
    </section>
  )
}
