export function Toolkit() {
  return (
    <section aria-labelledby="toolkit" style={{ background: "#F6F1EA", padding: "120px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-end", paddingBottom: "48px", marginBottom: "48px", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
          <h2 id="toolkit" style={{ flex: "999 1 620px", minWidth: "0", margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>Instruments, code and tools <span style={{ color: "var(--accent-ink)" }}>I use every week.</span></h2>
          <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#665E72" }}>Grouped the way I use them: on the bench, in code, in design, and in how I run the work.</p>
        </div>
    
        <p className="mono" style={{ margin: "0 0 18px", fontSize: "11px", letterSpacing: "0.14em", color: "#48405A" }}>ON THE BENCH</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "12px", marginBottom: "48px" }}>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><rect x="3" y="5" width="26" height="20" rx="3"></rect><path d="M6 21 C11 21 12 21 14 15 C15 10 17 10 18 15 C20 21 22 21 26 21"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Optical spectrum analyser</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><circle cx="16" cy="17" r="11"></circle><path d="M16 17 L22 10"></path><path d="M8 17 h2 M22 17 h2 M16 9 v2"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Optical power meter</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><rect x="4" y="6" width="24" height="20" rx="3"></rect><path d="M9 12 h6 M9 16 h10"></path><circle cx="22" cy="20" r="2"></circle><circle cx="10" cy="21" r="1.5"></circle></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Source measurement unit</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><rect x="3" y="5" width="26" height="20" rx="3"></rect><path d="M5 15 h4 l2 -6 l3 12 l3 -10 l2 4 h8"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Oscilloscope</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><line x1="2" y1="16" x2="10" y2="16"></line><line x1="22" y1="16" x2="30" y2="16"></line><rect x="10" y="10" width="12" height="12" rx="3"></rect><path d="M13 19 L19 13"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Variable optical attenuator</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><line x1="2" y1="16" x2="13" y2="16"></line><line x1="19" y1="16" x2="30" y2="16"></line><path d="M14 10 l2 6 l2 -6 M14 22 l2 -6 l2 6"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Fibre splicing</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><rect x="3" y="12" width="12" height="8" rx="2"></rect><line x1="15" y1="16" x2="26" y2="16"></line><path d="M26 11 v10 l4 -5 z"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Lasers &amp; photodiodes</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><circle cx="16" cy="16" r="9"></circle><path d="M16 3 v8 M16 21 v8 M3 16 h8 M21 16 h8"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Optical alignment</p></div>
          <div className="lift" style={{ background: "var(--accent-soft)", borderRadius: "20px", padding: "18px", display: "flex", flexDirection: "column", gap: "22px" }}><svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="#5B3F9E" strokeWidth="1.5"><rect x="3" y="20" width="8" height="8" rx="2"></rect><path d="M11 22 L26 8" strokeDasharray="2 2"></path><path d="M26 4 l3 3 l-3 3 l-3 -3 z"></path></svg><p style={{ margin: "0", fontSize: "15px", lineHeight: "1.25" }}>Free-space optical systems</p></div>
        </div>
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
          <div>
            <p className="mono" style={{ margin: "0 0 18px", fontSize: "11px", letterSpacing: "0.14em", color: "#48405A" }}>CODE &amp; AUTOMATION</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>Python · instrument APIs</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>MATLAB</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>LabVIEW</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>C / C++</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>Git</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>Data analysis</span>
            </div>
          </div>
          <div>
            <p className="mono" style={{ margin: "0 0 18px", fontSize: "11px", letterSpacing: "0.14em", color: "#48405A" }}>DESIGN TOOLS</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>Zemax OpticStudio</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>SolidWorks</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>AutoCAD</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>3D printing</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#FFFFFF", fontSize: "15px" }}>Arduino / ESP32</span>
            </div>
          </div>
          <div>
            <p className="mono" style={{ margin: "0 0 18px", fontSize: "11px", letterSpacing: "0.14em", color: "#48405A" }}>HOW I WORK</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "15px" }}>Experimental design</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "15px" }}>Root-cause analysis</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "15px" }}>Test automation</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "15px" }}>Technical documentation</span>
              <span style={{ padding: "12px 18px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "15px" }}>Cross-functional teams</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
