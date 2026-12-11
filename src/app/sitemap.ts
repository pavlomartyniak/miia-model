import type { MetadataRoute } from "next"
import { model } from "@/content/model"
import { siteUrl } from "@/lib/utils"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...model.runway.map((s) => ({
      url: `${siteUrl}/runway/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
