"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, Check, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { sendContact, type ContactField, type ContactState } from "@/lib/contact"
import { ease, spring } from "@/lib/motion"
import { cn } from "@/lib/utils"
import type { ContactCopy } from "./shared"

const initial: ContactState = { status: "idle" }

/** Validated contact form wired to the `sendContact` Server Function. Remount (change `key`) to reset. */
export function ContactForm({ copy, onReset }: { copy: ContactCopy; onReset: () => void }) {
  const [state, action, pending] = React.useActionState(sendContact, initial)
  const f = copy.form
  const topicId = React.useId()

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={spring.pop}
        role="status"
        className="flex h-full flex-col items-start justify-center gap-4 rounded-3xl border border-brand/40 bg-brand/5 p-8"
      >
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...spring.pop, delay: 0.1 }}
          className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground"
        >
          <Check className="size-6" />
        </motion.span>
        <h3 className="text-2xl font-semibold">{f.sentTitle}</h3>
        <p className="text-muted-foreground">{f.sentBody}</p>
        {state.message === "simulated" && (
          <p className="rounded-lg border border-border bg-black/40 p-3 font-mono text-xs text-muted-foreground">
            {f.simulated}
          </p>
        )}
        <Button variant="outline" size="pill" onClick={onReset} className="mt-2">
          {f.another}
        </Button>
      </motion.div>
    )
  }

  const errorFor = (name: ContactField) => state.errors?.[name] && f.errors[name]
  const formError =
    state.message === "notConfigured" || state.message === "failed" ? f.errors[state.message] : null

  return (
    <form action={action} noValidate className="flex h-full flex-col gap-5">
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="name"
          label={f.name}
          autoComplete="name"
          defaultValue={state.values?.name}
          error={errorFor("name")}
        />
        <Field
          name="email"
          type="email"
          label={f.email}
          autoComplete="email"
          defaultValue={state.values?.email}
          error={errorFor("email")}
        />
      </div>

      <fieldset>
        <legend id={topicId} className="mb-3 text-sm text-muted-foreground">
          {f.topic}
        </legend>
        <div className="flex flex-wrap gap-2">
          {f.topics.map((topic, i) => (
            <label key={topic} className="cursor-pointer">
              <input type="radio" name="topic" value={topic} defaultChecked={state.values ? state.values.topic === topic : i === 0} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors peer-checked:border-transparent peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 hover:text-foreground">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        name="message"
        label={f.message}
        placeholder={f.messagePlaceholder}
        multiline
        defaultValue={state.values?.message}
        error={errorFor("message")}
      />

      <AnimatePresence>
        {formError && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="overflow-hidden text-sm text-destructive"
          >
            {formError}
          </motion.p>
        )}
      </AnimatePresence>

      <Button type="submit" size="pill" disabled={pending} className="self-start">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={pending ? "pending" : "idle"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: ease.out }}
            className="inline-flex items-center gap-2"
          >
            {pending ? f.sending : f.send}
            {pending ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </Button>
    </form>
  )
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  multiline = false,
  defaultValue,
  error,
}: {
  name: ContactField
  label: string
  type?: string
  placeholder?: string
  autoComplete?: string
  multiline?: boolean
  defaultValue?: string
  error?: string | false | undefined
}) {
  const id = React.useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    placeholder: placeholder ?? " ",
    autoComplete,
    defaultValue,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "peer w-full rounded-2xl border bg-black/40 px-4 pt-6 pb-2 outline-none transition-colors placeholder:text-transparent focus:border-brand focus:placeholder:text-muted-foreground/60",
      error ? "border-destructive" : "border-border hover:border-white/25",
      multiline && "min-h-36 flex-1 resize-none"
    ),
  }

  return (
    // A multiline field grows to fill the remaining height of the form.
    <div className={cn("relative", multiline && "flex flex-1 flex-col")}>
      {multiline ? <textarea {...shared} /> : <input type={type} {...shared} />}
      {/* Floating label: sits inside the field until it has focus or content. */}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-2 left-4 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 pl-1 text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
