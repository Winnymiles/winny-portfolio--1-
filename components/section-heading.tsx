"use client"

import { motion } from "framer-motion"
import type React from "react"

export function SectionHeading({
  index,
  label,
  title,
  children,
}: {
  index: string
  label: string
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-80px" }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="eyebrow">
          {index} — {label}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] max-w-3xl">{title}</h2>
      {children && (
        <p className="mt-5 text-muted-foreground max-w-2xl leading-relaxed">{children}</p>
      )}
    </motion.div>
  )
}
