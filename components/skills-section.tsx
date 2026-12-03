"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

const groups: { title: string; color: string; skills: string[] }[] = [
  {
    title: "On the bench",
    color: "#6d28d9",
    skills: [
      "Optical spectrum analyser",
      "Optical power meter",
      "SMU",
      "Oscilloscope",
      "VOA",
      "Fibre splicing",
      "Lasers & photodiodes",
      "Optical alignment",
      "Free-space optical systems",
    ],
  },
  {
    title: "Code & automation",
    color: "#0ea5e9",
    skills: ["Python (instrument APIs)", "MATLAB", "LabVIEW", "C / C++", "Git", "Data analysis"],
  },
  {
    title: "Design tools",
    color: "#10b981",
    skills: ["Zemax OpticStudio", "SolidWorks", "AutoCAD", "3D printing", "Arduino / ESP32"],
  },
  {
    title: "How I work",
    color: "#f97316",
    skills: [
      "Experimental design",
      "Root-cause analysis",
      "Test automation",
      "Technical documentation",
      "Cross-functional teams",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading index="05" label="Toolkit" title={<>What I reach for <span className="italic">in the lab.</span></>} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-[var(--radius)] overflow-hidden">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              viewport={{ once: true }}
              className="bg-background p-6 md:p-8"
            >
              <div className="h-1 w-10 rounded-full mb-5" style={{ background: g.color }} />
              <h3 className="font-serif text-2xl mb-4">{g.title}</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
