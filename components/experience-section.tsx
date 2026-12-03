"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"
import { SectionHeading } from "./section-heading"

interface Experience {
  title: string
  company: string
  period: string
  summary: string
  details: string[]
}

const experiences: Experience[] = [
  {
    title: "Optical Test Technician",
    company: "Credo Semiconductor",
    period: "Apr 2026 – Present",
    summary:
      "Characterisation, validation and performance testing of optical devices for high-speed optical communication.",
    details: [
      "Develop and maintain Python test scripts that drive instruments through their APIs, improving efficiency, repeatability and data collection.",
      "Run automated and manual measurements with optical spectrum analysers, power meters, SMUs and oscilloscopes.",
      "Validate manufacturer test data against internal engineering specifications.",
      "Troubleshoot test procedures, instrumentation and measurement setups; document procedures and results.",
    ],
  },
  {
    title: "Student Researcher",
    company: "National Research Council Canada",
    period: "Sept 2025 – June 2026",
    summary:
      "Continued our capstone free-space optical link with NRC: a machine-vision receiver that tracks a drone carrying a retroreflector.",
    details: [
      "Owned the target terminal: weather-sealed 3D-printed enclosure, solar power, Arduino Portenta weather sensors and a relay-driven lid protecting the retroreflector.",
      "Supported integration and outdoor testing, including rooftop drone tracking at NRC.",
      "Presented the project as a poster at Carleton.",
    ],
  },
  {
    title: "Research Assistant",
    company: "Carleton Optical Innovation Laboratory",
    period: "Oct 2024 – Apr 2025",
    summary:
      "Built the automation that applies strain to fibre Bragg gratings, ran the monitoring and analysed the results.",
    details: [
      "Worked with Dr. Christopher Smelser and James Neumann.",
      "Optical characterisation with OSA, power meters, VOAs, oscilloscopes and fibre splicing.",
      "Characterised 3D-printed aspheric lenses and compared them with Zemax models.",
    ],
  },
  {
    title: "Research Assistant",
    company: "Carleton University — Systems & Computer Engineering",
    period: "Sept 2024 – Jan 2026",
    summary: "Signal processing for biomedical ECG denoising in MATLAB, with Sima Soltanpour.",
    details: [
      "Designed Wiener and wavelet filtering to improve signal quality.",
      "Analysed experimental datasets and validated algorithm performance.",
    ],
  },
  {
    title: "Teaching Assistant",
    company: "Carleton University",
    period: "2024 – 2025",
    summary: "Four semesters of labs in C, C++ and MATLAB, including digital signal processing.",
    details: ["Helped students with debugging, algorithm development and programming fundamentals."],
  },
  {
    title: "Technical Support Specialist",
    company: "Xplore",
    period: "July 2023 – Apr 2024",
    summary: "Diagnosed fibre-optic and satellite communication issues for customers.",
    details: ["Resolved faults through systematic troubleshooting of telecom and networking equipment."],
  },
]

export function ExperienceSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          index="03"
          label="Experience"
          title={
            <>
              From the help desk to the <span className="italic">optical test bench.</span>
            </>
          }
        />

        <ul className="border-t border-border">
          {experiences.map((exp, i) => {
            const isOpen = open === i
            return (
              <motion.li
                key={exp.company + exp.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                viewport={{ once: true }}
                className="border-b border-border"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group w-full text-left grid grid-cols-12 gap-x-4 gap-y-1 py-6 md:py-8 items-baseline"
                >
                  <span className="col-span-12 md:col-span-3 font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </span>
                  <span className="col-span-11 md:col-span-8">
                    <span className="font-serif text-2xl md:text-3xl group-hover:italic transition-all">
                      {exp.title}
                    </span>
                    <span className="block text-sm text-muted-foreground mt-1">{exp.company}</span>
                  </span>
                  <span className="col-span-1 flex justify-end">
                    <Plus
                      className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 pb-8">
                        <div className="col-span-12 md:col-start-4 md:col-span-8">
                          <p className="text-foreground/85 leading-relaxed">{exp.summary}</p>
                          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                            {exp.details.map((d) => (
                              <li key={d} className="flex gap-3">
                                <span className="mt-2 h-px w-4 shrink-0 bg-foreground/40" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
