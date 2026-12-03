import type { StaticImageData } from "next/image"

import type { Dictionary } from "@/i18n/dictionaries/en"
import ananShot from "@/public/work/anan.png"
import anatShot from "@/public/work/anat.png"
import apiexShot from "@/public/work/apiex.png"
import areShot from "@/public/work/are.png"
import educHome from "@/public/work/educ/01_accueil.png"
import educGrades from "@/public/work/educ/02_notes.png"
import educHomework from "@/public/work/educ/03_devoirs.png"
import educAbsences from "@/public/work/educ/04_absences.png"
import educSchedule from "@/public/work/educ/05_emploi_du_temps.png"
import educNotifications from "@/public/work/educ/06_notifications.png"
import portfolioShot from "@/public/work/portfolio.png"
import pricsShot from "@/public/work/prics.png"
import sgdsShot from "@/public/work/sgds.png"
import volontariatShot from "@/public/work/volontariat.png"

/** Slugs are the keys of `work.items` in the dictionaries, so copy and data can't drift apart. */
export type ProjectSlug = keyof Dictionary["work"]["items"]

/** Drawn mockup used as a cover until a real screenshot is provided. */
export type CoverKind = "dashboard" | "commerce" | "system" | "mobile" | "landing"

export type Project = {
  slug: ProjectSlug
  year: number
  /** Tech names, matched against `content/stack.ts` for icons. */
  stack: string[]
  /** Address shown in the mockup's browser bar. */
  domain: string
  cover: CoverKind
  /**
   * Real screenshots (e.g. `import shot from "@/public/work/prics.png"`); replace the mockup
   * only when `links.live` is set (or `preview`). Several images turn the cover into a small carousel.
   */
  images?: (StaticImageData | string)[]
  /** Show `images` without a live link, e.g. an app awaiting its store release. */
  preview?: boolean
  links?: { live?: string; repo?: string }
}

export const projects: Project[] = [
  {
    slug: "prics",
    year: 2026,
    stack: ["Symfony"],
    domain: "prics.anpe.bj",
    cover: "dashboard",
    images: [pricsShot],
    links: { live: "https://prics.anpe.bj" },
  },
  {
    slug: "volontariat",
    year: 2026,
    stack: ["Laravel", "Next.js"],
    domain: "volontariat.anpe.bj",
    cover: "dashboard",
    images: [volontariatShot],
    links: { live: "https://volontariat.anpe.bj/" },
  },
  {
    slug: "educ",
    year: 2026,
    stack: ["API REST"],
    domain: "educ-guinee",
    cover: "mobile",
    images: [educHome, educGrades, educHomework, educAbsences, educSchedule, educNotifications],
    // Not on the Play Store yet: add `links.live` once published.
    preview: true,
  },
  {
    slug: "apiex",
    year: 2026,
    stack: ["Keycloak"],
    domain: "events.exportbenin.bj",
    cover: "system",
    images: [apiexShot],
    links: { live: "https://events.exportbenin.bj/" },
  },
  {
    slug: "sites",
    year: 2024,
    stack: ["Symfony", "Laravel", "React", "TypeScript", "Node.js"],
    domain: "loteriebenin.bj",
    cover: "landing",
    images: [sgdsShot, ananShot, anatShot, areShot],
    links: { live: "https://www2.sgds.bj/" },
  },
  {
    slug: "diplomes",
    year: 2026,
    stack: ["Symfony", "React", "Solidity", "Ethereum"],
    domain: "diplomes.chain",
    cover: "system",
  },
  {
    slug: "portfolio",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    domain: "anderson.fachina",
    cover: "landing",
    images: [portfolioShot],
    links: { live: "/" },
  },
]
