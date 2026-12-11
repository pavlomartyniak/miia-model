"use client"

import { useCallback, useEffect, useRef } from "react"
import { AnimatePresence, motion } from "motion/react"
import type { Look } from "@/content/model"
import { EASE } from "@/lib/utils"
import { Photo } from "./Photo"

type Props = {
  looks: Look[]
  index: number | null
  onIndex: (i: number) => void
  onClose: () => void
}

export function Lightbox({ looks, index, onIndex, onClose }: Props) {
  const open = index !== null
  const closeRef = useRef<HTMLButtonElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const count = looks.length

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return
      onIndex((index + dir + count) % count)
    },
    [index, count, onIndex],
  )

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
      else if (e.key === "Tab" && rootRef.current) {
        const f = rootRef.current.querySelectorAll<HTMLElement>("button")
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [open, go, onClose])

  const look = index !== null ? looks[index] : null

  return (
    <AnimatePresence>
      {look && index !== null ? (
        <motion.div
          ref={rootRef}
          role="dialog"
          aria-modal="true"
          aria-label="Series gallery"
          className="on-dark fixed inset-0 z-[80] flex flex-col bg-dark text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between px-5 md:px-10">
            <p className="text-sm tabular-nums" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex min-h-[44px] items-center px-2 text-sm font-medium"
            >
              Close
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <motion.div
              key={index}
              className="absolute inset-0 flex touch-pan-y items-center justify-center px-5 md:px-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) go(1)
                else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
              }}
            >
              <div
                className={
                  look.photo
                    ? "relative h-full w-full"
                    : "relative aspect-[4/5] h-full max-h-[78vh] max-w-full"
                }
              >
                <Photo
                  photo={look.photo}
                  label={look.label}
                  tone="dark"
                  fit="contain"
                  sizes="100vw"
                />
              </div>
            </motion.div>

            <button
              type="button"
              aria-label="Previous look"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-1 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl md:flex"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next look"
              onClick={() => go(1)}
              className="absolute top-1/2 right-1 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-3xl md:flex"
            >
              →
            </button>
          </div>
          <div className="h-6 shrink-0" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
