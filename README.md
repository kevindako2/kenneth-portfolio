# Kenneth DAKO | Portfolio

An animated single-page portfolio that tells my story as a full-stack developer and UI/UX designer, shows the
technologies I work with and presents the work I've shipped. The site itself is the demo:
every section shows a different motion technique.

**Palette:** black, white and cyan `#33bcdb`. Full spec in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Stack

| Layer      | Choice                                                                  |
| ---------- | ----------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router, RSC) + React 19           |
| Styling    | Tailwind CSS 4, CSS-variable tokens                                     |
| Components | [shadcn/ui](https://ui.shadcn.com) (Radix base) + [Animate UI](https://animate-ui.com/docs) |
| Motion     | [Motion](https://motion.dev) (`motion/react`)                           |
| Icons      | Lucide + Animate UI animated icons                                      |
| Tooling    | Bun, TypeScript, ESLint                                                 |

## Getting started

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # production build
bun run lint
```

Add a shadcn/ui component and switch it to Animate UI's animated primitives:

```bash
bunx shadcn@latest add <component>
bunx @animate-ui/cli@latest animate all
```

## Contact form

The Form and Chat variants post to the `sendContact` Server Function (`lib/contact.ts`):
server-side validation, a honeypot field against bots, and delivery through the
[Resend](https://resend.com) REST API (no SDK). Copy `.env.example` to `.env.local`:

| Variable         | Purpose                                                  |
| ---------------- | -------------------------------------------------------- |
| `RESEND_API_KEY` | Enables delivery to the address in `content/site.ts`     |
| `CONTACT_FROM`   | Verified sender, e.g. `Portfolio <hello@your-domain.com>` |

Without a key, development shows a success state that says the message was **not**
delivered (and logs it); production shows an "email me directly" error instead, so no
message is silently lost. There is no rate limiting yet.

## Internationalization (EN / FR)

Built on the Next.js App Router pattern, with no i18n library.

- Every route lives under `app/[lang]` (`/en`, `/fr`). [`proxy.ts`](proxy.ts) redirects
  locale-less URLs using the `NEXT_LOCALE` cookie (set by the language switch), then the
  browser's `Accept-Language`, then `en`.
- Copy lives in typed dictionaries: [`i18n/dictionaries/en.ts`](i18n/dictionaries/en.ts)
  is the source of truth and `fr.ts` must match its shape (TypeScript enforces it).
- Server Components call `getDictionary()` / `getLocale()` from `i18n/server.ts` (reads
  the locale via `next/root-params`). Client Components receive the dictionary slice they
  need as props.
- Adding a string: add the key to `en.ts`, then `fr.ts`; the build fails if one is missing.
- Unknown URLs render the bilingual `app/global-not-found.tsx`.

## Playground

`/en/playground` (or `/fr/…`, not indexed) is a hub for comparing design directions live
before one ships to the real page.

**`/playground/headers`**: header variants over a scrollable dummy page.

| Variant          | Idea                                                                 |
| ---------------- | -------------------------------------------------------------------- |
| Glass pill       | Full-width bar that condenses into a floating glass pill on scroll   |
| Dynamic island   | Capsule showing the current section, morphs into the full nav        |
| Corners          | No bar; logo and rolling-text index in the corners, hides on scroll  |
| Side rail        | Vertical numbered index with a reading-progress track                |
| Dock             | Bottom dock with cursor magnification and tooltips                   |

**`/playground/heroes`**: hero variants under the live header.

| Variant       | Idea                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| Spotlight     | Letter-by-letter name, rotating role, cursor spotlight revealing a cyan grid |
| Terminal      | Headline beside an editor that types a syntax-highlighted profile           |
| Kinetic type  | Giant name bands whose speed and direction follow scroll velocity           |
| Orbit         | Centered intro with the stack orbiting on rings, counting stats             |
| Bento         | Tilting bento cards: intro, portrait, availability, stack, numbers          |

**`/playground/about`**: about-section variants, between the picker and the rest of the page.

| Variant            | Idea                                                                   |
| ------------------ | ---------------------------------------------------------------------- |
| Timeline           | Scroll-drawn vertical line, milestones sliding in from alternating sides |
| Scroll reveal      | Pinned statement whose words light up with scroll, key words in cyan   |
| Horizontal journey | Vertical scroll drives a sideways track of chapter cards               |
| Sticky year        | Pinned rolling year counter synced to the chapter in focus             |
| Chapters           | Tilting portrait beside animated tabs: story, values, beyond code      |

**`/playground/stack`**: stack-section variants.

| Variant      | Idea                                                                      |
| ------------ | ------------------------------------------------------------------------- |
| Bento        | One card per category in an alternating bento grid, light sweep on hover  |
| Filter grid  | Category pills filter a tile grid that reflows with layout animations     |
| Marquee wall | Three logo rows drifting in opposite directions, pause on hover           |
| Sphere       | 3D globe of logos, auto-rotating and steered by the cursor                |
| Proficiency  | Editorial list by category with level meters and a sliding row highlight  |

**`/playground/work`**: project-section variants, all opening the same detail dialog.

| Variant       | Idea                                                                       |
| ------------- | -------------------------------------------------------------------------- |
| Morphing grid | Featured grid; the clicked card morphs into the dialog (shared layout)     |
| Card stack    | Full-width cards pin and pile up on scroll, earlier ones shrinking back    |
| Hover index   | Editorial list with a cursor-following cover reel                          |
| Drag carousel | Draggable, snapping track with arrows and a progress line                  |
| Showcase      | Auto-advancing spotlight with per-project timers; hover pauses             |

**`/playground/contact`**: contact-section variants.

| Variant         | Idea                                                                    |
| --------------- | ----------------------------------------------------------------------- |
| Big CTA         | Oversized split-text headline, magnetic email link, copy button, socials |
| Form            | Validated form (floating labels, topic chips, animated submit states)   |
| Chat            | Conversational form with typing indicator, one question at a time       |
| Marquee footer  | Giant outlined "Let's talk" marquee linking to email; doubles as footer |
| Spotlight card  | Card with a cursor-tracking cyan border and highlighted contact rows    |

**Random composition per visitor.** On the first visit, [`proxy.ts`](proxy.ts) draws one
variant of each part (header, hero, about, stack, work, contact) at random and stores it in a
`composition` cookie (`header:pill|hero:spotlight|…`, one year), so every visitor gets their
own home page and keeps seeing it. The draw is also passed to that first render, so there is
no flash. Picking a variant in a playground replaces that part of the visitor's composition,
and the playgrounds open on it and show the visitor's header around their previews.
Delete the cookie to draw again. The variant ids live in [`lib/composition.ts`](lib/composition.ts);
each `variants/index.ts` is type-checked against them, so adding a variant means adding its id
there too.

## Project structure

```
app/
  [lang]/
    layout.tsx        # root layout: <html lang>, metadata, AnimateUIProvider
    page.tsx          # home: composes the sections
    playground/       # hub, headers/, heroes/, about/, stack/, work/, contact/
  global-not-found.tsx
  fonts.ts            # Geist / Geist Mono
  globals.css         # design tokens + utilities
components/
  ui/                 # shadcn/ui components (generated)
  layout/header/      # logo, nav, mobile menu, locale switch, CTA
    variants/         # pill, island, corners, rail, dock
  common/             # small shared bits (live dot)
  playground/         # variant pickers, header + hero playgrounds
  sections/
    hero/             # shared hero parts + variants/ (spotlight, terminal, …)
    about/            # shared about parts + variants/ (timeline, reveal, …)
    stack/            # shared stack parts + variants/ (bento, sphere, …)
    work/             # project cover + dialog, variants/ (grid, stack, …)
    contact/          # copy button, socials, form, variants/ (cta, form, chat, …)
content/
  site.ts             # name, email, socials, section ids, stats
  stack.ts            # technologies: category, level, simple-icons mark
  projects.ts         # projects: year, stack, links, cover (copy lives in dictionaries)
hooks/                # use-active-section, use-replay
i18n/                 # config, dictionaries, server/client helpers
lib/
  composition.ts      # variant ids, random draw, cookie parse/save
  composition-server.ts # getComposition(): reads the cookie
  contact.ts          # sendContact Server Function
  motion.ts           # shared motion presets
  utils.ts            # cn()
proxy.ts              # locale detection + redirect
```

## Roadmap

Built one piece at a time. Each step ends with a review before moving on.

- [x] **0. Foundation:** shadcn/ui + Animate UI + Motion, design tokens, motion presets,
      dark theme, docs.
- [x] **1. Header:** `kenneth.dako` rolling wordmark, bar that condenses into a
      glass pill on scroll, nav with a sliding hover highlight and a scroll-tracked
      active dot, magnetic "Let's talk" CTA, full-screen mobile menu with a circular
      wipe, scroll progress line.
- [x] **1b. i18n + header playground:** EN/FR routing and dictionaries, five header
      variants to choose from at `/playground`.
- [ ] **2. Hero:** split-text reveal of the name, rotating role ("Frontend Developer ·
      UI Engineer · …"), grid + cyan glow background, cursor-reactive particles, CTAs.
- [ ] **3. About / History:** scroll-driven vertical timeline. The line draws as you
      scroll and each milestone fades up, with counting numbers for years and
      projects.
- [x] **4. Technologies:** typed stack data with brand marks, five variants in the
      playground, Bento live on the home page.
- [x] **5. Work:** project data + drawn mockup covers, shared detail dialog, five
      variants in the playground, Morphing grid live on the home page.
- [ ] **6. Contact & footer:** typing headline, copy-email button, socials with
      animated icons.
- [ ] **7. Polish:** custom cursor, page-load sequence, reduced-motion audit,
      Lighthouse ≥ 95, SEO/OG image, deploy to Vercel.

## Content

Translatable copy lives in `i18n/dictionaries/`; non-translated data (email, section ids)
in `content/`. Copy can change without touching components.
