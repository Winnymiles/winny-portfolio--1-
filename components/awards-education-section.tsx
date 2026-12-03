"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"

const awards: { title: string; detail: string }[] = [
  { title: "Carleton University Senate Medal", detail: "Outstanding academic achievement" },
  { title: "Dean's Honour List", detail: "2023 · 2024 · 2025" },
  { title: "IEEE Canadian Foundation Scholarship", detail: "ICF Honour · 2025" },
  { title: "Optica Foundation Amplify Scholarship", detail: "2023" },
  { title: "Optica Amplify Leadership Program", detail: "Emerging optics professionals" },
  { title: "Clarence C. Gibson Scholarship", detail: "Carleton University" },
  { title: "Anthony Whitehead Memorial Award", detail: "Carleton University" },
  { title: "Murdoch Maxwell MacOdrum Scholarship", detail: "Carleton University" },
  { title: "Claude Bissell Scholarship", detail: "Merit-based" },
  { title: "Golden Key International Honour Society", detail: "Invitation only" },
]

const community: { role: string; org: string; when: string }[] = [
  { role: "President", org: "Optica Student Chapter, Algonquin College", when: "2022–2026" },
  { role: "Invited attendee", org: "WISH conference", when: "2026" },
  { role: "Executive & webmaster", org: "IEEE Ottawa Robotics Competition", when: "" },
  { role: "Member", org: "IEEE Algonquin Student Branch", when: "" },
  { role: "Delegate", org: "IEEE Canada Student Congress", when: "2023 & 2024" },
]

const education = [
  {
    degree: "MASc, Electrical & Computer Engineering",
    school: "Carleton University",
    period: "Sept 2026 – Apr 2028 (expected)",
    focus:
      "Supervisor: Dr. Christopher Smelser. Courses: advanced topics in electromagnetics, principles of photonics, optical communication systems, silicon photonics, theory of semiconductors.",
  },
  {
    degree: "Bachelor of Information Technology, Optical Systems & Sensors",
    school: "Carleton University",
    period: "2022 – 2026",
    focus: "GPA 11.88/12 · Dean's List 2023–2025 · Senate Medal",
  },
  {
    degree: "Advanced Diploma, Photonics & Laser Technology",
    school: "Algonquin College",
    period: "2022 – 2026",
    focus: "CGPA 11.98/12 · joint program with Carleton",
  },
  {
    degree: "Studies in Business & Engineering",
    school: "THWS Würzburg-Schweinfurt, Germany",
    period: "2022",
    focus: "Engineering project management, systems engineering, process optimisation",
  },
]

export function AwardsEducationSection() {
  return (
    <section id="recognition" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          index="06"
          label="Recognition & education"
          title={
            <>
              Learning in public, <span className="italic">giving back</span> to the community.
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Education */}
          <div className="lg:col-span-7" id="education">
            <p className="eyebrow mb-6">Education</p>
            <ol className="border-t border-border">
              {education.map((e, i) => (
                <motion.li
                  key={e.degree}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="border-b border-border py-6"
                >
                  <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                  <h3 className="font-serif text-2xl md:text-3xl leading-tight mt-1">{e.degree}</h3>
                  <p className="text-sm mt-1">{e.school}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{e.focus}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Awards + community */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <p className="eyebrow mb-6">Awards & scholarships</p>
              <ul className="tile !transform-none divide-y divide-border">
                {awards.map((a) => (
                  <li key={a.title} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                    <span className="text-sm font-medium">{a.title}</span>
                    <span className="font-mono text-[11px] text-muted-foreground text-right shrink-0 max-w-[45%]">
                      {a.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-6">Leadership & community</p>
              <ul className="space-y-4">
                {community.map((c) => (
                  <li key={c.org} className="flex gap-4">
                    <span className="mt-2 h-2 w-2 rounded-full bg-spectrum shrink-0" />
                    <div>
                      <p className="font-serif text-xl leading-tight">
                        {c.role}, <span className="italic">{c.org}</span>
                      </p>
                      {c.when && <p className="font-mono text-xs text-muted-foreground mt-1">{c.when}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
