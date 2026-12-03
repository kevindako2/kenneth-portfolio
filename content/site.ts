import { siGithub } from "simple-icons"

import { linkedinMark, type BrandMark } from "./brand-marks"

export const site = {
  name: "Kenneth DAKO",
  logo: { first: "kenneth", last: "dako" },
  email: "kevindako3@gmail.com",
} as const

/** Page sections in order. Labels live in the dictionaries under `nav.<id>`. */
export const sectionIds = ["about", "stack", "work", "contact"] as const

export type SectionId = (typeof sectionIds)[number]

/** Years since starting at EPITECH in September 2024 and number of projects presented. */
export const stats = { years: 2, projects: 7 } as const

export type Social = { name: string; href: string; handle: string; icon?: BrandMark }

export const socials: Social[] = [
  { name: "GitHub", href: "https://github.com/kevindako2", handle: "@kevindako2", icon: siGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/kenneth-dako-759904328", handle: "in/kenneth-dako-759904328", icon: linkedinMark },
  { name: "Tel.", href: "tel:+22946658245", handle: "+229 46 65 82 45" },
  { name: "CV", href: "/cv/kenneth-dako.pdf", handle: "PDF · FR / EN" },
]
