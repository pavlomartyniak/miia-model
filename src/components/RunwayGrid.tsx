"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import type { Series } from "@/content/model"
import { EASE } from "@/lib/utils"
import { Photo } from "./Photo"
import { Reveal } from "./Reveal"

const INITIAL = 6

function Card({ s }: { s: Series }) {
  const credit = [s.brand, s.season].filter(Boolean).join(" — ")
  return (
    <Link href={`/runway/${s.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-placeholder">
        <div className="absolute inset-0 transition-transform duration-[800ms] ease-brand will-change-transform [@media(hover:hover)]:group-hover:scale-[1.03]">
          <Photo
            photo={s.cover}
            label={`Series ${s.number} — cover`}
            sizes="(min-width: 1360px) 427px, (min-width: 768px) 33vw, 100vw"
          />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="t-label text-muted">
            Series {s.number} · {s.looks.length} looks
          </p>
          <h3 className="t-series mt-1 font-display">{s.title}</h3>
          {credit ? <p className="t-label mt-1 text-muted">{credit}</p> : null}
        </div>
        <span className="link-underline mt-px shrink-0">View series</span>
      </div>
    </Link>
  )
}

export function RunwayGrid({ series }: { series: Series[] }) {
  const reduce = useReducedMotion()
  const [all, setAll] = useState(false)
  const shown = all ? series : series.slice(0, INITIAL)
  return (
    <>
      <ul className="mt-10 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-x-5 md:gap-y-14 lg:gap-x-6">
        {shown.map((s, i) => (
          <li key={s.slug}>
            {i < INITIAL ? (
              <Reveal delay={(i % 3) * 0.08}>
                <Card s={s} />
              </Reveal>
            ) : (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                  delay: ((i - INITIAL) % 3) * 0.08,
                }}
              >
                <Card s={s} />
              </motion.div>
            )}
          </li>
        ))}
      </ul>
      {!all && series.length > INITIAL ? (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            className="btn btn-secondary min-w-[220px]"
            onClick={() => setAll(true)}
          >
            All series ({series.length})
          </button>
        </div>
      ) : null}
    </>
  )
}
