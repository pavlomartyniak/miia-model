import Image from "next/image"
import type { Photo as PhotoData } from "@/content/model"
import { DEFAULT_BLUR } from "@/lib/utils"

type Props = {
  photo?: PhotoData
  /** Placeholder label (also its accessible name) while the photo is missing */
  label: string
  sizes: string
  preload?: boolean
  fit?: "cover" | "contain"
  tone?: "light" | "dark"
  className?: string
}

/** Fills its (relatively positioned) parent. Renders a visible placeholder when no photo is set. */
export function Photo({
  photo,
  label,
  sizes,
  preload,
  fit = "cover",
  tone = "light",
  className = "",
}: Props) {
  if (!photo) {
    return (
      <div
        role="img"
        aria-label={label}
        className={`absolute inset-0 flex items-center justify-center px-4 text-center text-sm ${
          tone === "dark" ? "bg-dark-tile text-dark-text" : "bg-placeholder text-muted"
        }`}
      >
        {label}
      </div>
    )
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      placeholder="blur"
      blurDataURL={photo.blurDataURL ?? DEFAULT_BLUR}
      className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
    />
  )
}
