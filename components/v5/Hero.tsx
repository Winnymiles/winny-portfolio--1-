export function Hero() {
  return (
    <section id="top" style={{ padding: "40px 0 40px" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px" }}>
          <div style={{ flex: "999 1 600px", minWidth: "0" }}>
            <p style={{ margin: "0 0 22px", display: "inline-flex", alignItems: "center", gap: "12px", padding: "8px 16px 8px 12px", background: "#FFFFFF", borderRadius: "999px", fontSize: "14px", color: "#48405A" }}><span className="live" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent)" }}></span>Currently: MASc at Carleton · Optical test at Credo</p>
            <h1 style={{ margin: "0", fontWeight: "500", fontSize: "clamp(60px, 8.4vw, 132px)", lineHeight: "0.92", letterSpacing: "-0.05em" }}>Winny <span style={{ background: "linear-gradient(125deg, var(--accent) 0%, #A98BE0 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Kameni</span></h1>
          </div>
          <div style={{ flex: "1 1 320px", maxWidth: "420px" }}>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#48405A" }}>I'm a graduate researcher in photonics at Carleton University and an optical test technician at Credo Semiconductor, in Ottawa.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "24px" }}>
              <a href="#about" style={{ display: "inline-flex", alignItems: "center", height: "48px", padding: "0 22px", background: "var(--accent-ink)", color: "#FFFFFF", fontSize: "15px", fontWeight: "500", borderRadius: "999px" }}>Read my story</a>
              <a href="#contact" style={{ display: "inline-flex", alignItems: "center", height: "48px", padding: "0 22px", border: "1px solid rgba(36,28,48,0.2)", fontSize: "15px", borderRadius: "999px" }}>Say bonjour</a>
            </div>
          </div>
        </div>
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "16px" }}>
          {/* intro card: beam profiler readout */}
          <div className="rspan2" style={{ position: "relative", minHeight: "500px", borderRadius: "28px", overflow: "hidden", background: "#1E1828", color: "#F8F5FB", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(248,245,251,0.6)" }}>BEAM PROFILE · CAM 01</p>
              <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", letterSpacing: "0.1em", color: "rgba(248,245,251,0.6)" }}><span className="live" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C9A9F0" }}></span>LIVE</span>
            </div>
            <svg aria-hidden="true" viewBox="-110 -110 220 220" style={{ width: "100%", height: "auto" }}>
              <defs>
                <radialGradient id="heat" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#FFF6E2"></stop>
                  <stop offset="0.14" stopColor="#F1C88E"></stop>
                  <stop offset="0.34" stopColor="#C9A9F0"></stop>
                  <stop offset="0.62" stopColor="#7C5CC4" stopOpacity="0.55"></stop>
                  <stop offset="1" stopColor="#1E1828" stopOpacity="0"></stop>
                </radialGradient>
              </defs>
              <rect x="-108" y="-108" width="216" height="216" rx="6" fill="none" stroke="#F8F5FB" strokeOpacity="0.14"></rect>
              <ellipse rx="96" ry="92" fill="url(#heat)">
                <animate attributeName="rx" values="96;100;96" dur="4s" repeatCount="indefinite"></animate>
              </ellipse>
              <ellipse rx="44" ry="42" fill="none" stroke="#F8F5FB" strokeOpacity="0.55" strokeDasharray="3 4"></ellipse>
              <line x1="-108" y1="0" x2="108" y2="0" stroke="#F8F5FB" strokeOpacity="0.22"></line>
              <line x1="0" y1="-108" x2="0" y2="108" stroke="#F8F5FB" strokeOpacity="0.22"></line>
              <path d="M-108 100 C-40 100 -24 100 -14 70 C-6 40 6 40 14 70 C24 100 40 100 108 100" fill="none" stroke="#C9A9F0" strokeWidth="1.4"></path>
              <text x="48" y="-46" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F8F5FB" fillOpacity="0.6">1/e²</text>
            </svg>
            <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", fontSize: "10px", letterSpacing: "0.08em", color: "rgba(248,245,251,0.55)" }}>
              <div>D4σ<br /><span style={{ fontSize: "14px", color: "#F8F5FB" }}>312 µm</span></div>
              <div>CENTROID<br /><span style={{ fontSize: "14px", color: "#F8F5FB" }}>0, 0</span></div>
              <div>ELLIPT.<br /><span style={{ fontSize: "14px", color: "#F8F5FB" }}>0.98</span></div>
            </div>
            <div>
              <p style={{ margin: "0", fontSize: "23px", fontWeight: "600", letterSpacing: "-0.025em" }}>Hello, I'm Winny.</p>
              <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.45", color: "rgba(248,245,251,0.65)" }}>Photonics researcher · Optical test · Optica chapter president</p>
            </div>
          </div>

          {/* now */}
          <div className="lift" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "var(--accent-ink)" }}>NOW</p><svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#241C30" strokeWidth="1.4"><path d="M3 12 L16 6 L29 12 L16 18 Z"></path><path d="M8 14.5 V21 C11 24 21 24 24 21 V14.5"></path></svg></div>
            <div><p style={{ margin: "0", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.1" }}>MASc, Electrical &amp; Computer Engineering</p><p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Carleton University, supervised by Dr. Christopher Smelser.</p></div>
            <p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286" }}>SEPT 2026 → APR 2028</p>
          </div>
    
          {/* day job */}
          <div className="lift" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "var(--accent-ink)" }}>DAY JOB</p><svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#241C30" strokeWidth="1.4"><rect x="3" y="7" width="26" height="18" rx="3"></rect><path d="M6 20 C11 20 12 20 14 14 C15 10 17 10 18 14 C20 20 22 20 26 20"></path></svg></div>
            <div><p style={{ margin: "0", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Optical Test Technician</p><p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Credo Semiconductor. Testing optical devices for high-speed communication.</p></div>
            <p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286" }}>SINCE APR 2026</p>
          </div>
    
          {/* community */}
          <div className="lift" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "var(--accent-ink)" }}>COMMUNITY</p><svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="#241C30" strokeWidth="1.4"><circle cx="11" cy="11" r="4"></circle><circle cx="22" cy="12" r="3.2"></circle><path d="M3 26 C3 20 7 17 11 17 C15 17 19 20 19 26"></path><path d="M19 19 C20 18 21 17.5 22 17.5 C26 17.5 29 20 29 25"></path></svg></div>
            <div><p style={{ margin: "0", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Optica President &amp; IEEE Branch Chair</p><p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Algonquin College, 2022–2026. Now student representative, IEEE Ottawa Section.</p></div>
            <p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286" }}>OPTICA · IEEE</p>
          </div>
    
          {/* languages */}
          <div className="lift" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "var(--accent-ink)" }}>LANGUAGES</p>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "9px 0", borderBottom: "1px solid rgba(36,28,48,0.08)" }}><span style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>Français <span style={{ fontSize: "14px", color: "#7A7286" }}>· bonjour</span></span><span className="mono" style={{ fontSize: "11px", color: "#7A7286" }}>NATIVE</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "9px 0", borderBottom: "1px solid rgba(36,28,48,0.08)" }}><span style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>English <span style={{ fontSize: "14px", color: "#7A7286" }}>· hello</span></span><span className="mono" style={{ fontSize: "11px", color: "#7A7286" }}>FLUENT</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "9px 0" }}><span style={{ fontSize: "22px", letterSpacing: "-0.02em" }}>Deutsch <span style={{ fontSize: "14px", color: "#7A7286" }}>· hallo</span></span><span className="mono" style={{ fontSize: "11px", color: "#7A7286" }}>B1</span></div>
            </div>
          </div>
    
          {/* recognition */}
          <div className="lift" style={{ background: "#FFFFFF", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}>
            <p className="mono" style={{ margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "var(--accent-ink)" }}>RECOGNITION</p>
            <p style={{ margin: "0", fontSize: "84px", fontWeight: "400", letterSpacing: "-0.06em", lineHeight: "0.9" }}>10<span style={{ color: "var(--accent)" }}>+</span></p>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Awards and scholarships along the way, including the Carleton Senate Medal.</p>
          </div>
    
          {/* resume */}
          <a id="resume" href="/winny-kameni-cv.pdf" className="lift" style={{ background: "#241C30", color: "#F8F5FB", borderRadius: "24px", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px", minHeight: "220px", position: "relative", overflow: "hidden" }}>
            <span aria-hidden="true" style={{ position: "absolute", right: "-60px", top: "-60px", width: "180px", height: "180px", borderRadius: "50%", background: "var(--irid)", opacity: "0.85" }}></span>
            <p className="mono" style={{ position: "relative", margin: "0", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(248,245,251,0.7)" }}>RESUME · PDF</p>
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
              <p style={{ margin: "0", fontSize: "30px", fontWeight: "500", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Download<br />my CV</p>
              <span aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#F8F5FB", color: "#241C30", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14M6 13l6 6 6-6"></path></svg></span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
