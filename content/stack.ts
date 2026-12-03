import {
  siCss,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons"

import type { BrandMark } from "./brand-marks"

export const techCategories = ["frontend", "styling", "data", "tooling", "backend", "mobile"] as const
export type TechCategory = (typeof techCategories)[number]

/** 1 learning · 2 familiar · 3 comfortable · 4 advanced · 5 expert */
export type TechLevel = 1 | 2 | 3 | 4 | 5

export type Tech = {
  name: string
  category: TechCategory
  level: TechLevel
  /** Brand mark (simple-icons or `brand-marks.ts`). Missing marks fall back to a monogram. */
  icon?: BrandMark
  /** Shown in the hero. */
  featured?: boolean
}

// Levels await confirmation.
export const techs: Tech[] = [
  { name: "React", category: "frontend", level: 1, icon: siReact, featured: true },
  { name: "Next.js", category: "frontend", level: 1, icon: siNextdotjs, featured: true },
  { name: "TypeScript", category: "frontend", level: 1, icon: siTypescript, featured: true },
  { name: "JavaScript", category: "frontend", level: 1, icon: siJavascript },
  { name: "HTML5", category: "frontend", level: 1, icon: siHtml5 },
  { name: "CSS3", category: "frontend", level: 1, icon: siCss },

  { name: "Tailwind CSS", category: "styling", level: 1, icon: siTailwindcss, featured: true },
  { name: "Figma", category: "styling", level: 1, icon: siFigma, featured: true },
  { name: "Claude Design", category: "styling", level: 1 },

  { name: "PostgreSQL", category: "data", level: 1, icon: siPostgresql, featured: true },

  { name: "Git", category: "tooling", level: 1, icon: siGit },
  { name: "GitHub", category: "tooling", level: 1, icon: siGithub },
  { name: "Docker", category: "tooling", level: 1, icon: siDocker },
  { name: "CI/CD", category: "tooling", level: 1 },
  { name: "Vercel", category: "tooling", level: 1, icon: siVercel },

  { name: "Node.js", category: "backend", level: 1, icon: siNodedotjs, featured: true },
  { name: "API REST", category: "backend", level: 1, featured: true },
  { name: "NextAuth", category: "backend", level: 1 },

  { name: "React Native", category: "mobile", level: 1, icon: siReact },
]

export const techsByCategory = (category: TechCategory) =>
  techs.filter((t) => t.category === category)

/** Names shown in the hero (orbit, terminal, bento). */
export const featuredStack = techs.filter((t) => t.featured).map((t) => t.name)
