"use client"

import { useState } from "react"

type Cat = "optics" | "embedded" | "bio"
const FILTERS: { id: "all" | Cat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "optics", label: "Optics" },
  { id: "embedded", label: "Embedded & vision" },
  { id: "bio", label: "Biomedical" },
]
// category of each card in the grid, in order
const CATS: Cat[] = ["optics", "embedded", "embedded", "bio", "bio"]

export function Projects() {
  const [filter, setFilter] = useState<"all" | Cat>("all")
  const show = (i: number) => filter === "all" || CATS[i] === filter
  return (
    <section id="projects" style={{ background: "#241C30", color: "#F8F5FB", padding: "120px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-end", paddingBottom: "48px", marginBottom: "48px", borderBottom: "1px solid rgba(248,245,251,0.12)" }}>
          <h2 style={{ flex: "999 1 620px", minWidth: "0", margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>Selected projects, <span style={{ color: "#CDB8F0" }}>from optical sensors to embedded systems.</span></h2>
          <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "rgba(248,245,251,0.65)" }}>Builds from courses and personal projects: hardware, embedded systems and software tools.</p>
        </div>
    
        {/* featured */}
        <article style={{ display: "flex", flexWrap: "wrap", background: "#322842", borderRadius: "28px", overflow: "hidden" }}>
          <div style={{ flex: "1 1 480px", minWidth: "0", minHeight: "380px", background: "radial-gradient(110% 90% at 30% 40%, rgba(165,135,230,0.32), rgba(185,138,230,0.14) 45%, rgba(58,35,55,0) 75%), #2B2239", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
            <svg role="img" aria-label="Illustration: broadband light enters a fibre grating sensor; one narrow peak is reflected back to an interrogator, and the peak moves with strain and temperature" viewBox="0 0 440 300" style={{ width: "100%", maxWidth: "520px", height: "auto" }}>
              <g fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2">
                <rect x="10" y="120" width="80" height="56" rx="8"></rect>
                <line x1="90" y1="148" x2="430" y2="148"></line>
                <line x1="250" y1="134" x2="250" y2="162"></line><line x1="259" y1="134" x2="259" y2="162"></line><line x1="268" y1="134" x2="268" y2="162"></line><line x1="277" y1="134" x2="277" y2="162"></line><line x1="286" y1="134" x2="286" y2="162"></line><line x1="295" y1="134" x2="295" y2="162"></line><line x1="304" y1="134" x2="304" y2="162"></line><line x1="313" y1="134" x2="313" y2="162"></line>
                <path d="M24 70 h60 M24 70 l6 -20 6 14 6 -18 6 20 6 -12 6 14 6 -8 6 10"></path>
                <line x1="40" y1="280" x2="420" y2="280"></line><line x1="40" y1="280" x2="40" y2="200"></line>
                <path d="M40 278 C150 278 160 278 168 254 C174 214 180 214 186 254 C194 278 260 278 420 278" strokeDasharray="3 4" strokeOpacity="0.4"></path>
                <path d="M230 110 h-20 m0 0 l6 -5 m-6 5 l6 5 M330 110 h20 m0 0 l-6 -5 m6 5 l-6 5"></path>
              </g>
              <path d="M240 190 h-130" stroke="#CDB8F0" strokeWidth="1.8" fill="none"></path><path d="M116 184 l-6 6 6 6" stroke="#CDB8F0" strokeWidth="1.8" fill="none"></path>
              <path d="M40 278 C180 278 192 278 200 254 C206 214 212 214 218 254 C226 278 300 278 420 278" fill="none" stroke="#CDB8F0" strokeWidth="2.2"></path>
              <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(248,245,251,0.55)"><text x="18" y="194">INTERROGATOR</text><text x="244" y="100">FBG</text><text x="370" y="296">λ →</text><text x="210" y="104" fill="#CDB8F0">STRAIN · T</text></g>
            </svg>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: "0", padding: "40px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span className="mono" style={{ fontSize: "11px", letterSpacing: "0.14em", padding: "6px 12px", borderRadius: "999px", background: "var(--irid)", color: "#241C30" }}>FEATURED</span>
              <span className="mono" style={{ fontSize: "11px", letterSpacing: "0.14em", padding: "6px 12px", borderRadius: "999px", border: "1px solid rgba(248,245,251,0.22)", color: "rgba(248,245,251,0.75)" }}>FIBRE OPTICS · SENSORS</span>
            </div>
            <h3 style={{ margin: "0", fontSize: "clamp(30px, 3vw, 44px)", fontWeight: "400", letterSpacing: "-0.035em", lineHeight: "1.05" }}>Fibre Bragg grating sensor system</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", borderTop: "1px solid rgba(248,245,251,0.12)" }}>
              <div style={{ padding: "18px 18px 0 0" }}><p className="mono" style={{ margin: "0 0 8px", fontSize: "11px", letterSpacing: "0.14em", color: "#CDB8F0" }}>SENSE</p><p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.8)" }}>Strain and temperature, read through a fibre Bragg grating.</p></div>
              <div style={{ padding: "18px 18px 0 0" }}><p className="mono" style={{ margin: "0 0 8px", fontSize: "11px", letterSpacing: "0.14em", color: "#D9C0F5" }}>BUILD</p><p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.8)" }}>Spectral interrogation, optical filtering and real-time acquisition.</p></div>
              <div style={{ padding: "18px 0 0 0" }}><p className="mono" style={{ margin: "0 0 8px", fontSize: "11px", letterSpacing: "0.14em", color: "#E9D3B4" }}>VALIDATE</p><p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.8)" }}>Response checked against calibrated references.</p></div>
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span className="mono" style={{ fontSize: "11px", padding: "6px 12px", borderRadius: "999px", background: "rgba(248,245,251,0.08)" }}>FBG</span><span className="mono" style={{ fontSize: "11px", padding: "6px 12px", borderRadius: "999px", background: "rgba(248,245,251,0.08)" }}>OSA</span><span className="mono" style={{ fontSize: "11px", padding: "6px 12px", borderRadius: "999px", background: "rgba(248,245,251,0.08)" }}>Python</span><span className="mono" style={{ fontSize: "11px", padding: "6px 12px", borderRadius: "999px", background: "rgba(248,245,251,0.08)" }}>Data acquisition</span>
            </div>
          </div>
        </article>
    
        {/* filters */}
        <div role="group" aria-label="Filter projects" style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "48px 0 28px" }}>
          {FILTERS.map((f) => {
            const on = filter === f.id
            const count = f.id === "all" ? CATS.length : CATS.filter((c) => c === f.id).length
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                style={{ height: "40px", padding: "0 18px", borderRadius: "999px", border: on ? "1px solid #F8F5FB" : "1px solid rgba(248,245,251,0.25)", background: on ? "#F8F5FB" : "transparent", color: on ? "#241C30" : "#F8F5FB", font: "inherit", fontSize: "14px", cursor: "pointer", transition: "background .2s, color .2s" }}
              >
                {f.label} <span className="mono" style={{ fontSize: "11px", opacity: "0.6" }}>{count}</span>
              </button>
            )
          })}
        </div>
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          <article hidden={!show(0)} className="lift" style={{ background: "#322842", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "16 / 10", background: "radial-gradient(80% 80% at 70% 50%, rgba(165,135,230,0.22), rgba(50,29,47,0) 70%), #2B2239", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg role="img" aria-label="Illustration: rays pass through an aspheric lens to a single focus" viewBox="0 0 300 180" style={{ width: "100%", height: "100%" }}>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2"><path d="M120 20 C150 50 150 130 120 160 L112 160 C122 130 122 50 112 20 Z"></path><line x1="10" y1="90" x2="290" y2="90" strokeDasharray="2 4" strokeOpacity="0.35"></line><line x1="10" y1="40" x2="118" y2="40"></line><line x1="10" y1="65" x2="122" y2="65"></line><line x1="10" y1="115" x2="122" y2="115"></line><line x1="10" y1="140" x2="118" y2="140"></line></g>
                <g stroke="#CDB8F0" strokeWidth="1.5" fill="none"><line x1="134" y1="40" x2="236" y2="90"></line><line x1="138" y1="65" x2="236" y2="90"></line><line x1="138" y1="115" x2="236" y2="90"></line><line x1="134" y1="140" x2="236" y2="90"></line></g><circle cx="236" cy="90" r="4" fill="#CDB8F0"></circle>
              </svg>
            </div>
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#CDB8F0" }}>OPTICS</p>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.15" }}>3D-printed aspheric lenses</p>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.68)" }}>Aspheric geometries designed in Zemax OpticStudio and 3D printed, then measured for efficiency, aberrations and coupling sensitivity against simulation.</p>
              <p className="mono" style={{ margin: "auto 0 0", paddingTop: "12px", fontSize: "11px", color: "rgba(248,245,251,0.45)" }}>ZEMAX · 3D PRINTING</p>
            </div>
          </article>
          <article hidden={!show(1)} className="lift" style={{ background: "#322842", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "16 / 10", background: "radial-gradient(80% 80% at 70% 50%, rgba(185,138,230,0.24), rgba(50,29,47,0) 70%), #2B2239", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg role="img" aria-label="Illustration: a house model linked to its digital twin through an ESP32" viewBox="0 0 300 180" style={{ width: "100%", height: "100%" }}>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2"><path d="M20 160 V80 L75 40 L130 80 V160 Z"></path><line x1="20" y1="120" x2="130" y2="120"></line><line x1="75" y1="80" x2="75" y2="160"></line><rect x="170" y="50" width="110" height="80" rx="8"></rect><path d="M200 115 V90 L225 72 L250 90 V115 Z" strokeDasharray="3 3"></path><rect x="128" y="160" width="44" height="16" rx="3"></rect></g>
                <g stroke="#D9C0F5" strokeWidth="1.5" fill="none"><path d="M130 140 C150 140 150 168 128 168"></path><path d="M172 168 C200 168 210 150 210 130"></path></g>
                <circle cx="48" cy="100" r="4" fill="#D9C0F5"></circle><circle cx="102" cy="140" r="4" fill="#D9C0F5"></circle><circle cx="212" cy="100" r="3" fill="#D9C0F5"></circle><circle cx="238" cy="108" r="3" fill="#D9C0F5"></circle>
              </svg>
            </div>
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#D9C0F5" }}>EMBEDDED</p>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Smart house + digital twin</p>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.68)" }}>ESP32 firmware keeps a 3D-printed multi-room model and an interactive digital-twin dashboard in sync in real time.</p>
              <p className="mono" style={{ margin: "auto 0 0", paddingTop: "12px", fontSize: "11px", color: "rgba(248,245,251,0.45)" }}>IOT · ESP32</p>
            </div>
          </article>
          <article hidden={!show(2)} className="lift" style={{ background: "#322842", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "16 / 10", background: "radial-gradient(80% 80% at 70% 50%, rgba(185,138,230,0.24), rgba(50,29,47,0) 70%), #2B2239", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg role="img" aria-label="Illustration: a hand drawn as tracked keypoints inside a camera frame" viewBox="0 0 300 180" style={{ width: "100%", height: "100%" }}>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.35" strokeWidth="1.2"><path d="M70 10 h-20 v20 M230 10 h20 v20 M70 170 h-20 v-20 M230 170 h20 v-20"></path></g>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.7" strokeWidth="1.3"><polyline points="150,160 150,130 132,98 124,68 120,38"></polyline><polyline points="150,130 160,94 166,62 170,30"></polyline><polyline points="150,130 178,102 186,82"></polyline><polyline points="150,130 190,114 198,100"></polyline><polyline points="150,160 118,138 104,118 98,102"></polyline></g>
                <g fill="#D9C0F5"><circle cx="120" cy="38" r="4"></circle><circle cx="170" cy="30" r="4"></circle><circle cx="186" cy="82" r="3"></circle><circle cx="198" cy="100" r="3"></circle><circle cx="98" cy="102" r="3"></circle></g>
              </svg>
            </div>
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#D9C0F5" }}>VISION</p>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.15" }}>Real-time gesture tracking</p>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.68)" }}>A lightweight OpenCV hand-pose classifier tuned for low-latency edge inference.</p>
              <p className="mono" style={{ margin: "auto 0 0", paddingTop: "12px", fontSize: "11px", color: "rgba(248,245,251,0.45)" }}>OPENCV · EDGE AI</p>
            </div>
          </article>
          <article hidden={!show(3)} className="lift" style={{ background: "#322842", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "16 / 10", background: "radial-gradient(80% 80% at 70% 50%, rgba(230,205,170,0.2), rgba(50,29,47,0) 70%), #2B2239", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg role="img" aria-label="Illustration: a noisy ECG goes through an encoder and decoder and comes out clean" viewBox="0 0 300 180" style={{ width: "100%", height: "100%" }}>
                <polyline fill="none" stroke="#F8F5FB" strokeOpacity="0.55" strokeWidth="1.1" points="10,90 16,86 20,94 26,84 30,92 34,80 38,96 42,60 46,114 50,88 56,94 62,84 70,90"></polyline>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2"><path d="M84 40 L134 74 V106 L84 140 Z"></path><path d="M216 40 L166 74 V106 L216 140 Z"></path><rect x="140" y="78" width="20" height="24" rx="3"></rect></g>
                <polyline fill="none" stroke="#E9D3B4" strokeWidth="1.8" points="230,90 240,90 244,84 248,96 252,64 256,114 260,90 290,90"></polyline>
              </svg>
            </div>
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#E9D3B4" }}>BIOMEDICAL</p>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.15" }}>ECG denoising &amp; biomedical DSP</p>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.68)" }}>Wiener and wavelet filtering pipelines that clean raw ECG so arrhythmias can be detected under motion artefacts.</p>
              <p className="mono" style={{ margin: "auto 0 0", paddingTop: "12px", fontSize: "11px", color: "rgba(248,245,251,0.45)" }}>DSP · MATLAB</p>
            </div>
          </article>
          <article hidden={!show(4)} className="lift" style={{ background: "#322842", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "16 / 10", background: "radial-gradient(80% 80% at 70% 50%, rgba(230,205,170,0.2), rgba(50,29,47,0) 70%), #2B2239", padding: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg role="img" aria-label="Illustration: an ECG trace feeds a small neural network that outputs a risk score on a wearable" viewBox="0 0 300 180" style={{ width: "100%", height: "100%" }}>
                <polyline fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2" points="10,90 30,90 34,84 38,96 42,60 46,116 50,90 80,90"></polyline>
                <g fill="none" stroke="#F8F5FB" strokeOpacity="0.3" strokeWidth="1"><line x1="110" y1="50" x2="160" y2="70"></line><line x1="110" y1="50" x2="160" y2="110"></line><line x1="110" y1="90" x2="160" y2="70"></line><line x1="110" y1="90" x2="160" y2="110"></line><line x1="110" y1="130" x2="160" y2="70"></line><line x1="110" y1="130" x2="160" y2="110"></line><line x1="160" y1="70" x2="210" y2="90"></line><line x1="160" y1="110" x2="210" y2="90"></line></g>
                <g fill="#2B2239" stroke="#F8F5FB" strokeOpacity="0.7" strokeWidth="1.2"><circle cx="110" cy="50" r="6"></circle><circle cx="110" cy="90" r="6"></circle><circle cx="110" cy="130" r="6"></circle><circle cx="160" cy="70" r="6"></circle><circle cx="160" cy="110" r="6"></circle></g>
                <circle cx="210" cy="90" r="7" fill="#E9D3B4"></circle>
                <rect x="236" y="64" width="48" height="52" rx="12" fill="none" stroke="#F8F5FB" strokeOpacity="0.6" strokeWidth="1.2"></rect><line x1="217" y1="90" x2="236" y2="90" stroke="#E9D3B4" strokeWidth="1.5"></line>
              </svg>
            </div>
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "#E9D3B4" }}>BIOMEDICAL</p>
              <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.15" }}>ECG-based cardiovascular detection</p>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "rgba(248,245,251,0.68)" }}>A risk-detection pipeline combining ECG processing with CNN/LSTM classifiers, sized for wearable microcontrollers.</p>
              <p className="mono" style={{ margin: "auto 0 0", paddingTop: "12px", fontSize: "11px", color: "rgba(248,245,251,0.45)" }}>ML · WEARABLES</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
