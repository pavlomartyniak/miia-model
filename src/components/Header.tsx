"use client"

import Link from "next/link"
import { HashLink } from "./HashLink"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { model } from "@/content/model"
import { EASE } from "@/lib/utils"

const NAV = [
  { href: "/#runway", label: "Runway" },
  { href: "/#digitals", label: "Digitals" },
  { href: "/#stats", label: "Stats" },
  { href: "/#contact", label: "Contact" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <header className="anim-header sticky top-0 z-[70] border-b border-line bg-white/80 backdrop-blur-md">
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-[26px] leading-none"
            onClick={() => setOpen(false)}
          >
            {model.fullName}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
            {NAV.map((n) => (
              <HashLink key={n.href} href={n.href} className="t-ui">
                {n.label}
              </HashLink>
            ))}
          </nav>

          <HashLink
            href="/#contact"
            className="btn btn-primary hidden !min-h-[44px] !px-5 !text-[13px] md:inline-flex"
          >
            Book {model.firstName}
          </HashLink>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col bg-white px-5 pt-[72px] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col justify-center gap-6"
            >
              {NAV.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.08 }}
                >
                  <HashLink
                    href={n.href}
                    className="font-display text-[52px] leading-none"
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </HashLink>
                </motion.div>
              ))}
            </nav>
            <div className="pb-10">
              <HashLink
                href="/#contact"
                className="btn btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Book {model.firstName}
              </HashLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
