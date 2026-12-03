"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import type React from "react"

function Tile({
  className = "",
  delay = 0,
  children,
}: {
  className?: string
  delay?: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, margin: "-40px" }}
      className={`tile relative overflow-hidden p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function QuickStatsSection() {
  return (
    <section className="pt-12 md:pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[minmax(200px,auto)]">
          {/* Portrait */}
          <Tile className="sm:col-span-2 lg:row-span-2 !p-0 min-h-[420px]">
            <img
              src="/image.png"
              alt="Winny Kameni"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-white">
              <p className="font-serif text-3xl">Bonjour, I&apos;m Winny.</p>
              <p className="text-sm text-white/80 mt-1">
                Photonics researcher · Optical test · Optica chapter president
              </p>
            </div>
          </Tile>

          {/* Now */}
          <Tile className="tile-dark" delay={0.05}>
            <p className="eyebrow !text-background/60">Now</p>
            <p className="font-serif text-2xl leading-tight mt-3">MASc, Electrical &amp; Computer Eng.</p>
            <p className="text-sm text-background/70 mt-2">
              Carleton University with Dr. Christopher Smelser. Fibre Bragg grating research.
            </p>
            <p className="font-mono text-xs text-background/50 mt-4">Sept 2026 → Apr 2028</p>
          </Tile>

          {/* Credo */}
          <Tile delay={0.1}>
            <p className="eyebrow">Day job</p>
            <p className="font-serif text-2xl leading-tight mt-3">Optical Test Technician</p>
            <p className="text-sm text-muted-foreground mt-2">
              Credo Semiconductor. Python test automation for high-speed optical devices.
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-4">Since Apr 2026</p>
          </Tile>

          {/* FSO numbers */}
          <Tile className="sm:col-span-2" delay={0.15}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">FSO drone link · capstone × NRC</p>
                <p className="text-xs text-muted-foreground mt-1">Team results</p>
              </div>
              <Link
                href="https://fso-system-free-space-optical-commu.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-secondary transition-colors shrink-0"
                aria-label="Open the FSO project site"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="grid grid-cols-3 gap-4 mt-6">
              <Stat value="4.0" unit="s" label="lock-on to drone" />
              <Stat value="2–20" unit="Gbps" label="QPSK tested" />
              <Stat value="~500" unit="m" label="telemetry range" />
            </dl>
            <div className="h-1 rounded-full bg-spectrum mt-6 opacity-80" />
          </Tile>

          {/* Optica */}
          <Tile delay={0.05}>
            <p className="eyebrow">Community</p>
            <p className="font-serif text-2xl leading-tight mt-3">Optica Student Chapter President</p>
            <p className="text-sm text-muted-foreground mt-2">Algonquin College</p>
            <p className="font-mono text-xs text-muted-foreground mt-4">2022 → 2026</p>
          </Tile>

          {/* Languages */}
          <Tile delay={0.1}>
            <p className="eyebrow">Languages</p>
            <ul className="mt-3 space-y-1.5">
              <li className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-2xl">Français</span>
                <span className="font-mono text-xs text-muted-foreground">native</span>
              </li>
              <li className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-2xl">English</span>
                <span className="font-mono text-xs text-muted-foreground">fluent</span>
              </li>
              <li className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-2xl">Deutsch</span>
                <span className="font-mono text-xs text-muted-foreground">B1</span>
              </li>
            </ul>
          </Tile>

          {/* Awards */}
          <Tile delay={0.15}>
            <p className="eyebrow">Recognition</p>
            <p className="font-serif text-5xl mt-3">
              10<span className="text-spectrum">+</span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Awards &amp; scholarships, including the Carleton Senate Medal.
            </p>
          </Tile>

          {/* Resume */}
          <Tile className="!bg-primary !text-primary-foreground !border-transparent min-h-[180px]" delay={0.2}>
            <Link href="/winny-kameni-cv.pdf" download className="absolute inset-0 p-6 flex flex-col justify-between">
              <p className="eyebrow !text-primary-foreground/70">Resume</p>
              <div className="flex items-end justify-between gap-3">
                <p className="font-serif text-3xl leading-tight">Download my CV</p>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground text-primary shrink-0">
                  <ArrowDown className="h-5 w-5" />
                </span>
              </div>
            </Link>
          </Tile>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="font-serif text-3xl sm:text-4xl md:text-5xl whitespace-nowrap">{value}</span>
        <span className="font-mono text-xs text-muted-foreground ml-1">{unit}</span>
        <p className="text-xs text-muted-foreground mt-1">{label}</p>
      </dd>
    </div>
  )
}
