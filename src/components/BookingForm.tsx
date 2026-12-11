"use client"

import { useActionState } from "react"
import { submitBooking } from "@/app/actions"
import { model } from "@/content/model"
import type { BookingState } from "@/lib/booking"
import { instagramDmUrl } from "@/lib/utils"

const initial: BookingState = { status: "idle" }

function Field({
  name,
  label,
  type = "text",
  error,
  defaultValue,
  autoComplete,
  multiline,
}: {
  name: string
  label: string
  type?: string
  error?: string
  defaultValue?: string
  autoComplete?: string
  multiline?: boolean
}) {
  const id = `f-${name}`
  const common = {
    id,
    name,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : undefined,
    // No outline/box on focus: the underline thickens and turns white instead.
    className:
      "mt-1 w-full rounded-none border-0 border-b border-dark-text/60 bg-transparent py-3 text-base text-white outline-none transition-colors focus:border-white focus:shadow-[0_1px_0_0_#fff] focus-visible:outline-none",
  }
  return (
    <div>
      <label htmlFor={id} className="t-label text-dark-text">
        {label}
      </label>
      {multiline ? (
        <textarea {...common} rows={3} className={`${common.className} resize-y`} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} />
      )}
      {error ? (
        <p id={`${id}-err`} className="mt-1 text-[13px] text-[#FF8A80]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const icons = {
  instagram: (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  ),
  telegram: (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M21 4 3 11l5.5 2L10 19l3-3.5 4.5 3.5L21 4Z" />
    </svg>
  ),
}

/** Alternatives to the form: write straight to the model. */
function DirectButtons() {
  const social = (kind: "instagram" | "telegram") =>
    model.contact.socials.find((x) => x.kind === kind)
  const ig = social("instagram")
  const tg = social("telegram")
  const links = [
    {
      key: "ig",
      label: "Instagram Direct",
      url: ig ? instagramDmUrl(ig.handle) : undefined,
      icon: icons.instagram,
    },
    { key: "tg", label: "Telegram", url: tg?.url, icon: icons.telegram },
  ].filter((l) => l.url)
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {links.map((l) => (
        <a
          key={l.key}
          href={l.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn w-full border-white text-white [@media(hover:hover)]:hover:bg-white/10"
        >
          {l.icon}
          {l.label}
        </a>
      ))}
    </div>
  )
}

export function BookingForm() {
  const [state, action, pending] = useActionState(submitBooking, initial)

  if (state.status === "success") {
    return (
      <div role="status" className="on-dark bg-dark p-8 text-white md:p-12">
        <p className="font-display text-[32px] leading-tight">
          Thank you — request sent.
        </p>
        <p className="mt-3 text-dark-text">We will get back to you shortly.</p>
      </div>
    )
  }

  const errors = state.status === "error" ? state.errors : {}
  const v = state.status === "error" ? state.values : {}

  return (
    <div className="on-dark bg-dark p-6 text-white sm:p-8 md:p-12">
      <h3 className="font-display text-[28px] leading-tight md:text-[32px]">
        Booking request
      </h3>
      <p className="mt-2 text-dark-text">Send a request here, or write directly.</p>

      <form
        action={action}
        noValidate
        className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2"
      >
        <Field
          name="name"
          label="Name"
          error={errors.name}
          defaultValue={v.name}
          autoComplete="name"
        />
        <Field
          name="agency"
          label="Agency / brand"
          error={errors.agency}
          defaultValue={v.agency}
          autoComplete="organization"
        />
        <div className="sm:col-span-2">
          <Field
            name="email"
            label="Email"
            type="email"
            error={errors.email}
            defaultValue={v.email}
            autoComplete="email"
          />
        </div>
        <div className="sm:col-span-2">
          <Field
            name="details"
            label="Project details"
            multiline
            error={errors.details}
            defaultValue={v.details}
          />
        </div>
        {/* honeypot */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={pending}
            className="btn w-full border-white bg-white text-ink [@media(hover:hover)]:hover:bg-placeholder"
          >
            {pending ? "Sending…" : "Send booking request"}
          </button>
          {state.status === "error" && state.message ? (
            <p role="alert" className="mt-3 text-[13px] text-[#FF8A80]">
              {state.message}
            </p>
          ) : null}
        </div>
      </form>

      <div className="t-label my-6 flex items-center gap-4 text-dark-text" aria-hidden>
        <span className="h-px flex-1 bg-white/20" />
        or write directly
        <span className="h-px flex-1 bg-white/20" />
      </div>
      <DirectButtons />
    </div>
  )
}
