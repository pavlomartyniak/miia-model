import { model } from "@/content/model"
import { Reveal } from "./Reveal"

export function ModelStats() {
  const extra = [
    { label: "Shoe", value: model.details.shoe },
    { label: "Hair", value: model.details.hair },
    { label: "Eyes", value: model.details.eyes },
  ]
  return (
    <section id="stats" className="container-page section" aria-labelledby="stats-title">
      <div className="grid gap-10 md:grid-cols-[1fr_2.7fr] md:gap-16">
        <Reveal>
          <h2 id="stats-title" className="h2">
            Stats
          </h2>
          <p className="mt-4 max-w-[28ch] text-muted">
            Current model stats, in centimetres.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <dl className="grid grid-cols-2 border-t border-ink md:grid-cols-4">
            {model.stats.map((s) => (
              <div key={s.label} className="border-b border-line py-5 pr-4">
                <dt className="t-label text-muted">{s.label}</dt>
                <dd className="t-number mt-1 font-display">{s.cm} cm</dd>
              </div>
            ))}
            {extra.map((s) => (
              <div key={s.label} className="border-b border-line py-5 pr-4">
                <dt className="t-label text-muted">{s.label}</dt>
                <dd className="t-number mt-1 font-display">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
