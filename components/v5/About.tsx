export function About() {
  return (
    <section id="about" style={{ background: "#FCFAF6", padding: "120px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-end", paddingBottom: "48px", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
          <h2 style={{ flex: "999 1 620px", minWidth: "0", margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>I design the test, build the setup, <span style={{ color: "var(--accent-ink)" }}>and stand behind the data.</span></h2>
          <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#665E72" }}>Graduate researcher in photonics and optical test technician, based in Ottawa.</p>
        </div>
    
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", marginTop: "56px" }}>
          <div style={{ flex: "1 1 520px", minWidth: "0", fontSize: "19px", lineHeight: "1.65", color: "#393148" }}>
            <p style={{ margin: "0" }}>I'm an MASc student in Electrical &amp; Computer Engineering at Carleton University, working with Dr. Christopher Smelser, and an optical test technician at Credo Semiconductor, where I characterise and validate optical devices for high-speed communication.</p>
            <p style={{ margin: "20px 0 0" }}>I studied optical systems and sensors at Carleton and photonics and laser technology at Algonquin College. Along the way I automated strain testing of fibre Bragg gratings, designed the target terminal for a free-space optical link with the National Research Council, and worked on ECG signal processing.</p>
            <p style={{ margin: "20px 0 0" }}>Outside work I volunteer with Optica and IEEE. For four years I chaired the IEEE Algonquin Student Branch and led the Optica student chapter, and I'm now the student representative for the IEEE Ottawa Section.</p>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: "0", background: "#241C30", color: "#F8F5FB", borderRadius: "28px", padding: "30px", position: "relative", overflow: "hidden" }}>
            <span aria-hidden="true" style={{ position: "absolute", right: "-50px", top: "-70px", width: "220px", height: "220px", borderRadius: "50%", background: "var(--irid)", opacity: "0.3" }}></span>
            <p className="mono" style={{ position: "relative", margin: "0 0 8px", fontSize: "11px", letterSpacing: "0.14em", color: "#CDB8F0" }}>RIGHT NOW</p>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderBottom: "1px solid rgba(248,245,251,0.12)" }}>
                <span aria-hidden="true" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "rgba(248,245,251,0.08)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#CDB8F0" strokeWidth="1.5"><path d="M2 9 L12 4 L22 9 L12 14 Z"></path><path d="M6 11 V16 C8.5 18.5 15.5 18.5 18 16 V11"></path></svg></span>
                <div style={{ flex: "1" }}><p style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>MASc, photonics research</p><p style={{ margin: "2px 0 0", fontSize: "14px", color: "rgba(248,245,251,0.65)" }}>Carleton University</p></div>
                <span className="mono" style={{ fontSize: "11px", color: "rgba(248,245,251,0.55)", whiteSpace: "nowrap" }}>SEPT 2026 →</span>
              </div>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0", borderBottom: "1px solid rgba(248,245,251,0.12)" }}>
                <span aria-hidden="true" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "rgba(248,245,251,0.08)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#D9C0F5" strokeWidth="1.5"><rect x="2" y="5" width="20" height="14" rx="2.5"></rect><path d="M5 15 C8 15 9 15 10.5 11 C11.3 8 12.7 8 13.5 11 C15 15 16 15 19 15"></path></svg></span>
                <div style={{ flex: "1" }}><p style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>Optical Test Technician</p><p style={{ margin: "2px 0 0", fontSize: "14px", color: "rgba(248,245,251,0.65)" }}>Credo Semiconductor</p></div>
                <span className="mono" style={{ fontSize: "11px", color: "rgba(248,245,251,0.55)", whiteSpace: "nowrap" }}>APR 2026 →</span>
              </div>
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "18px 0 4px" }}>
                <span aria-hidden="true" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "rgba(248,245,251,0.08)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#E9D3B4" strokeWidth="1.5"><circle cx="8" cy="8" r="3"></circle><circle cx="17" cy="9" r="2.4"></circle><path d="M2 20 C2 15.5 5 13 8 13 C11 13 14 15.5 14 20"></path><path d="M14 14.5 C15 13.6 16 13.3 17 13.3 C20 13.3 22 15.4 22 19"></path></svg></span>
                <div style={{ flex: "1" }}><p style={{ margin: "0", fontSize: "18px", fontWeight: "500" }}>Student Representative</p><p style={{ margin: "2px 0 0", fontSize: "14px", color: "rgba(248,245,251,0.65)" }}>IEEE Ottawa Section</p></div>
                <span className="mono" style={{ fontSize: "11px", padding: "4px 8px", borderRadius: "999px", background: "var(--irid)", color: "#241C30", whiteSpace: "nowrap" }}>NEW</span>
              </div>
            </div>
          </div>
        </div>
    
        {/* path */}
        <div style={{ marginTop: "88px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "20px", flexWrap: "wrap", marginBottom: "28px" }}>
            <p style={{ margin: "0", fontSize: "28px", fontWeight: "500", letterSpacing: "-0.03em" }}>The path so far</p>
            <p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286" }}>2022 → TODAY</p>
          </div>
          <div style={{ position: "relative" }}>
            <svg aria-hidden="true" viewBox="0 0 1000 40" preserveAspectRatio="none" style={{ position: "absolute", left: "0", right: "0", top: "14px", width: "100%", height: "40px" }}>
              <defs><linearGradient id="storyg5" x1="0" x2="1"><stop offset="0" stopColor="#E3CDAE"></stop><stop offset="0.5" stopColor="#C9A9F0"></stop><stop offset="1" stopColor="#7C5CC4"></stop></linearGradient></defs>
              <path className="d0" pathLength="100" d="M10 20 C120 0 200 40 300 20 S500 0 600 20 S800 40 990 20" fill="none" stroke="url(#storyg5)" strokeWidth="2"></path>
            </svg>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
              <div className="lift" style={{ background: "#FFFFFF", borderRadius: "22px", padding: "22px", marginTop: "44px" }}>
                <p className="mono" style={{ margin: "0", fontSize: "11px", color: "var(--accent-ink)" }}>2022</p>
                <p style={{ margin: "10px 0 0", fontSize: "20px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.2" }}>Photonics at Carleton × Algonquin</p>
                <p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Started the joint program in optical systems and photonics, and took on the IEEE branch and Optica chapter.</p>
              </div>
              <div className="lift" style={{ background: "#FFFFFF", borderRadius: "22px", padding: "22px", marginTop: "44px" }}>
                <p className="mono" style={{ margin: "0", fontSize: "11px", color: "var(--accent-ink)" }}>2024</p>
                <p style={{ margin: "10px 0 0", fontSize: "20px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.2" }}>Into the lab</p>
                <p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Research at COIL and Carleton SCE, and teaching labs as a TA.</p>
              </div>
              <div className="lift" style={{ background: "#FFFFFF", borderRadius: "22px", padding: "22px", marginTop: "44px" }}>
                <p className="mono" style={{ margin: "0", fontSize: "11px", color: "var(--accent-ink)" }}>2025</p>
                <p style={{ margin: "10px 0 0", fontSize: "20px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.2" }}>National Research Council</p>
                <p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.5", color: "#665E72" }}>Student research on free-space optical links.</p>
              </div>
              <div className="lift" style={{ background: "#241C30", color: "#F8F5FB", borderRadius: "22px", padding: "22px", marginTop: "44px" }}>
                <p className="mono" style={{ margin: "0", fontSize: "11px", color: "#CDB8F0" }}>2026 · NOW</p>
                <p style={{ margin: "10px 0 0", fontSize: "20px", fontWeight: "500", letterSpacing: "-0.02em", lineHeight: "1.2" }}>Credo and the MASc</p>
                <p style={{ margin: "8px 0 0", fontSize: "14px", lineHeight: "1.5", color: "rgba(248,245,251,0.7)" }}>Graduated with the Senate Medal, joined Credo in optical test and began graduate research.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
