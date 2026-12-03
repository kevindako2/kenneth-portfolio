"use client"

import * as React from "react"
import Image, { type StaticImageData } from "next/image"
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react"
import "swiper/css"

import type { CoverKind, Project } from "@/content/projects"
import { cn } from "@/lib/utils"
import { SliderArrow } from "./slider-arrow"

/**
 * Project cover: the real screenshots when the project has a live link and `images`,
 * otherwise a drawn black/white/cyan mockup of the product type. Parents can add `group`
 * to get the hover lift. `still` shows only the first image, for decorative previews;
 * `labels` name the arrows of the multi-image slider; `fit="contain"` shows each screenshot
 * whole over a blurred fill instead of cropping it.
 */
export function ProjectCover({
  project,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className,
  still,
  labels = { previous: "Previous", next: "Next" },
  fit = "cover",
}: {
  project: Project
  sizes?: string
  className?: string
  still?: boolean
  labels?: { previous: string; next: string }
  fit?: Fit
}) {
  const all = project.links?.live || project.preview ? (project.images ?? []) : []
  const images = still ? all.slice(0, 1) : all
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-[oklch(0.1_0_0)]", className)}>
      {images.length > 0 ? (
        <Screenshots images={images} sizes={sizes} labels={labels} fit={fit} />
      ) : (
        <Mockup kind={project.cover} domain={project.domain} />
      )}
    </div>
  )
}

type Fit = "cover" | "contain"

function Shot({ src, sizes, fit }: { src: StaticImageData | string; sizes: string; fit: Fit }) {
  // Contained shots (and always portrait phone screens) are shown whole over a blurred fill of themselves.
  const contain = fit === "contain" || (typeof src === "object" && src.height > src.width)
  return (
    <>
      {contain && (
        <Image
          src={src}
          alt=""
          fill
          sizes="64px"
          draggable={false}
          // An explicit contain fit (the stacked cards) dims the fill so the shot stands out.
          className={cn("scale-125 object-cover blur-2xl", fit === "contain" && "brightness-[0.35]")}
        />
      )}
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        draggable={false}
        className={contain ? "object-contain" : "object-cover object-top"}
      />
    </>
  )
}

/** One screenshot, or a draggable Swiper of them with dots and hover arrows. */
function Screenshots({
  images,
  sizes,
  labels,
  fit,
}: {
  images: (StaticImageData | string)[]
  sizes: string
  labels: { previous: string; next: string }
  fit: Fit
}) {
  const [swiper, setSwiper] = React.useState<SwiperClass | null>(null)
  const [active, setActive] = React.useState(0)

  if (images.length === 1) return <Shot src={images[0]} sizes={sizes} fit={fit} />

  return (
    <div className="group/slider absolute inset-0">
      <Swiper
        // Nested in the project carousel: dragging an image doesn't move the cards.
        nested
        grabCursor
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.activeIndex)}
        className="h-full"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i} className="relative">
            <Shot src={src} sizes={sizes} fit={fit} />
          </SwiperSlide>
        ))}
      </Swiper>

      <SliderArrow
        direction="prev"
        label={labels.previous}
        disabled={active === 0}
        onClick={() => swiper?.slidePrev()}
        className="size-9"
      />
      <SliderArrow
        direction="next"
        label={labels.next}
        disabled={active === images.length - 1}
        onClick={() => swiper?.slideNext()}
        className="size-9"
      />

      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1} / ${images.length}`}
            aria-pressed={i === active}
            // Keep dot presses from starting a drag or opening the project.
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              swiper?.slideTo(i)
            }}
            className={cn(
              "h-1.5 rounded-full outline-none transition-all duration-300 focus-visible:ring-3 focus-visible:ring-ring/50",
              i === active ? "w-5 bg-brand" : "w-1.5 bg-white/40 hover:bg-white/70"
            )}
          />
        ))}
      </div>
    </div>
  )
}

function Mockup({ kind, domain }: { kind: CoverKind; domain: string }) {
  return (
    <div aria-hidden className="absolute inset-0 bg-grid">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_0%,var(--brand-muted),transparent_70%)]" />
      {kind === "mobile" ? (
        <div className="absolute inset-x-0 top-[10%] bottom-[-12%] mx-auto flex w-[34%] flex-col gap-[4%] rounded-t-[1.75rem] border border-b-0 border-white/10 bg-black p-[3%] shadow-[0_-20px_60px_-20px] shadow-brand/30 transition-transform duration-700 group-hover:-translate-y-2">
          <span className="mx-auto h-[3%] w-1/3 rounded-full bg-white/10" />
          <MobileBody />
        </div>
      ) : (
        <div className="absolute inset-x-[8%] top-[12%] bottom-0 flex flex-col rounded-t-xl border border-b-0 border-white/10 bg-black shadow-[0_-20px_60px_-20px] shadow-brand/30 transition-transform duration-700 group-hover:-translate-y-2">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-[3%] py-[2%]">
            <span className="size-1.5 rounded-full bg-white/15" />
            <span className="size-1.5 rounded-full bg-white/15" />
            <span className="size-1.5 rounded-full bg-brand/70" />
            <span className="mx-auto rounded-full bg-white/5 px-3 py-0.5 font-mono text-[0.55rem] text-white/40">
              {domain}
            </span>
          </div>
          <div className="relative flex-1 overflow-hidden p-[4%]">
            {kind === "dashboard" && <DashboardBody />}
            {kind === "commerce" && <CommerceBody />}
            {kind === "system" && <SystemBody />}
            {kind === "landing" && <LandingBody />}
          </div>
        </div>
      )}
    </div>
  )
}

const bars = [40, 65, 45, 80, 55, 92, 70, 60, 85, 50, 75, 95]

function DashboardBody() {
  return (
    <div className="grid h-full grid-cols-[18%_1fr] gap-[4%]">
      <div className="flex flex-col gap-[8%]">
        <span className="h-[6%] w-3/4 rounded bg-brand/60" />
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="h-[4%] rounded bg-white/10" />
        ))}
      </div>
      <div className="flex flex-col gap-[5%]">
        <div className="grid grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn("rounded-md border border-white/10 p-[8%]", i === 0 && "border-brand/40 bg-brand/10")}>
              <span className="block h-1 w-1/2 rounded bg-white/20" />
              <span className={cn("mt-2 block h-2 w-3/4 rounded", i === 0 ? "bg-brand" : "bg-white/40")} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[2.5%] rounded-md border border-white/10 p-[4%]">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={cn("flex-1 rounded-t-sm", i === bars.length - 1 ? "bg-brand" : "bg-white/15")}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function CommerceBody() {
  return (
    <div className="flex h-full flex-col gap-[6%]">
      <div className="flex items-center justify-between">
        <span className="h-2 w-1/5 rounded bg-white/50" />
        <span className="h-2 w-1/3 rounded bg-white/10" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-[6%]">
            <div className="grid flex-1 place-items-center rounded-md bg-white/5">
              <span className={cn("aspect-square w-1/2 rounded-full", i === 1 ? "bg-brand/70" : "bg-white/15")} />
            </div>
            <span className="h-1.5 w-3/4 rounded bg-white/30" />
            <span className={cn("h-1.5 w-1/3 rounded", i === 1 ? "bg-brand" : "bg-white/15")} />
          </div>
        ))}
      </div>
    </div>
  )
}

function SystemBody() {
  return (
    <div className="grid h-full grid-cols-2 gap-[5%]">
      <div className="flex flex-col justify-center gap-[10%]">
        <div className="flex gap-[6%]">
          <span className="h-5 w-1/2 rounded-full bg-brand" />
          <span className="h-5 w-2/5 rounded-full border border-white/30" />
        </div>
        <span className="h-5 w-full rounded-md border border-white/15 bg-white/5" />
        <div className="flex items-center gap-[6%]">
          <span className="flex h-4 w-8 items-center justify-end rounded-full bg-brand p-0.5">
            <span className="size-3 rounded-full bg-black" />
          </span>
          <span className="flex h-4 w-8 items-center rounded-full bg-white/15 p-0.5">
            <span className="size-3 rounded-full bg-white/60" />
          </span>
          <span className="size-4 rounded border border-brand bg-brand/20" />
        </div>
      </div>
      <div className="grid grid-cols-3 content-center gap-[8%]">
        {["bg-brand", "bg-white", "bg-white/40", "bg-brand/40", "bg-white/15", "bg-black border border-white/20"].map((c) => (
          <span key={c} className={cn("aspect-square rounded-lg", c)} />
        ))}
      </div>
    </div>
  )
}

function LandingBody() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[6%] text-center">
      <span className="h-1.5 w-1/5 rounded-full bg-brand/60" />
      <span className="h-4 w-3/5 rounded bg-white/70" />
      <span className="h-4 w-2/5 rounded bg-white/40" />
      <span className="mt-[2%] h-5 w-1/5 rounded-full bg-brand" />
      <div className="mt-[4%] grid w-4/5 grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-8 rounded-md border border-white/10 bg-white/5" />
        ))}
      </div>
    </div>
  )
}

function MobileBody() {
  return (
    <>
      <span className="h-[4%] w-1/2 rounded bg-white/60" />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-[8%] rounded-lg bg-white/5 p-[6%]">
          <span className={cn("aspect-square w-[22%] rounded-full", i === 0 ? "bg-brand" : "bg-white/15")} />
          <span className="h-1.5 flex-1 rounded bg-white/20" />
        </div>
      ))}
      <span className="mt-auto ml-auto aspect-square w-[22%] rounded-full bg-brand shadow-[0_0_16px] shadow-brand/60" />
    </>
  )
}
