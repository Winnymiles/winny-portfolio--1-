import { Nav } from "@/components/v5/Nav"
import { Hero } from "@/components/v5/Hero"
import { DroneDemo } from "@/components/v5/DroneDemo"
import { About } from "@/components/v5/About"
import { Research } from "@/components/v5/Research"
import { Experience } from "@/components/v5/Experience"
import { Projects } from "@/components/v5/Projects"
import { Toolkit } from "@/components/v5/Toolkit"
import { Honours } from "@/components/v5/Honours"
import { Contact } from "@/components/v5/Contact"

export default function Home() {
  return (
    <div style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif", color: "#241C30", background: "#F6F1EA", width: "100%", overflow: "hidden" }}>
      <Nav />
      <main>
        <Hero />
        <section aria-label="Interactive free-space optical link" style={{ padding: "48px 0 112px" }}>
          <div className="wrap">
            <DroneDemo />
          </div>
        </section>
        <About />
        <Research />
        <Experience />
        <Projects />
        <Toolkit />
        <Honours />
      </main>
      <Contact />
    </div>
  )
}
