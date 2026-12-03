"use client"

import * as React from "react"
import { AnimatePresence, motion, useInView } from "motion/react"
import { ArrowUp, Check, RotateCcw } from "lucide-react"

import { SectionHeading } from "@/components/common/section-heading"
import { Button } from "@/components/ui/button"
import { sendContact, type ContactState } from "@/lib/contact"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import type { ContactCopy, ContactProps } from "../shared"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TYPING_MS = 900
const initial: ContactState = { status: "idle" }

type Step = 0 | 1 | 2 | 3 // name, email, message, review

/** A conversational form: one question at a time, with a typing indicator between turns. */
export function ChatContact({ copy }: ContactProps) {
  const [run, setRun] = React.useState(0)
  return (
    <section id="contact" className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-32 md:grid-cols-[0.8fr_1.2fr] md:px-8">
      <SectionHeading eyebrow={copy.eyebrow} title={`${copy.title} ${copy.titleAccent}`} intro={copy.intro} />
      {/* Keyed so "start over" resets both the conversation and the action state. */}
      <Conversation key={run} copy={copy} onRestart={() => setRun((r) => r + 1)} />
    </section>
  )
}

function Conversation({ copy, onRestart }: { copy: ContactCopy; onRestart: () => void }) {
  const c = copy.chat
  const [answers, setAnswers] = React.useState<string[]>([])
  const [typing, setTyping] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const [state, action, pending] = React.useActionState(sendContact, initial)
  const [, startTransition] = React.useTransition()
  const boxRef = React.useRef<HTMLDivElement>(null)
  const seen = useInView(boxRef, { once: true, amount: 0.4 })
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  const step = answers.length as Step
  const name = answers[0] ?? ""
  const questions = [
    `${c.greeting} ${c.askName}`,
    c.askEmail.replace("{name}", name),
    c.askMessage,
    c.review,
  ]

  // Each new question is preceded by a short typing indicator; the first waits until the chat is on screen.
  React.useEffect(() => {
    if (!seen) return
    const t = setTimeout(() => setTyping(false), TYPING_MS)
    return () => clearTimeout(t)
  }, [step, seen])

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
    // Only move focus once the visitor is already engaged, never on first render.
    if (!typing && answers.length > 0) inputRef.current?.focus({ preventScroll: true })
  }, [typing, answers.length, state.status])

  const submitAnswer = (e: React.SyntheticEvent) => {
    e.preventDefault()
    const value = draft.trim()
    const invalid =
      (step === 0 && value.length < 2) ||
      (step === 1 && !EMAIL.test(value)) ||
      (step === 2 && value.length < 10)
    if (invalid) {
      setError([copy.form.errors.name, copy.form.errors.email, copy.form.errors.message][step])
      return
    }
    setError(null)
    setDraft("")
    setTyping(true)
    setAnswers((a) => [...a, value])
  }

  const send = () => {
    const data = new FormData()
    data.set("name", answers[0])
    data.set("email", answers[1])
    data.set("message", answers[2])
    data.set("topic", "chat")
    startTransition(() => action(data))
  }

  const result =
    state.status === "success"
      ? `${copy.form.sentBody}${state.message === "simulated" ? ` (${copy.form.simulated})` : ""}`
      : state.message === "notConfigured" || state.message === "failed"
        ? copy.form.errors[state.message]
        : null

  return (
    <div ref={boxRef} className="flex h-[32rem] flex-col overflow-hidden rounded-3xl border border-border bg-surface/60 backdrop-blur">
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="grid size-9 place-items-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
          af
        </span>
        <div>
          <p className="text-sm font-medium">
            Anderson <span className="uppercase">Fachina</span>
          </p>
          <p className="font-mono text-[0.65rem] text-primary">{c.title}</p>
        </div>
      </div>

      <div ref={scrollRef} role="log" aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
        {questions.slice(0, step + 1).map((q, i) => {
          const shown = i < step || !typing
          return (
            <React.Fragment key={i}>
              {shown && <Bubble from="bot">{q}</Bubble>}
              {answers[i] && <Bubble from="user">{answers[i]}</Bubble>}
            </React.Fragment>
          )
        })}
        {typing && <TypingBubble label={c.typing} />}
        {result && (
          <Bubble from="bot" tone={state.status === "success" ? "success" : "error"}>
            {result}
          </Bubble>
        )}
      </div>

      <div className="border-t border-border p-3">
        {step < 3 ? (
          <form onSubmit={submitAnswer} className="flex items-end gap-2">
            <div className="flex-1">
              {step === 2 ? (
                <textarea
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) submitAnswer(e)
                  }}
                  disabled={typing}
                  rows={2}
                  aria-label={c.askMessage}
                  placeholder={c.placeholder}
                  className="w-full resize-none rounded-2xl border border-border bg-black/40 px-4 py-3 outline-none focus:border-brand disabled:opacity-50"
                />
              ) : (
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  disabled={typing}
                  type={step === 1 ? "email" : "text"}
                  autoComplete={step === 1 ? "email" : "name"}
                  aria-label={step === 0 ? c.askName : copy.form.email}
                  aria-invalid={error ? true : undefined}
                  placeholder={c.placeholder}
                  className="h-12 w-full rounded-full border border-border bg-black/40 px-5 outline-none focus:border-brand disabled:opacity-50"
                />
              )}
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                    className="overflow-hidden px-4 pt-1.5 text-xs text-destructive"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <button
              type="submit"
              disabled={typing}
              aria-label={c.next}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40"
            >
              <ArrowUp className="size-5" />
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" size="pill-sm" onClick={onRestart}>
              <RotateCcw data-icon="inline-start" />
              {c.restart}
            </Button>
            {state.status !== "success" && (
              <Button size="pill-sm" onClick={send} disabled={typing || pending}>
                {c.send}
                {pending ? (
                  <span data-icon="inline-end" className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <Check data-icon="inline-end" />
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Bubble({
  from,
  tone,
  children,
}: {
  from: "bot" | "user"
  tone?: "success" | "error"
  children: React.ReactNode
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: ease.out }}
      className={cn(
        "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap",
        from === "bot"
          ? "origin-bottom-left self-start rounded-bl-md bg-white/8"
          : "origin-bottom-right self-end rounded-br-md bg-primary text-primary-foreground",
        tone === "success" && "border border-brand/40 bg-brand/5",
        tone === "error" && "border border-destructive/40 text-destructive"
      )}
    >
      {children}
    </motion.p>
  )
}

function TypingBubble({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      aria-label={label}
      className="flex w-fit items-center gap-1 self-start rounded-2xl rounded-bl-md bg-white/8 px-4 py-3.5"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          className="size-1.5 rounded-full bg-foreground"
        />
      ))}
    </motion.div>
  )
}
