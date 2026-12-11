import { model } from "@/content/model"

export function Stats() {
  return (
    <dl className="grid grid-cols-4 border-b border-line py-5">
      {model.stats.map((s) => (
        <div key={s.label}>
          <dt className="t-label text-muted">{s.label}</dt>
          <dd className="t-number mt-1 font-display">{s.cm}</dd>
        </div>
      ))}
    </dl>
  )
}
