import { model } from "@/content/model"
import { RunwayGrid } from "./RunwayGrid"
import { SectionHeading } from "./SectionHeading"

export function Runway() {
  return (
    <section
      id="runway"
      className="container-page section"
      aria-labelledby="runway-title"
    >
      <SectionHeading
        id="runway-title"
        title="Runway"
        aside="Shows as series · open a cover to see the looks"
      />
      <RunwayGrid series={model.runway} />
    </section>
  )
}
