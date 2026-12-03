"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt"
import { TypingText, TypingTextCursor } from "@animate-ui/react/primitives/texts/typing"

import { LiveDot } from "@/components/common/live-dot"
import { featuredStack as stack } from "@/content/stack"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { HeroCtas, RoleRotator, type HeroCopy, type HeroProps } from "../shared"

type Kind = "comment" | "keyword" | "name" | "prop" | "string" | "punct"
type Token = [text: string, kind: Kind]

const tokenClass: Record<Kind, string> = {
  comment: "text-white/35 italic",
  keyword: "text-brand",
  name: "text-foreground",
  prop: "text-white/60",
  string: "text-[oklch(0.85_0.06_217)]",
  punct: "text-white/35",
}

const CHAR_MS = 22

const list = (items: readonly string[]): Token[] =>
  items.flatMap((item, i) => [
    [`"${item}"`, "string"] as Token,
    ...(i < items.length - 1 ? [[", ", "punct"] as Token] : []),
  ])

function buildCode(copy: HeroCopy): Token[][] {
  return [
    [[copy.terminal.comment, "comment"]],
    [["const ", "keyword"], ["anderson", "name"], [" = {", "punct"]],
    [["  role", "prop"], [": ", "punct"], [`"${copy.roles[0]}"`, "string"], [",", "punct"]],
    [["  stack", "prop"], [": [", "punct"], ...list(stack.slice(0, 3)), ["],", "punct"]],
    [["  loves", "prop"], [": [", "punct"], ...list(copy.terminal.loves), ["],", "punct"]],
    [["  available", "prop"], [": ", "punct"], ["true", "keyword"], [",", "punct"]],
    [["}", "punct"]],
  ]
}

/** Headline on the left; an editor on the right types out a syntax-highlighted profile. */
export function TerminalHero({ copy }: HeroProps) {
  const code = React.useMemo(() => buildCode(copy), [copy])
  const total = code.flat().reduce((n, [text]) => n + text.length, 0)
  const typed = useTypewriter(total, CHAR_MS, 700)

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-grid">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-brand-glow" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-28 pb-24 md:px-8 lg:grid-cols-[1fr_1.05fr]">
        <motion.div variants={staggerContainer(0.1, 0.15)} initial="hidden" animate="visible">
          <motion.p variants={fadeUp} className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <LiveDot />
            {copy.available}
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-6 text-[clamp(2.75rem,5vw+1rem,4.75rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            <span className="block text-lg font-normal tracking-normal text-muted-foreground">
              {copy.greeting}
            </span>
            Anderson <span className="uppercase">Fachina</span><span className="text-brand">.</span>
          </motion.h1>
          <motion.div variants={fadeUp} className="mt-5 font-mono text-lg text-primary">
            <RoleRotator roles={copy.roles} />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-lg text-muted-foreground">
            {copy.tagline}
          </motion.p>
          <motion.div variants={fadeUp}>
            <HeroCtas copy={copy} className="mt-9" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          style={{ perspective: 1200 }}
          aria-hidden
        >
          <Tilt maxTilt={6} perspective={1200}>
            <TiltContent className="overflow-hidden rounded-2xl border border-border bg-[oklch(0.1_0_0)] shadow-[0_30px_80px_-30px] shadow-brand/40">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-brand/70" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">anderson.ts</span>
              </div>

              <pre className="grid overflow-x-auto px-4 py-5 font-mono text-[0.8rem] leading-6 md:text-sm">
                {/* Invisible full copy reserves the final size so nothing reflows while typing. */}
                <CodeLines code={code} budget={Infinity} className="invisible [grid-area:1/1]" />
                <CodeLines code={code} budget={typed} cursor className="[grid-area:1/1]" />
              </pre>

              <div className="flex items-center gap-2 border-t border-border bg-black/40 px-4 py-3 font-mono text-xs">
                <span className="text-brand">❯</span>
                <TypingText
                  text={["bun dev", "bun run build", "git push origin main"]}
                  loop
                  duration={70}
                  holdDelay={1600}
                  delay={total * CHAR_MS + 900}
                  className="text-muted-foreground"
                >
                  <TypingTextCursor className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-brand" />
                </TypingText>
              </div>
            </TiltContent>
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}

/** Character offset at which each token starts, so rendering can slice without mutation. */
function tokenStarts(code: Token[][]) {
  const starts: number[][] = []
  let pos = 0
  for (const line of code) {
    starts.push(
      line.map(([text]) => {
        const start = pos
        pos += text.length
        return start
      })
    )
  }
  return { starts, lineEnds: starts.map((row, li) => (row.at(-1) ?? 0) + (code[li].at(-1)?.[0].length ?? 0)) }
}

/** Renders tokens up to `budget` characters, with an optional block cursor at the end. */
function CodeLines({
  code,
  budget,
  cursor = false,
  className,
}: {
  code: Token[][]
  budget: number
  cursor?: boolean
  className?: string
}) {
  const { starts, lineEnds } = tokenStarts(code)
  return (
    <code className={className}>
      {code.map((line, li) => {
        const lineStart = starts[li][0]
        // The cursor sits on the line where typing currently stops.
        const cursorHere =
          cursor && (budget > lineStart || li === 0) && budget <= lineEnds[li]
        return (
          <span key={li} className="block">
            <span className="mr-4 inline-block w-4 text-right text-white/20 select-none">{li + 1}</span>
            {line.map(([text, kind], ti) => {
              const shown = text.slice(0, Math.max(0, budget - starts[li][ti]))
              return shown ? (
                <span key={ti} className={tokenClass[kind]}>
                  {shown}
                </span>
              ) : null
            })}
            {cursorHere && (
              <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand motion-reduce:animate-none" />
            )}
          </span>
        )
      })}
    </code>
  )
}

/** Counts from 0 to `total`, one step every `stepMs`, after `delayMs`. Instant with reduced motion. */
function useTypewriter(total: number, stepMs: number, delayMs: number) {
  const reduce = useReducedMotion()
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (reduce) return
    let id: ReturnType<typeof setInterval>
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount((c) => {
          if (c >= total) clearInterval(id)
          return Math.min(c + 1, total)
        })
      }, stepMs)
    }, delayMs)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [total, stepMs, delayMs, reduce])

  return reduce ? total : count
}
