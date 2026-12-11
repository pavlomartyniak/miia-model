import { Contact } from "@/components/Contact"
import { Digitals } from "@/components/Digitals"
import { Hero } from "@/components/Hero"
import { ModelStats } from "@/components/ModelStats"
import { Runway } from "@/components/Runway"
import { WalkMotion } from "@/components/WalkMotion"
import { model } from "@/content/model"
import { instagramUrl, siteUrl } from "@/lib/utils"

function personJsonLd() {
  const ig = model.contact.socials.find((x) => x.kind === "instagram")
  const igUrl = ig ? instagramUrl(ig.handle) : undefined
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: model.fullName,
    jobTitle: model.jobTitle,
    url: siteUrl,
    image: model.hero.portrait ? `${siteUrl}${model.hero.portrait.src}` : undefined,
    height: { "@type": "QuantitativeValue", value: model.stats[0].cm, unitCode: "CMT" },
    sameAs: igUrl ? [igUrl] : undefined,
  }
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Runway />
      <Digitals />
      <ModelStats />
      <WalkMotion />
      <Contact />
    </>
  )
}
