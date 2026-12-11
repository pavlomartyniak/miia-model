import { model } from "@/content/model"
import { instagramUrl, isPlaceholder } from "@/lib/utils"
import { Photo } from "./Photo"
import { BookingForm } from "./BookingForm"
import { Reveal } from "./Reveal"

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="t-label text-muted">{label}</dt>
      <dd className="mt-1 text-base font-medium break-words">{children}</dd>
    </div>
  )
}

export function Contact() {
  const c = model.contact
  return (
    <section
      id="contact"
      className="container-page section"
      aria-labelledby="contact-title"
    >
      <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
        <Reveal className="flex flex-col">
          <h2 id="contact-title" className="h-contact">
            Let&apos;s work
            <br />
            <em className="italic">together</em>
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-ink pt-6">
            <Item label="Social">
              <ul className="space-y-1">
                {c.socials.map((s) => {
                  const url =
                    s.url ?? (s.kind === "instagram" ? instagramUrl(s.handle) : undefined)
                  return (
                    <li key={s.label}>
                      <span className="text-muted">{s.label} · </span>
                      {url && !isPlaceholder(s.handle) ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-4 hover:underline"
                        >
                          {s.handle}
                        </a>
                      ) : (
                        s.handle
                      )}
                    </li>
                  )
                })}
              </ul>
            </Item>
          </dl>
          {/* fills the column beside the taller form */}
          <div className="relative mt-10 hidden min-h-[360px] flex-1 md:block">
            <Photo
              photo={model.contact.photo}
              label="Contact portrait"
              sizes="(min-width: 1360px) 620px, 50vw"
              fit="contain"
              className="object-left"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  )
}
