import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SeriesGallery } from "@/components/SeriesGallery"
import { getSeries, model } from "@/content/model"

export function generateStaticParams() {
  return model.runway.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/runway/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const s = getSeries(slug)
  if (!s) return {}
  const title = `Series ${s.number} · ${s.title}`
  const image = s.cover?.src ?? model.hero.portrait?.src
  return {
    title,
    description: `${model.fullName}, runway series ${s.number}: ${s.looks.length} looks.`,
    alternates: { canonical: `/runway/${s.slug}` },
    openGraph: { title, images: image ? [image] : undefined },
  }
}

export default async function SeriesPage({ params }: PageProps<"/runway/[slug]">) {
  const { slug } = await params
  const series = getSeries(slug)
  if (!series) notFound()

  const idx = model.runway.findIndex((s) => s.slug === slug)
  const prev = model.runway[(idx - 1 + model.runway.length) % model.runway.length]
  const next = model.runway[(idx + 1) % model.runway.length]

  return (
    <article className="container-page pt-8 pb-24 md:pt-12 md:pb-28">
      <Link href="/#runway" className="link-underline">
        ← Back to all series
      </Link>
      <header className="mt-10 border-t border-ink pt-6 md:mt-14">
        <p className="t-label text-muted">
          Series {series.number} · {series.looks.length} looks
          {[series.brand, series.season, series.city]
            .filter(Boolean)
            .map((v) => ` · ${v}`)}
        </p>
        <h1 className="h-contact mt-2">{series.title}</h1>
      </header>

      <div className="mt-10 md:mt-16">
        <SeriesGallery series={series} />
      </div>

      <nav
        aria-label="Series navigation"
        className="mt-20 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between"
      >
        <Link href="/#runway" className="btn btn-secondary">
          Back to all series
        </Link>
        <div className="t-ui flex justify-between gap-8 md:justify-end">
          <Link href={`/runway/${prev.slug}`}>← {prev.title}</Link>
          <Link href={`/runway/${next.slug}`}>{next.title} →</Link>
        </div>
      </nav>
    </article>
  )
}
