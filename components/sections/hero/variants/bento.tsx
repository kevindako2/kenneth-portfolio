"use client"

import Image from "next/image"
import { motion, type Variants } from "motion/react"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt"

import { LiveDot } from "@/components/common/live-dot"
import { site, stats } from "@/content/site"
import portrait from "@/public/kenneth-dako.png"
import { featuredStack as stack } from "@/content/stack"
import { ease, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { Marquee } from "@/components/common/marquee"
import { HeroCtas, RoleRotator, type HeroProps } from "../shared"

const cardIn: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: ease.out } },
}

const card =
  "relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors duration-500 hover:border-white/20"

/** Intro, portrait, availability, stack and numbers as a staggered bento grid. */
export function BentoHero({ copy }: HeroProps) {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-grid">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />

      <motion.div
        variants={staggerContainer(0.08, 0.15)}
        initial="hidden"
        animate="visible"
        className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-3 px-6 pt-28 pb-16 md:grid-cols-4 md:px-8"
      >
        <motion.div variants={cardIn} className={cn(card, "col-span-2 p-8 md:col-span-3 md:row-span-2 md:p-10")}>
          <h1 className="font-semibold">
            <span className="block text-lg font-normal text-muted-foreground">{copy.greeting}</span>
            <span className="mt-2 block text-[clamp(2.75rem,5vw+1rem,5rem)] leading-[0.95] tracking-[-0.04em]">
              Kenneth <span className="uppercase">DAKO</span><span className="text-brand">.</span>
            </span>
          </h1>
          <div className="mt-5 text-xl text-primary md:text-2xl">
            <RoleRotator roles={copy.roles} />
          </div>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground">{copy.tagline}</p>
          <HeroCtas copy={copy} className="mt-8" />
        </motion.div>

        <motion.div variants={cardIn} className="col-span-2 h-56 md:col-span-1 md:row-span-2 md:h-auto">
          <Tilt maxTilt={10} className="size-full">
            <TiltContent className={cn(card, "size-full p-0")}>
              <Image
                src={portrait}
                alt={site.name}
                fill
                sizes="(min-width: 768px) 280px, 100vw"
                placeholder="blur"
                loading="eager"
                className="object-cover object-[50%_20%]"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand/20 to-transparent" />
            </TiltContent>
          </Tilt>
        </motion.div>

        <motion.div variants={cardIn} className={cn(card, "col-span-2 flex flex-col justify-between gap-6 md:col-span-1")}>
          <LiveDot className="size-3" />
          <p className="text-lg leading-tight font-medium">{copy.available}</p>
        </motion.div>

        <motion.div variants={cardIn} className={cn(card, "col-span-2 flex flex-col justify-between gap-6 px-0")}>
          <p className="px-6 font-mono text-xs uppercase tracking-widest text-primary">{copy.stack}</p>
          <Marquee items={chips(stack)} duration={25} itemClassName="pr-2" />
          <Marquee items={chips([...stack].reverse())} duration={30} reverse itemClassName="pr-2" />
        </motion.div>

        <motion.dl variants={cardIn} className={cn(card, "col-span-2 grid grid-cols-2 gap-4 md:col-span-1 md:grid-cols-1")}>
          <Stat value={stats.years} label={copy.stats.years} />
          <Stat value={stats.projects} label={copy.stats.projects} />
        </motion.dl>
      </motion.div>
    </section>
  )
}

const chips = (items: readonly string[]) =>
  items.map((item) => (
    <span
      key={item}
      className="inline-flex rounded-full border border-border bg-black/40 px-3 py-1.5 font-mono text-xs whitespace-nowrap text-muted-foreground"
    >
      {item}
    </span>
  ))

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col">
      <dd className="order-first text-4xl font-semibold tracking-tight">
        <CountingNumber number={value} inView delay={800} />
        <span className="text-brand">+</span>
      </dd>
      <dt className="font-mono text-xs text-muted-foreground">{label}</dt>
    </div>
  )
}
