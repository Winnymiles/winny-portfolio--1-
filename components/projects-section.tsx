"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

interface Project {
  title: string
  summary: string
  image?: string
  fit?: "cover" | "contain"
  tags: string[]
  wide?: boolean
  full?: boolean
}

const projects: Project[] = [
  {
    title: "Fibre Bragg grating sensor system",
    summary:
      "FBG sensor with spectral interrogation, optical filtering and real-time acquisition. Strain and temperature response checked against calibrated references.",
    image: "/y-coupler.png",
    fit: "contain",
    tags: ["Fibre optics", "Sensors"],
    wide: true,
  },
  {
    title: "3D-printed aspheric lenses",
    summary:
      "Aspheric geometries designed in Zemax OpticStudio and 3D printed, then measured for efficiency, aberrations and coupling sensitivity against simulation.",
    image: "/3d.png",
    fit: "contain",
    tags: ["Zemax", "Optical design"],
  },
  {
    title: "Smart house + digital twin",
    summary:
      "ESP32 firmware keeps a 3D-printed multi-room model and an interactive digital-twin dashboard in sync in real time.",
    image: "/Smart-House.png",
    tags: ["IoT", "ESP32"],
  },
  {
    title: "Real-time gesture tracking",
    summary: "A lightweight OpenCV hand-pose classifier tuned for low-latency edge inference.",
    image: "/hand-gesture.png",
    tags: ["Computer vision", "OpenCV"],
  },
  {
    title: "ECG denoising & biomedical DSP",
    summary:
      "Wiener and wavelet filtering pipelines that clean raw ECG so arrhythmias can be detected under motion artefacts.",
    image: "/project7.png",
    fit: "contain",
    tags: ["DSP", "MATLAB"],
  },
  {
    title: "ECG-based cardiovascular detection",
    summary:
      "A risk-detection pipeline combining ECG processing with CNN/LSTM classifiers, sized for wearable microcontrollers.",
    tags: ["Biomedical AI", "ML"],
    full: true,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 scroll-mt-16 bg-secondary/50 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading index="04" label="Projects" title={<>Things I&apos;ve <span className="italic">built.</span></>}>
          Builds from courses and personal projects: hardware, embedded systems and software tools.
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              viewport={{ once: true, margin: "-40px" }}
              className={`tile overflow-hidden flex flex-col ${p.wide ? "lg:col-span-2" : ""} ${p.full ? "md:col-span-2 lg:col-span-3" : ""}`}
            >
              <div className="relative h-52 bg-white dark:bg-white/95 overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full ${p.fit === "contain" ? "object-contain p-4" : "object-cover"}`}
                  />
                ) : (
                  <div className="h-full w-full bg-foreground flex items-center px-8">
                    <svg viewBox="0 0 400 80" className="w-full h-auto" aria-hidden>
                      <polyline
                        fill="none"
                        stroke="url(#ecg-grad)"
                        strokeWidth="2.5"
                        points="0,40 60,40 75,40 85,20 95,60 105,5 115,72 125,40 190,40 205,40 215,20 225,60 235,5 245,72 255,40 320,40 335,40 345,20 355,60 365,5 375,72 385,40 400,40"
                      />
                      <defs>
                        <linearGradient id="ecg-grad" x1="0" x2="1">
                          <stop offset="0" stopColor="#6d28d9" />
                          <stop offset="0.5" stopColor="#0ea5e9" />
                          <stop offset="1" stopColor="#f97316" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1 border-t border-border">
                <h3 className="font-serif text-2xl leading-tight">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 flex-1">{p.summary}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
