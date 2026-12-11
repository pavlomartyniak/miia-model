"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

type Props = Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }

/**
 * Link to "/#section". Next.js does not re-scroll when the hash is already in the URL,
 * so on the home page we scroll to the section ourselves; elsewhere it is a normal navigation.
 */
export function HashLink({ href, onClick, ...props }: Props) {
  const pathname = usePathname()
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || pathname !== "/" || !href.startsWith("/#")) return
        const el = document.getElementById(href.slice(2))
        if (!el) return
        e.preventDefault()
        el.scrollIntoView() // honours CSS scroll-behavior (smooth, off for reduced motion)
        history.replaceState(null, "", href)
      }}
    />
  )
}
