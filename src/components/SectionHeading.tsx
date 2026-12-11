import { Reveal } from "./Reveal"

type Props = {
  id?: string
  title: string
  aside?: React.ReactNode
  tone?: "light" | "dark"
  as?: "h1" | "h2"
}

/** Thin black rule above the heading of every section. */
export function SectionHeading({
  id,
  title,
  aside,
  tone = "light",
  as: Tag = "h2",
}: Props) {
  return (
    <Reveal>
      <div
        className={`flex flex-col gap-3 border-t pt-6 md:flex-row md:items-end md:justify-between ${
          tone === "dark" ? "border-dark-text" : "border-ink"
        }`}
      >
        <Tag id={id} className="h2">
          {title}
        </Tag>
        {aside ? (
          <p className={`t-label ${tone === "dark" ? "text-dark-text" : "text-muted"}`}>
            {aside}
          </p>
        ) : null}
      </div>
    </Reveal>
  )
}
