import { siGithub } from "simple-icons"

import { linkedinMark, type BrandMark } from "./brand-marks"

export const site = {
  name: "Anderson Fachina",
  logo: { first: "anderson", last: "fachina" },
  email: "andersonfachina@outlook.fr",
} as const

/** Page sections in order. Labels live in the dictionaries under `nav.<id>`. */
export const sectionIds = ["about", "stack", "work", "contact"] as const

export type SectionId = (typeof sectionIds)[number]

/** Years of experience since the first internship in 2021; platforms and projects worked on (internships excluded). */
export const stats = { years: 4, projects: 20 } as const

export type Social = { name: string; href: string; handle: string; icon?: BrandMark }

export const socials: Social[] = [
  { name: "GitHub", href: "https://github.com/FACHINA", handle: "@FACHINA", icon: siGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/anderson-fachina", handle: "in/anderson-fachina", icon: linkedinMark },
]
