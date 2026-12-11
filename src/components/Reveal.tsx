"use client"

import { motion, useReducedMotion } from "motion/react"
import { EASE } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  delay?: number
  className?: string
}

/** Fade + rise once when entering the viewport. Instant when reduced motion is requested. */
export function Reveal({ children, delay = 0, className }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
