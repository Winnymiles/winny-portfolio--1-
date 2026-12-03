export function Contact() {
  return (
    <section id="contact" style={{ background: "#241C30", color: "#F8F5FB", padding: "104px 0 40px" }}>
      <div aria-hidden="true" style={{ overflow: "hidden", padding: "8px 0" }}>
        <div className="marq" style={{ fontSize: "clamp(64px, 9vw, 140px)", fontWeight: "500", letterSpacing: "-0.05em", lineHeight: "1.05", whiteSpace: "nowrap" }}>
          <span style={{ paddingRight: "48px" }}>Bonjour <span style={{ color: "#CDB8F0" }}>✦</span> Hello <span style={{ color: "#D9C0F5" }}>✦</span> Hallo <span style={{ color: "#E9D3B4" }}>✦</span> Salut <span style={{ color: "#CDB8F0" }}>✦</span> Hi <span style={{ color: "#D9C0F5" }}>✦</span> Servus <span style={{ color: "#E9D3B4" }}>✦</span></span>
          <span style={{ paddingRight: "48px" }}>Bonjour <span style={{ color: "#CDB8F0" }}>✦</span> Hello <span style={{ color: "#D9C0F5" }}>✦</span> Hallo <span style={{ color: "#E9D3B4" }}>✦</span> Salut <span style={{ color: "#CDB8F0" }}>✦</span> Hi <span style={{ color: "#D9C0F5" }}>✦</span> Servus <span style={{ color: "#E9D3B4" }}>✦</span></span>
        </div>
        <div className="marqR" style={{ fontSize: "clamp(64px, 9vw, 140px)", fontWeight: "300", letterSpacing: "-0.05em", lineHeight: "1.05", whiteSpace: "nowrap", marginTop: "4px" }}>
          <span style={{ paddingRight: "48px", background: "var(--irid)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Au revoir · Goodbye · Auf Wiedersehen · À bientôt · See you soon · Tschüss ·&nbsp;</span>
          <span style={{ paddingRight: "48px", background: "var(--irid)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Au revoir · Goodbye · Auf Wiedersehen · À bientôt · See you soon · Tschüss ·&nbsp;</span>
        </div>
      </div>
    
      <div className="wrap" style={{ marginTop: "72px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ flex: "999 1 520px", minWidth: "0" }}>
            <h2 style={{ margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>Let's talk, <span style={{ color: "#CDB8F0" }}>in French, English or a little German.</span></h2>
            <p style={{ margin: "24px 0 0", fontSize: "18px", lineHeight: "1.6", color: "rgba(248,245,251,0.72)", maxWidth: "540px" }}>Open to research collaborations, optical test and photonics roles, and anyone who wants to get more students into optics.</p>
          </div>
          <div style={{ flex: "1 1 320px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <a href="mailto:kameniwinny@ieee.org" className="lift" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "20px 22px", background: "var(--irid)", color: "#241C30", borderRadius: "20px" }}><span><span className="mono" style={{ display: "block", fontSize: "11px", letterSpacing: "0.14em", opacity: "0.7" }}>EMAIL</span><span style={{ fontSize: "19px", fontWeight: "500" }}>kameniwinny@ieee.org</span></span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8"></path></svg></a>
            <a href="https://www.linkedin.com/in/winny-kameni-194349185/" className="lift" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "20px 22px", background: "#322842", borderRadius: "20px" }}><span><span className="mono" style={{ display: "block", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(248,245,251,0.55)" }}>LINKEDIN</span><span style={{ fontSize: "19px" }}>winny-kameni</span></span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8"></path></svg></a>
            <a href="https://github.com/Winnymiles" className="lift" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "20px 22px", background: "#322842", borderRadius: "20px" }}><span><span className="mono" style={{ display: "block", fontSize: "11px", letterSpacing: "0.14em", color: "rgba(248,245,251,0.55)" }}>GITHUB</span><span style={{ fontSize: "19px" }}>Winnymiles</span></span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17L17 7M9 7h8v8"></path></svg></a>
          </div>
        </div>
        <div className="mono" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginTop: "104px", paddingTop: "20px", borderTop: "1px solid rgba(248,245,251,0.14)", fontSize: "11px", letterSpacing: "0.1em", color: "rgba(248,245,251,0.55)" }}>
          <span>© 2026 WINNY KAMENI · OTTAWA, CANADA</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </section>
  )
}
