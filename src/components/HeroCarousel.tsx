"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { motion, useReducedMotion } from "motion/react"
import type { HeroSlide } from "@/content/model"
import { Photo } from "./Photo"

type Props = { slides: HeroSlide[] }

const SIDE_SCALE = 0.65
const SIDE_OPACITY = 0.9
const LEFT_SHIFT = 35 // % of the active slide height, previous slide
const RIGHT_SHIFT = 20 // % of the active slide height, next slide
const AUTOPLAY_MS = 5000

/**
 * Editorial "ladder" carousel (mobile). Embla handles drag, snap and loop;
 * each slide's transform/opacity is interpolated from scroll progress without React re-renders.
 */
export function HeroCarousel({ slides: source }: Props) {
  // Embla's loop needs enough slides to fill the view at this tight pitch: repeat up to >= 6
  const copies = Math.ceil(6 / source.length)
  const slides = Array.from({ length: copies }, () => source).flat()
  const n = source.length
  const reduce = useReducedMotion()
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" })
  const [selected, setSelected] = useState(0)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const paused = useRef(false)

  const tween = useCallback(() => {
    if (!embla) return
    const engine = embla.internalEngine()
    const progress = embla.scrollProgress()
    const snaps = embla.scrollSnapList()
    const n = snaps.length

    snaps.forEach((snap, snapIndex) => {
      let diff = snap - progress
      engine.slideRegistry[snapIndex].forEach((slideIndex) => {
        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((lp) => {
            const target = lp.target()
            if (slideIndex === lp.index && target !== 0) {
              const sign = Math.sign(target)
              if (sign === -1) diff = snap - (1 + progress)
              if (sign === 1) diff = snap + (1 - progress)
            }
          })
        }
        // d < 0: slide sits left of centre (previous); d > 0: right (next)
        const d = Math.max(-1, Math.min(1, diff * n))
        const t = Math.abs(d)
        const scale = 1 - (1 - SIDE_SCALE) * t
        const opacity = 1 - (1 - SIDE_OPACITY) * t
        const y = (d < 0 ? LEFT_SHIFT : RIGHT_SHIFT) * t
        const el = slideRefs.current[slideIndex]
        if (el) {
          el.style.transform = `translate3d(0, ${y}%, 0) scale(${scale})`
          el.style.opacity = String(opacity)
        }
      })
    })
  }, [embla])

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setSelected(embla.selectedScrollSnap())
    tween()
    onSelect()
    embla
      .on("scroll", tween)
      .on("reInit", tween)
      .on("resize", tween)
      .on("select", onSelect)
    return () => {
      embla
        .off("scroll", tween)
        .off("reInit", tween)
        .off("resize", tween)
        .off("select", onSelect)
    }
  }, [embla, tween])

  // Autoplay every 5s; paused on touch / hover / focus; disabled for reduced motion
  useEffect(() => {
    if (!embla || reduce) return
    const id = window.setInterval(() => {
      if (!paused.current && !document.hidden) embla.scrollNext()
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [embla, reduce])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      embla?.scrollPrev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      embla?.scrollNext()
    }
  }

  const setPaused = (v: boolean) => {
    paused.current = v
  }
  const active = slides[selected] ?? slides[0]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured series"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerCancel={() => setPaused(false)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* bottom padding keeps the lowered neighbours inside the clipped viewport */}
      <div ref={emblaRef} className="overflow-hidden pb-[20vw]">
        <div className="flex touch-pan-y">
          {slides.map((slide, i) => {
            const isActive = i === selected
            const body = (
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Photo
                  photo={slide.photo}
                  label={`${slide.label} — ${isActive ? "active" : "preview"}`}
                  sizes="75vw"
                  preload={i === 0}
                />
              </div>
            )
            return (
              <div
                key={`${slide.label}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(i % n) + 1} of ${n}`}
                className="min-w-0"
                style={{ flex: "0 0 75%", marginRight: "-13%" }}
              >
                <div
                  ref={(el) => {
                    slideRefs.current[i] = el
                  }}
                  className="will-change-transform"
                >
                  {isActive ? (
                    <Link
                      href={`/runway/${slide.seriesSlug}`}
                      className="block"
                      draggable={false}
                    >
                      {body}
                      <span className="sr-only">Open series: {slide.caption}</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="block w-full"
                      aria-label={`Show slide ${(i % n) + 1}`}
                      onClick={() => embla?.scrollTo(i)}
                    >
                      {body}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* caption: 24px under the active photo, right edge aligned with it */}
      <div
        className="-mt-[calc(20vw-24px)] pr-[12.5%] pl-5 text-right"
        aria-live="polite"
        aria-atomic="true"
      >
        <motion.p
          key={selected}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="ml-auto max-w-[80%] font-raleway text-base leading-[1.4] font-light text-caption"
        >
          {active.caption}
        </motion.p>
      </div>
      <div className="h-6" />
    </div>
  )
}
