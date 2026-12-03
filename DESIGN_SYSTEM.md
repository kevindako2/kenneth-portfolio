# Design System

The visual and motion language of the portfolio. Tokens live in
[`app/globals.css`](app/globals.css); motion presets in [`lib/motion.ts`](lib/motion.ts).

## Principles

1. **Black canvas, white type, one accent.** Cyan `#33bcdb` is the only color. Use it
   sparingly so it keeps its pull: one primary action, highlights, glows.
2. **Motion has a job.** Every animation either guides attention, explains a state
   change or rewards interaction. Nothing loops forever in the reading path.
3. **Respect the user.** All motion honors `prefers-reduced-motion`
   (`AnimateUIProvider reducedMotion="user"`). Content is readable with JS disabled.
4. **Library first.** Reach for an Animate UI primitive before writing custom Motion
   code, so every section moves with the same timing.

## Color

Dark only. The `dark` class stays on `<html>` so shadcn's `dark:` variants apply.

| Token                | Value              | Use                                      |
| -------------------- | ------------------ | ---------------------------------------- |
| `background`         | `#000000`          | Page canvas                              |
| `foreground`         | `#ffffff`          | Body and heading text                    |
| `surface` / `card`   | `oklch(0.145 0 0)` | Raised panels, cards                     |
| `muted-foreground`   | `oklch(0.7 0 0)`   | Secondary text, captions                 |
| `primary` / `brand`  | `#33bcdb`          | Actions, links, focus rings, glows       |
| `primary-foreground` | `#000000`          | Text on cyan fills                       |
| `brand-muted`        | brand / 15%        | Tinted backgrounds, hover washes         |
| `border`             | white / 10%        | Hairlines                                |

**Contrast:** `#33bcdb` on black is 9.4:1 (AAA), and black text on a cyan fill is the same.
Cyan on white is only 2.2:1, so never place it on a light surface.

Tailwind classes: `bg-background`, `text-foreground`, `text-primary`, `bg-brand`,
`bg-brand-muted`, `bg-surface`, `border-border`, …

## Typography

- **Sans:** Geist (`font-sans`, `font-heading`). **Mono:** Geist Mono (`font-mono`) for
  labels, tags, code and numbers.
- **Display** (`text-display`): hero only. Fluid 44 → 104px, line-height 0.95,
  tracking −0.04em.
- **Title** (`text-title`): section headings. Fluid 32 → 56px, tracking −0.03em.
- Body: Tailwind `text-base` / `text-lg`, `text-muted-foreground` for supporting copy.
- Eyebrow labels: `font-mono text-xs uppercase tracking-widest text-primary`.

## Spacing and layout

- Content width: `max-w-6xl mx-auto px-6 md:px-8`.
- Section rhythm: `py-24 md:py-32`.
- Anchored sections clear the fixed header via `scroll-pt-24` on `<html>`.
- Radius: base `--radius` = 12px (`rounded-lg`); cards `rounded-2xl`; pills `rounded-full`.

## Buttons

shadcn `Button` plus two portfolio sizes for pill CTAs:

| Size      | Height | Padding                                   | Use                       |
| --------- | ------ | ----------------------------------------- | ------------------------- |
| `pill`    | 48px   | 24px; 20px on the icon side               | Hero / section CTAs       |
| `pill-sm` | 44px   | 20px; 16px on the icon side               | Header CTA                |

Mark icons with `data-icon="inline-end"` (or `inline-start`) so the icon-side padding applies.

## Signature utilities

| Utility               | Effect                                                 |
| --------------------- | ------------------------------------------------------ |
| `bg-grid`             | 48px hairline grid, uses `--grid`                      |
| `bg-brand-glow`       | Soft cyan radial glow from the top                     |
| `text-gradient-brand` | Cyan → light cyan accent (headings only; put it on the element that renders the text, not a wrapper around split/animated pieces) |

## Motion

### Tokens

`lib/motion.ts` re-exports Animate UI's `ease` and `spring` and adds:

| Preset                    | Purpose                                                  |
| ------------------------- | -------------------------------------------------------- |
| `duration.fast/base/slow` | 0.2s / 0.4s / 0.7s                                       |
| `fadeUp`                  | Section entrance: opacity + 24px rise + 6px unblur       |
| `fadeIn`                  | Opacity-only entrance                                    |
| `staggerContainer(s, d)`  | Parent variant that staggers children by `s` seconds     |
| `inView`                  | `{ once: true, amount: 0.3 }` for `whileInView`          |

```tsx
<motion.div variants={staggerContainer()} initial="hidden" whileInView="visible" viewport={inView}>
  <motion.h2 variants={fadeUp}>…</motion.h2>
</motion.div>
```

### Rules

- Entrances: ≤ 0.9s, `ease.out`, stagger 60–100ms. Animate once per visit.
- Hover and press: springs (`spring.press`, `spring.pop`), never longer than 300ms.
- Animate `transform`, `opacity` and `filter` only, never layout properties.
- Global speed: change `tempo` on `AnimateUIProvider`, not individual durations.

### Animate UI toolbox

Installed as `@animate-ui/react`. Import paths mirror the folder names in
`node_modules/@animate-ui/react/dist/primitives`.

| Need                   | Primitive                                                                 |
| ---------------------- | ------------------------------------------------------------------------- |
| Text reveals           | `texts/splitting`, `texts/typing`, `texts/rotating`, `texts/shimmering`, `texts/gradient` |
| Numbers                | `texts/sliding-number`, `texts/counting-number`                          |
| Hover effects          | `effects/highlight`, `effects/magnetic`, `effects/tilt`, `effects/shine` |
| Scroll                 | `effects/scroll-fade`, `scroll-progress`, `utils/use-is-in-view`         |
| Navigation             | `tabs`, `radix-ui/navigation-menu`, `radix-ui/dropdown-menu`, `radix-ui/drawer` |
| Pointer                | `cursor`, `effects/particles`                                            |
| Icons                  | `@animate-ui/react/icons` (`animateOnHover`, `animateOnView`)            |

shadcn/ui components added with `bunx shadcn@latest add <name>` can be switched to
animated primitives with `bunx @animate-ui/cli@latest animate all`.

## Accessibility checklist

- Visible focus ring (`ring` = primary) on every interactive element.
- Tap targets ≥ 44px on mobile.
- Decorative motion and glows get `aria-hidden`.
- Test every section with reduced motion enabled.
