"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { model } from "@/content/model"
import { DEFAULT_BLUR } from "@/lib/utils"
import { Reveal } from "./Reveal"
import { SectionHeading } from "./SectionHeading"

export function WalkMotion() {
  const { video, poster, placeholder, caption } = model.walk
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  // Load the video file only when the block reaches the viewport
  useEffect(() => {
    const el = ref.current
    if (!el || !video) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: "200px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [video])

  return (
    <section
      id="walk"
      className="container-page pb-24 md:pb-28"
      aria-labelledby="walk-title"
    >
      <SectionHeading id="walk-title" title="Runway walk" aside={caption} />
      <Reveal>
        <div
          ref={ref}
          className="relative mt-10 aspect-[21/9] overflow-hidden bg-placeholder md:mt-12"
        >
          {video ? (
            inView ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={video}
                poster={poster?.src}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-label={caption}
              />
            ) : poster ? (
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={poster.blurDataURL ?? DEFAULT_BLUR}
                className="object-cover"
              />
            ) : null
          ) : (
            <div
              role="img"
              aria-label={placeholder}
              className="absolute inset-0 flex items-center justify-center text-sm text-muted"
            >
              {placeholder}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
