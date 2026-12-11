"use server"

import { Resend } from "resend"
import { bookingSchema, type BookingState } from "@/lib/booking"

export async function submitBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const raw = Object.fromEntries(
    ["name", "agency", "email", "details", "website"].map((k) => [
      k,
      String(formData.get(k) ?? ""),
    ]),
  )

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (raw.website) return { status: "success" }

  const parsed = bookingSchema.safeParse(raw)
  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      errors[key] ??= issue.message
    }
    return { status: "error", errors, values: raw }
  }

  const data = parsed.data
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.log("[booking] RESEND_API_KEY is not set — request logged only:", data)
    return { status: "success" }
  }

  const to = process.env.BOOKING_TO_EMAIL
  const from = process.env.BOOKING_FROM_EMAIL
  if (!to || !from) {
    console.error(
      "[booking] Set BOOKING_TO_EMAIL and BOOKING_FROM_EMAIL to deliver requests.",
      data,
    )
    return {
      status: "error",
      errors: {},
      message: "Booking is temporarily unavailable. Please email us directly.",
      values: raw,
    }
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Booking request — ${data.name}${data.agency ? ` (${data.agency})` : ""}`,
      text: [
        `Name: ${data.name}`,
        `Agency / brand: ${data.agency || "—"}`,
        `Email: ${data.email}`,
        "",
        data.details || "(no details)",
      ].join("\n"),
    })
    if (error) throw new Error(error.message)
    return { status: "success" }
  } catch (err) {
    console.error("[booking] send failed", err)
    return {
      status: "error",
      errors: {},
      message: "Something went wrong. Please try again.",
      values: raw,
    }
  }
}
