"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "./section-heading"

interface ResearchItem {
  n: string
  color: string
  title: string
  organization: string
  people: string
  period: string
  image: string
  imageAlt: string
  summary: string
  mine: string[]
  results?: { value: string; label: string }[]
  tags: string[]
  link?: { href: string; label: string }
}

const items: ResearchItem[] = [
  {
    n: "A",
    color: "#6d28d9",
    title: "Automated strain testing of fibre Bragg gratings",
    organization: "Carleton Optical Innovation Laboratory (COIL)",
    people: "With Dr. Christopher Smelser and James Neumann",
    period: "Oct 2024 – Apr 2025",
    image: "/project2.jpg",
    imageAlt: "Fibre-optic component with FC/APC connectors",
    summary:
      "Fibre Bragg gratings shift their reflected wavelength when the fibre is stretched. To characterise that response, the strain has to be applied and recorded the same way every time.",
    mine: [
      "Built the automation system that applies strain to the fibres",
      "Controlled the spectral monitoring during each run",
      "Analysed the results and documented them for the group",
      "Also characterised 3D-printed aspheric lenses (OSA, power meter, VOA, Zemax)",
    ],
    tags: ["FBGs", "OSA", "Python", "Fibre splicing", "Zemax"],
  },
  {
    n: "B",
    color: "#0ea5e9",
    title: "Free-space optical link that tracks a drone",
    organization: "Capstone, continued with the National Research Council Canada",
    people: "Supervised by Dr. Cheriton and Dr. Almuhtadi",
    period: "Sept 2025 – June 2026",
    image: "/fso-research.jpg",
    imageAlt: "Winny and teammates on the NRC rooftop next to the observatory dome",
    summary:
      "A laser link between a ground receiver and a drone. Machine vision finds the drone and steers the beam onto a retroreflector it carries. I presented this work as a poster at Carleton.",
    mine: [
      "Designed the target terminal: a weather-sealed, 3D-printed enclosure",
      "Solar power and Arduino Portenta weather sensors",
      "A relay-driven lid that protects the retroreflector",
    ],
    results: [
      { value: "4.0 s", label: "lock-on" },
      { value: "2–20 Gbps", label: "QPSK tested" },
      { value: "NRC", label: "rooftop drone tracking" },
    ],
    tags: ["Free-space optics", "Retroreflector", "Arduino Portenta", "3D printing", "LoRa"],
    link: { href: "https://fso-system-free-space-optical-commu.vercel.app/", label: "Project site" },
  },
  {
    n: "C",
    color: "#10b981",
    title: "ECG denoising for cardiovascular detection",
    organization: "Carleton University — Systems & Computer Engineering",
    people: "With Sima Soltanpour",
    period: "Sept 2024 – Jan 2026",
    image: "/project1.jpg",
    imageAlt: "ECG research",
    summary:
      "Signal processing for wearable ECG: cleaning noisy recordings so a classifier can detect cardiovascular risk reliably.",
    mine: [
      "Wiener and wavelet filtering pipelines in MATLAB",
      "Analysed datasets and validated algorithm performance",
    ],
    tags: ["MATLAB", "DSP", "Wavelets", "Python"],
  },
]

const interests = [
  "Fibre Bragg gratings",
  "Silicon photonics",
  "Optical communications",
  "Free-space optics",
  "Optical test automation",
  "Fibre sensing",
]

export function ResearchSection() {
  return (
    <section id="research" className="py-24 md:py-32 scroll-mt-16 bg-secondary/50 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          index="02"
          label="Research"
          title={
            <>
              Three labs, <span className="italic">one thread:</span> making light measurable.
            </>
          }
        />

        <div className="space-y-6">
          {items.map((r, i) => (
            <motion.article
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-60px" }}
              className="tile !transform-none grid grid-cols-1 md:grid-cols-12 overflow-hidden"
            >
              <div
                className={`md:col-span-5 relative min-h-[240px] bg-secondary ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  src={r.image}
                  alt={r.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className="absolute top-4 left-4 inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-sm text-white"
                  style={{ background: r.color }}
                >
                  {r.n}
                </span>
              </div>

              <div className="md:col-span-7 p-6 md:p-10 flex flex-col">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="eyebrow" style={{ color: r.color }}>
                    {r.organization}
                  </span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl leading-tight mt-3">{r.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {r.people} · <span className="font-mono">{r.period}</span>
                </p>

                <p className="mt-5 text-foreground/85 leading-relaxed">{r.summary}</p>

                <p className="eyebrow mt-6 mb-2">My part</p>
                <ul className="space-y-1.5 text-sm text-foreground/85">
                  {r.mine.map((m) => (
                    <li key={m} className="flex gap-3">
                      <span className="mt-2 h-1 w-3 shrink-0 rounded-full" style={{ background: r.color }} />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                {r.results && (
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    {r.results.map((s) => (
                      <div key={s.label}>
                        <p className="font-serif text-xl sm:text-2xl md:text-3xl whitespace-nowrap">{s.value}</p>
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                    <p className="col-span-3 text-[11px] font-mono text-muted-foreground">
                      Team results
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {r.tags.map((t) => (
                    <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-border">
                      {t}
                    </span>
                  ))}
                  {r.link && (
                    <Link
                      href={r.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-sm font-medium hover:underline underline-offset-4"
                    >
                      {r.link.label} <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <span className="eyebrow mr-2">Interests</span>
          {interests.map((t, i) => (
            <span key={t} className="font-serif text-xl md:text-2xl">
              {t}
              {i < interests.length - 1 && <span className="text-muted-foreground"> /</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
