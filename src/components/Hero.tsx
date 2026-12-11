import Link from "next/link"
import { HashLink } from "./HashLink"
import { model } from "@/content/model"
import { instagramDmUrl } from "@/lib/utils"
import { Photo } from "./Photo"
import { Stats } from "./Stats"
import { HeroCarousel } from "./HeroCarousel"

function Intro() {
  const ig = instagramDmUrl(
    model.contact.socials.find((s) => s.kind === "instagram")?.handle ?? "",
  )
  return (
    <div className="flex flex-col justify-start">
      <p
        className="anim-rise t-label flex items-center gap-2 font-medium"
        style={{ "--d": "0.15s" } as React.CSSProperties}
      >
        <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-ink" />
        Available for bookings · {model.season}
      </p>
      <h1
        className="h-display anim-rise mt-6"
        style={{ "--d": "0.3s" } as React.CSSProperties}
      >
        <span className="block whitespace-nowrap">{model.firstName}</span>
        <span className="block whitespace-nowrap">{model.lastName}</span>
      </h1>
      <div
        className="anim-rise mt-8 border-t border-ink"
        style={{ "--d": "0.45s" } as React.CSSProperties}
      >
        <Stats />
      </div>
      <div
        className="anim-rise mt-8 flex flex-col gap-3 md:flex-row"
        style={{ "--d": "0.6s" } as React.CSSProperties}
      >
        <HashLink href="/#contact" className="btn btn-primary">
          Request booking
        </HashLink>
        <Link
          href={ig ?? "/#contact"}
          className="btn btn-secondary"
          {...(ig ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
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
          Instagram Direct
        </Link>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section aria-label="Introduction">
      {/* Mobile: ladder carousel */}
      <div className="bg-hero-mobile pt-8 pb-2 md:hidden">
        <HeroCarousel slides={model.hero.slides} />
      </div>
      <div className="container-page pt-10 pb-0 md:hidden">
        <Intro />
      </div>

      {/* Desktop */}
      <div className="container-page hidden grid-cols-2 gap-10 pt-10 md:grid lg:gap-16">
        <div className="anim-zoom relative aspect-[4/5] overflow-hidden">
          <Photo
            photo={model.hero.portrait}
            label={model.hero.portraitLabel}
            sizes="(min-width: 1360px) 740px, 58vw"
            preload
          />
        </div>
        <Intro />
      </div>
    </section>
  )
}
