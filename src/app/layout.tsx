import type { Metadata, Viewport } from "next"
import { display, sans } from "./fonts"
import "./globals.css"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { model } from "@/content/model"
import { siteUrl } from "@/lib/utils"

const title = `${model.fullName} — Fashion model`
const description = model.hero.description
const ogImage = model.hero.portrait?.src

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${model.fullName}` },
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: model.fullName,
    images: ogImage ? [{ url: ogImage, alt: model.hero.portrait?.alt }] : undefined,
  },
  twitter: {
    card: ogImage ? "summary_large_image" : "summary",
    title,
    description,
    images: ogImage ? [ogImage] : undefined,
  },
}

export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
