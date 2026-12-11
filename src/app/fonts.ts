import { Bodoni_Moda, Jost } from "next/font/google"
// import localFont from "next/font/local"

/**
 * Fonts live in ONE place. Both are self-hosted by next/font (no Google requests at runtime),
 * with size-adjusted fallbacks (adjustFontFallback) so font swap causes no layout shift.
 *
 * To switch to licensed fonts, see the commented `localFont` examples below and README → "Fonts".
 */

/** Display serif (didone): name, section titles, series titles, big numbers, footer. */
export const display = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"], // optical size 6–96: hairlines stay crisp at small and large sizes
  display: "swap",
  variable: "--font-display",
  preload: true,
  adjustFontFallback: true,
  fallback: ["Didot", "'Bodoni 72'", "Georgia", "serif"],
})

/** Geometric sans (Futura-like): body, menu, buttons, forms, labels, carousel caption. */
export const sans = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
  adjustFontFallback: true,
  fallback: ["'Futura PT'", "Futura", "system-ui", "sans-serif"],
})

/* ── Licensed alternative (Didot / Canela + Futura PT / Neue Haas Grotesk) ──────────────
 * 1. Put the .woff2 files into src/app/fonts/ (or any folder).
 * 2. Remove the two Google fonts above, uncomment, and keep the same export names + variables:
 *
 * export const display = localFont({
 *   src: [
 *     { path: "./fonts/Canela-Regular.woff2", weight: "400", style: "normal" },
 *     { path: "./fonts/Canela-RegularItalic.woff2", weight: "400", style: "italic" },
 *     { path: "./fonts/Canela-Medium.woff2", weight: "500", style: "normal" },
 *   ],
 *   variable: "--font-display",
 *   display: "swap",
 *   fallback: ["Didot", "'Bodoni 72'", "Georgia", "serif"],
 * })
 *
 * export const sans = localFont({
 *   src: [
 *     { path: "./fonts/FuturaPT-Light.woff2", weight: "300", style: "normal" },
 *     { path: "./fonts/FuturaPT-Book.woff2", weight: "400", style: "normal" },
 *     { path: "./fonts/FuturaPT-Medium.woff2", weight: "500", style: "normal" },
 *   ],
 *   variable: "--font-sans",
 *   display: "swap",
 *   fallback: ["'Futura PT'", "Futura", "system-ui", "sans-serif"],
 * })
 */
