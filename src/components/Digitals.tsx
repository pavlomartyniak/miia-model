import { HashLink } from "./HashLink"
import { model } from "@/content/model"
import { Photo } from "./Photo"
import { Reveal } from "./Reveal"

export function Digitals() {
  const d = model.digitals
  return (
    <section
      id="digitals"
      className="on-dark bg-dark text-dark-text"
      aria-labelledby="digitals-title"
    >
      <div className="container-page section">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="digitals-title" className="h2 text-white">
                Digitals
              </h2>
              <p className="mt-3 max-w-[34ch] text-[15px]">
                No makeup, natural light, no retouching. Updated every month — last update{" "}
                {d.updated}.
              </p>
            </div>
            <HashLink
              href="/#contact"
              className="link-underline self-start text-white md:self-auto"
            >
              Request full digitals set
            </HashLink>
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-[10px]">
          {d.items.map((it, i) => (
            <li key={it.label}>
              <Reveal delay={i * 0.08}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden bg-dark-tile md:aspect-[3/4.2]">
                    <Photo
                      photo={it.photo}
                      label={it.note}
                      tone="dark"
                      sizes="(min-width: 1360px) 310px, (min-width: 768px) 25vw, 50vw"
                    />
                  </div>
                  <figcaption className="t-label mt-3">{it.label}</figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
