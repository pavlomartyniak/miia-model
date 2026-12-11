/** A value is a placeholder when it still contains a [bracketed] token. */
export const isPlaceholder = (value: string) => /\[[^\]]*\]/.test(value)

export const instagramUrl = (handle: string) =>
  isPlaceholder(handle) ? undefined : `https://instagram.com/${handle.replace(/^@/, "")}`

/** Opens a direct message thread with the account in Instagram. */
export const instagramDmUrl = (handle: string) =>
  isPlaceholder(handle) ? undefined : `https://ig.me/m/${handle.replace(/^@/, "")}`

export const EASE = [0.22, 1, 0.36, 1] as const

/** Neutral 1x1 #ECEBE8 pixel used as blur placeholder when a photo has no blurDataURL. */
export const DEFAULT_BLUR =
  "data:image/svg+xml;base64," +
  "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNFQ0VCRTgiLz48L3N2Zz4="

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "")
