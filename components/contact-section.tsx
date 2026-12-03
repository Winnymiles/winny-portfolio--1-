"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight, ArrowDown } from "lucide-react"

const links = [
  { label: "Email", value: "kameniwinny@ieee.org", href: "mailto:kameniwinny@ieee.org" },
  { label: "LinkedIn", value: "winny-kameni", href: "https://www.linkedin.com/in/winny-kameni-194349185/" },
  { label: "GitHub", value: "Winnymiles", href: "https://github.com/Winnymiles" },
]

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 px-4 md:px-8 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl rounded-[calc(var(--radius)*1.5)] bg-foreground text-background overflow-hidden relative"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-spectrum" aria-hidden />
        <div className="p-8 md:p-16">
          <p className="eyebrow !text-background/60">07 — Contact</p>
          <h2 className="font-serif text-5xl md:text-8xl leading-[0.95] mt-6">
            Let&apos;s talk <span className="italic text-spectrum">light.</span>
          </h2>
          <p className="mt-6 max-w-xl text-background/70 leading-relaxed">
            Open to research collaborations, optical test and photonics roles, and anyone who wants
            to get more students into optics. Je parle aussi français.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-background/15">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 md:px-4 md:first:pl-0 border-b md:border-b-0 md:border-r last:border-0 border-background/15"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs text-background/50">{l.label}</p>
                  <p className="text-lg truncate">{l.value}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          <Link
            href="/winny-kameni-cv.pdf"
            download
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 h-12 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Download resume <ArrowDown className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
