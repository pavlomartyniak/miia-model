import { model } from "@/content/model"

export function Footer() {
  return (
    <footer className="bg-dark text-dark-text">
      <div className="container-page flex flex-col gap-3 py-8 t-label md:flex-row md:items-center md:justify-between">
        <p className="font-display text-[22px] leading-none text-white">
          {model.fullName}
        </p>
        <p>{model.cities.join(" · ")}</p>
        <p>© {model.year} All images courtesy of the photographers</p>
      </div>
    </footer>
  )
}
