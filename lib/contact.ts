"use server"

import { site } from "@/content/site"

export type ContactField = "name" | "email" | "message"

/** `message` is a code the client maps to translated copy. */
export type ContactState = {
  status: "idle" | "success" | "error"
  message?: "sent" | "simulated" | "invalid" | "notConfigured" | "failed"
  errors?: Partial<Record<ContactField, true>>
  /** Echoed back on error so the form can keep what was typed (React resets forms after actions). */
  values?: Record<ContactField | "topic", string>
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const field = (data: FormData, key: string) => {
  const value = data.get(key)
  return typeof value === "string" ? value.trim() : ""
}

/**
 * Validates and delivers a contact message through Resend's REST API.
 * Env: RESEND_API_KEY (required to deliver), CONTACT_FROM (verified sender, optional).
 * Without a key, development simulates success and logs; production reports `notConfigured`
 * so a message is never silently dropped.
 */
export async function sendContact(_prev: ContactState, data: FormData): Promise<ContactState> {
  // Honeypot: real people never see or fill this field.
  if (field(data, "company")) return { status: "success", message: "sent" }

  const name = field(data, "name")
  const email = field(data, "email")
  const message = field(data, "message")
  const topic = field(data, "topic")

  const values = { name, email, message, topic }

  const errors: ContactState["errors"] = {}
  if (name.length < 2 || name.length > 100) errors.name = true
  if (!EMAIL.test(email) || email.length > 200) errors.email = true
  if (message.length < 10 || message.length > 5000) errors.message = true
  if (Object.keys(errors).length) return { status: "error", message: "invalid", errors, values }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY is not set; message NOT delivered.", { name, email, topic })
      return { status: "success", message: "simulated" }
    }
    return { status: "error", message: "notConfigured", values }
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: site.email,
        reply_to: email,
        subject: `Portfolio: ${topic || "contact"} from ${name}`,
        text: `${message}\n\nFrom: ${name} <${email}>${topic ? `\nTopic: ${topic}` : ""}`,
      }),
    })
    if (!res.ok) {
      console.error("[contact] Resend responded", res.status, await res.text())
      return { status: "error", message: "failed", values }
    }
    return { status: "success", message: "sent" }
  } catch (error) {
    console.error("[contact] delivery failed", error)
    return { status: "error", message: "failed", values }
  }
}
