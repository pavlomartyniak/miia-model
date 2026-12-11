import { imageMeta } from "./image-meta"

export type Photo = {
  /** Path inside /public, e.g. "/images/series-01-look-03.jpg" */
  src: string
  alt: string
  /** Tiny blur preview (data URL). A neutral default is used when omitted. */
  blurDataURL?: string
  /** Intrinsic size, used for the natural-aspect gallery layout */
  width?: number
  height?: number
}

export type Look = {
  photo?: Photo
  /** Label shown on the placeholder while the photo is missing */
  label: string
}

export type Series = {
  slug: string
  number: string
  /** Working editorial title — rename freely */
  title: string
  /** Optional real credits; shown only when set */
  brand?: string
  season?: string
  city?: string
  cover?: Photo
  looks: Look[]
}

export type HeroSlide = {
  photo?: Photo
  label: string
  caption: string
  /** slug of the series this slide opens */
  seriesSlug: string
}

export type Measurement = { label: string; cm: number }

const photo = (file: string, alt: string): Photo => {
  const m = imageMeta[file]
  return { src: `/images/${file}`, alt, blurDataURL: m?.blur, width: m?.w, height: m?.h }
}

/** Series files are named series-NN-look-MM.jpg (see README). */
const makeSeries = (n: number, title: string, count: number, coverLook = 1): Series => {
  const number = String(n).padStart(2, "0")
  const looks: Look[] = Array.from({ length: count }, (_, i) => {
    const k = String(i + 1).padStart(2, "0")
    return {
      photo: photo(
        `series-${number}-look-${k}.jpg`,
        `Solomiia Martyniak — ${title}, look ${i + 1}`,
      ),
      label: `Series ${number} — look ${k}`,
    }
  })
  return {
    slug: `series-${number}`,
    number,
    title,
    cover: looks[coverLook - 1].photo,
    looks,
  }
}

/**
 * Organised photo series (files already in /public/images). Flip to `true` to publish them
 * in the Runway section and Digitals; until then both sections show empty placeholders.
 */
const PUBLISH_PHOTOS = false

const readyRunway: Series[] = [
  makeSeries(1, "Desert Gowns", 6),
  makeSeries(2, "Low Key", 8),
  makeSeries(3, "Monochrome", 13),
  makeSeries(4, "Blue Hour", 12),
  makeSeries(5, "Studio Leather", 7),
  makeSeries(6, "Evening", 6),
  makeSeries(7, "White Space", 7, 5),
  makeSeries(8, "Black Jacket", 7),
  makeSeries(9, "Autumn Tailoring", 10),
  makeSeries(10, "Brown Lace", 7, 3),
  makeSeries(11, "Soft Light", 9),
  makeSeries(12, "Avant-garde", 6),
]

const emptySeries = (n: number): Series => {
  const number = String(n).padStart(2, "0")
  return {
    slug: `series-${number}`,
    number,
    title: "[Fashion house] — [Season]",
    looks: Array.from({ length: 6 }, (_, i) => ({
      label: `Series ${number} — look ${String(i + 1).padStart(2, "0")}`,
    })),
  }
}

const runway: Series[] = PUBLISH_PHOTOS ? readyRunway : [1, 2, 3].map(emptySeries)

export const model = {
  firstName: "Solomiia",
  lastName: "Martyniak",
  fullName: "Solomiia Martyniak",
  jobTitle: "Fashion model",
  season: "Spring–Summer 2027",
  year: 2027,
  cities: ["Paris", "Milan", "New York"],

  hero: {
    portrait: photo(
      "series-01-look-02.jpg",
      "Solomiia Martyniak in a black cut-out gown, full-length portrait",
    ) as Photo | undefined,
    portraitLabel: "Hero portrait — full length",
    description:
      "Portfolio of Solomiia Martyniak, fashion model. Runway, digitals and booking.",
    slides: [
      {
        label: "Slide 01",
        photo: photo(
          "series-01-look-02.jpg",
          "Solomiia Martyniak in a black cut-out gown",
        ),
        caption: "Where Fashion Becomes an Expression of Individuality",
        seriesSlug: "series-01",
      },
      {
        label: "Slide 02",
        photo: runway[1].cover,
        caption: runway[1].title,
        seriesSlug: "series-02",
      },
      {
        label: "Slide 03",
        photo: runway[2].cover,
        caption: runway[2].title,
        seriesSlug: "series-03",
      },
    ] satisfies HeroSlide[],
  },

  /** Four headline stats under the name (cm) */
  stats: [
    { label: "Height", cm: 178 },
    { label: "Bust", cm: 82 },
    { label: "Waist", cm: 60 },
    { label: "Hips", cm: 89 },
  ] satisfies Measurement[],

  details: {
    shoe: "39 EU",
    hair: "Brown",
    eyes: "Green",
  },

  runway,

  digitals: {
    updated: "[date]",
    items: [
      {
        label: "Full length",
        note: "Front, full length",
        photo: (PUBLISH_PHOTOS
          ? photo("digitals-full-length.jpg", "Digitals — full length")
          : undefined) as Photo | undefined,
      },
      {
        label: "Profile",
        note: "Profile",
        photo: (PUBLISH_PHOTOS
          ? photo("digitals-profile.jpg", "Digitals — profile")
          : undefined) as Photo | undefined,
      },
      {
        label: "Face",
        note: "Face, front",
        photo: (PUBLISH_PHOTOS
          ? photo("digitals-face.jpg", "Digitals — face")
          : undefined) as Photo | undefined,
      },
      {
        label: "Waist up",
        note: "Waist up",
        photo: (PUBLISH_PHOTOS
          ? photo("digitals-waist-up.jpg", "Digitals — waist up")
          : undefined) as Photo | undefined,
      },
    ],
  },

  walk: {
    caption: "30 sec intro to camera",
    placeholder: "Video still — runway walk",
    /** e.g. "/videos/runway-walk.mp4" */
    video: undefined as string | undefined,
    /** e.g. "/images/runway-walk-poster.jpg" */
    poster: undefined as Photo | undefined,
  },

  contact: {
    photo: photo(
      "series-03-look-07.jpg",
      "Solomiia Martyniak, black and white portrait",
    ) as Photo | undefined,
    /** Social networks; add more entries as needed (handle without URL). */
    socials: [
      { label: "Instagram", handle: "@miia.solo", kind: "instagram" },
      {
        label: "Telegram",
        handle: "@miiasoloo",
        kind: "telegram",
        url: "https://t.me/miiasoloo",
      },
    ] as {
      label: string
      handle: string
      kind: "instagram" | "telegram" | "other"
      url?: string
    }[],
  },
}

export type Model = typeof model

export const getSeries = (slug: string) => model.runway.find((s) => s.slug === slug)
