"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import type { Series } from "@/content/model"
import { EASE } from "@/lib/utils"
import { Lightbox } from "./Lightbox"
import { Photo } from "./Photo"
import { Reveal } from "./Reveal"

const INITIAL = 6

/** Natural-aspect masonry (2 columns on desktop): nothing is cropped, rhythm comes from the photos. */
export function SeriesGallery({ series }: { series: Series }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(INITIAL)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const visible = series.looks.slice(0, shown)
  const hasMore = shown < series.looks.length

  return (
    <>
      <ul className="gap-x-6 md:columns-2 lg:gap-x-8">
        {visible.map((look, i) => {
          const later = i >= INITIAL
          const p = look.photo
          const ratio = p?.width && p?.height ? p.width / p.height : 4 / 5
          const card = (
            <button
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open look ${i + 1} of ${series.looks.length}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden"
              style={{ aspectRatio: ratio }}
            >
              <span className="absolute inset-0 block transition-transform duration-[800ms] ease-brand [@media(hover:hover)]:group-hover:scale-[1.03]">
                <Photo
                  photo={look.photo}
                  label={look.label}
                  sizes="(min-width: 1360px) 640px, (min-width: 768px) 50vw, 100vw"
                  preload={i === 0}
                />
              </span>
            </button>
          )
          return (
            <li key={i} className="mb-6 break-inside-avoid lg:mb-8">
              {later ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: (i - INITIAL) * 0.08 }}
                >
                  {card}
                </motion.div>
              ) : (
                <Reveal delay={(i % 2) * 0.08}>{card}</Reveal>
              )}
            </li>
          )
        })}
      </ul>

      {hasMore ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="btn btn-secondary min-w-[200px]"
            onClick={() => setShown(series.looks.length)}
          >
            More
          </button>
        </div>
      ) : null}

      <Lightbox
        looks={series.looks}
        index={lightbox}
        onIndex={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </>
  )
}
