"use client"

import { motion } from "framer-motion"

const RAYS = [
  { label: "Fibre Bragg gratings", color: "#6d28d9", y: 34, href: "#research" },
  { label: "Free-space optics", color: "#0ea5e9", y: 92, href: "#research" },
  { label: "Optical test", color: "#10b981", y: 150, href: "#experience" },
  { label: "Optica community", color: "#f97316", y: 208, href: "#recognition" },
]

// Exit point on the prism's right face
const EXIT = { x: 668, y: 128 }

export function HeroSection() {
  return (
    <section className="relative pt-28 md:pt-36 overflow-hidden">
      <div className="optical-table absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            MASc researcher · Carleton University
          </span>
          <span className="eyebrow">Ottawa, Canada</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(3.6rem,12vw,10rem)] leading-[0.88] tracking-tight"
        >
          Winny <span className="italic">Kameni</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 font-serif text-2xl md:text-4xl leading-snug max-w-4xl text-foreground/90"
        >
          I work with light. I put fibre gratings under strain, help aim lasers at drones, and
          test the optics <span className="italic text-spectrum">behind high-speed networks.</span>
        </motion.p>
      </div>

      {/* Beam → prism → spectrum */}
      <div className="mx-auto max-w-7xl px-0 md:px-8 mt-10 md:mt-6">
        <svg
          viewBox="0 0 1200 250"
          className="w-full h-auto"
          role="img"
          aria-label="A laser beam passes through a prism and splits into four research areas"
        >
          <defs>
            <linearGradient id="prism-fill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.06" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.14" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* incoming beam */}
          <line
            x1="0"
            y1="128"
            x2="598"
            y2="128"
            stroke="currentColor"
            strokeWidth="2"
            className="beam-draw text-foreground"
          />
          <line
            x1="0"
            y1="128"
            x2="598"
            y2="128"
            stroke="#ef4444"
            strokeWidth="2.5"
            filter="url(#glow)"
            className="beam-pulse"
          />

          {/* prism */}
          <polygon
            points="632,42 712,190 552,190"
            fill="url(#prism-fill)"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            className="text-foreground"
          />
          <line x1="598" y1="128" x2={EXIT.x} y2={EXIT.y} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" className="text-foreground" />

          {RAYS.map((r, i) => (
            <g key={r.label}>
              <motion.line
                x1={EXIT.x}
                y1={EXIT.y}
                x2="950"
                y2={r.y}
                stroke={r.color}
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 + i * 0.12, ease: "easeOut" }}
              />
              <line
                x1={EXIT.x}
                y1={EXIT.y}
                x2="950"
                y2={r.y}
                stroke={r.color}
                strokeWidth="3"
                filter="url(#glow)"
                className="beam-pulse"
                style={{ animationDelay: `${2 + i * 0.25}s` }}
              />
              <circle cx="950" cy={r.y} r="4" fill={r.color} />
              <a href={r.href} className="hidden md:block">
                <text
                  x="964"
                  y={r.y + 5}
                  className="fill-foreground font-mono"
                  style={{ fontSize: 14, letterSpacing: "0.04em" }}
                >
                  {r.label}
                </text>
              </a>
            </g>
          ))}
        </svg>

        {/* Labels for small screens */}
        <ul className="md:hidden grid grid-cols-2 gap-2 px-4 mt-2">
          {RAYS.map((r) => (
            <li key={r.label} className="flex items-center gap-2 text-xs font-mono">
              <span className="h-2 w-2 rounded-full shrink-0" style={{ background: r.color }} />
              {r.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
