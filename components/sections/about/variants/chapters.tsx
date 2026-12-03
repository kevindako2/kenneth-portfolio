"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt"
import {
  Root as Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@animate-ui/react/primitives/radix-ui/tabs"

import { LiveDot } from "@/components/common/live-dot"
import { site } from "@/content/site"
import portrait from "@/public/kenneth-dako.png"
import { ease, inView } from "@/lib/motion"
import { Emphasized, SectionHeading, type AboutProps } from "../shared"

const tabIds = ["story", "values", "beyond"] as const

/** Portrait card beside Animate UI tabs (sliding indicator + animated panels). */
export function ChaptersAbout({ copy }: AboutProps) {
  return (
    <section
      id="about"
      className="relative mx-auto grid max-w-6xl items-start gap-12 px-6 py-32 md:grid-cols-[0.8fr_1.2fr] md:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.8, ease: ease.out }}
        className="md:sticky md:top-28"
      >
        <Tilt maxTilt={8}>
          <TiltContent className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface">
            <Image
              src={portrait}
              alt={site.name}
              fill
              sizes="(min-width: 768px) 420px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand/25 to-transparent" />
            <p className="absolute right-5 bottom-5 left-5 flex items-center justify-between font-mono text-xs">
              <span>
                {site.logo.first}
                <span className="text-brand">.</span>
                {site.logo.last}
              </span>
              <LiveDot />
            </p>
          </TiltContent>
        </Tilt>
      </motion.div>

      <div>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />

        <Tabs defaultValue="story" className="mt-10">
          <TabsList className="inline-flex rounded-full border border-border bg-white/5 p-1">
            {tabIds.map((id) => (
              <TabsTrigger
                key={id}
                value={id}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {copy.tabs[id]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="story" className="mt-8 outline-none">
            <Emphasized text={copy.statement} className="block text-2xl leading-snug font-medium tracking-tight" />
            <p className="mt-6 text-lg text-muted-foreground">{copy.intro}</p>
            <ol className="mt-8 flex flex-wrap gap-2">
              {copy.milestones.map((m) => (
                <li
                  key={m.year}
                  className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground"
                >
                  <span className="text-primary">{m.year}</span> · {m.title}
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="values" className="mt-8 outline-none">
            <ul className="grid gap-3">
              {copy.values.map((value, i) => (
                <li
                  key={value.title}
                  className="group rounded-2xl border border-border bg-surface/60 p-5 transition-colors duration-300 hover:border-brand/40"
                >
                  <p className="font-mono text-xs text-primary">0{i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{value.title}</h3>
                  <p className="mt-1 text-muted-foreground">{value.description}</p>
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="beyond" className="mt-8 outline-none">
            <p className="text-lg text-muted-foreground">{copy.beyond.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {copy.beyond.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-border bg-white/5 px-4 py-2 text-sm transition-colors hover:border-brand/40 hover:text-primary"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
