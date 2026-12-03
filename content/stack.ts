import {
  siBootstrap,
  siCss,
  siDoctrine,
  siEthereum,
  siFigma,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siKeycloak,
  siLaravel,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siReactquery,
  siShadcnui,
  siSolidity,
  siSymfony,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  siZod,
} from "simple-icons"

import { motionMark, type BrandMark } from "./brand-marks"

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

// Levels are self-assessed: adjust them freely.
export const techs: Tech[] = [
  { name: "React", category: "frontend", level: 4, icon: siReact, featured: true },
  { name: "Next.js", category: "frontend", level: 4, icon: siNextdotjs, featured: true },
  { name: "TypeScript", category: "frontend", level: 4, icon: siTypescript, featured: true },
  { name: "JavaScript", category: "frontend", level: 4, icon: siJavascript },
  { name: "TanStack Query", category: "frontend", level: 4, icon: siReactquery },
  { name: "Zod", category: "frontend", level: 4, icon: siZod },
  { name: "Motion", category: "frontend", level: 4, icon: motionMark },
  { name: "Vue.js", category: "frontend", level: 3, icon: siVuedotjs },
  { name: "HTML", category: "frontend", level: 5, icon: siHtml5 },
  { name: "CSS", category: "frontend", level: 5, icon: siCss },

  { name: "Tailwind CSS", category: "styling", level: 5, icon: siTailwindcss, featured: true },
  { name: "Bootstrap", category: "styling", level: 5, icon: siBootstrap },
  { name: "shadcn/ui", category: "styling", level: 4, icon: siShadcnui },
  { name: "Figma", category: "styling", level: 3, icon: siFigma },

  { name: "PostgreSQL", category: "data", level: 4, icon: siPostgresql, featured: true },
  { name: "MySQL", category: "data", level: 4, icon: siMysql },
  { name: "Doctrine ORM", category: "data", level: 5, icon: siDoctrine },

  { name: "Git", category: "tooling", level: 4, icon: siGit },
  { name: "GitHub", category: "tooling", level: 4, icon: siGithub },
  { name: "Keycloak", category: "tooling", level: 3, icon: siKeycloak },
  { name: "JWT", category: "tooling", level: 4, icon: siJsonwebtokens },

  { name: "Symfony", category: "backend", level: 5, icon: siSymfony, featured: true },
  { name: "API Platform", category: "backend", level: 5, featured: true },
  { name: "PHP", category: "backend", level: 5, icon: siPhp },
  { name: "Laravel", category: "backend", level: 4, icon: siLaravel, featured: true },
  { name: "NestJS", category: "backend", level: 3, icon: siNestjs },
  { name: "Node.js", category: "backend", level: 3, icon: siNodedotjs },

  { name: "Flutter", category: "mobile", level: 3, icon: siFlutter },
  { name: "Solidity", category: "mobile", level: 2, icon: siSolidity },
  { name: "Ethereum", category: "mobile", level: 2, icon: siEthereum },
]

export const techsByCategory = (category: TechCategory) =>
  techs.filter((t) => t.category === category)

/** Names shown in the hero (orbit, terminal, bento). */
export const featuredStack = techs.filter((t) => t.featured).map((t) => t.name)
