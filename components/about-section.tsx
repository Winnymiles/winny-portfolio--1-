"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

const path = [
  { place: "Schweinfurt, Germany", what: "Business & engineering studies, THWS", when: "2022" },
  { place: "Ottawa, Canada", what: "Optical Systems & Sensors, Carleton × Algonquin", when: "2022–2026" },
  { place: "Ottawa, Canada", what: "MASc, photonics, Carleton", when: "2026–2028" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              An engineer who likes to <span className="italic">build the setup</span>, not just
              read the result.
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-foreground/85"
          >
            <p>
              I grew up speaking French, studied in Germany, and came to Ottawa for the joint
              Carleton–Algonquin program in optical systems and photonics. Since then I&apos;ve
              spent most of my time in labs: putting fibre gratings under controlled strain,
              building a weather-sealed target terminal for a free-space laser link, and writing
              Python that drives optical test instruments.
            </p>
            <p>
              Today I test optical devices for high-speed communication at Credo and start my MASc
              with Dr. Christopher Smelser on fibre Bragg gratings. Outside the lab I led the
              Optica student chapter at Algonquin for four years, because I want more people,
              and more women, to find their way into optics.
            </p>
            <p className="font-serif text-2xl md:text-3xl text-foreground leading-snug pt-2">
              Long term, I want to help build fibre deployment and testing capacity in Africa.
            </p>
          </motion.div>

          <motion.ol
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative border-l border-border pl-8 space-y-8 self-start"
          >
            <span className="absolute -left-px top-0 h-full w-px opacity-70" style={{ background: "linear-gradient(180deg,#6d28d9,#0ea5e9,#10b981,#f97316)" }} aria-hidden />
            {path.map((p) => (
              <li key={p.what} className="relative">
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-background border-2 border-foreground" />
                <p className="font-mono text-xs text-muted-foreground">{p.when}</p>
                <p className="font-serif text-2xl mt-1">{p.place}</p>
                <p className="text-sm text-muted-foreground mt-1">{p.what}</p>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
