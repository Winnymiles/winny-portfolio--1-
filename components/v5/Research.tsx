export function Research() {
  return (
    <section id="research" style={{ background: "#F6F1EA", padding: "120px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-end", paddingBottom: "48px", marginBottom: "56px", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
          <h2 style={{ flex: "999 1 620px", minWidth: "0", margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>Research across fibre sensing, <span style={{ color: "var(--accent-ink)" }}>free-space links and biomedical signals.</span></h2>
          <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#665E72" }}>Three research groups at Carleton and the National Research Council, 2024 to 2026.</p>
        </div>
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
          {/* COIL */}
          <article className="lift" style={{ background: "#FFFFFF", borderRadius: "28px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "5 / 4", background: "radial-gradient(90% 80% at 50% 60%, var(--accent-soft), #FFFFFF 70%)", padding: "22px", display: "flex", flexDirection: "column" }}>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#7A7286" }}><span>COIL · CARLETON</span><span>2024 – 25</span></div>
              <svg role="img" aria-label="Illustration: a fibre with a Bragg grating is stretched; its reflected peak shifts to a longer wavelength" viewBox="0 0 300 240" style={{ flex: "1", width: "100%", marginTop: "8px" }}>
                <g fill="none" stroke="#241C30" strokeOpacity="0.55" strokeWidth="1.2">
                  <line x1="20" y1="70" x2="280" y2="70"></line>
                  <line x1="110" y1="60" x2="110" y2="80"></line><line x1="118" y1="60" x2="118" y2="80"></line><line x1="126" y1="60" x2="126" y2="80"></line><line x1="134" y1="60" x2="134" y2="80"></line><line x1="142" y1="60" x2="142" y2="80"></line><line x1="150" y1="60" x2="150" y2="80"></line><line x1="158" y1="60" x2="158" y2="80"></line><line x1="166" y1="60" x2="166" y2="80"></line><line x1="174" y1="60" x2="174" y2="80"></line><line x1="182" y1="60" x2="182" y2="80"></line><line x1="190" y1="60" x2="190" y2="80"></line>
                  <path d="M60 40 h-36 m0 0 l7 -5 m-7 5 l7 5"></path><path d="M240 40 h36 m0 0 l-7 -5 m7 5 l-7 5"></path>
                  <line x1="30" y1="215" x2="280" y2="215"></line><line x1="30" y1="215" x2="30" y2="120"></line>
                  <path d="M30 213 C100 213 110 213 118 186 C124 138 130 138 136 186 C142 213 160 213 280 213" strokeDasharray="3 4" strokeOpacity="0.4"></path>
                </g>
                <path d="M30 213 C130 213 140 213 150 182 C157 128 163 128 170 182 C178 213 200 213 280 213" fill="none" stroke="#5B3F9E" strokeWidth="2"></path>
                <path d="M136 138 h22 m0 0 l-5 -4 m5 4 l-5 4" fill="none" stroke="#5B3F9E" strokeWidth="1.3"></path>
              </svg>
            </div>
            <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px", flex: "1" }}>
              <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.15" }}>Automated strain testing of fibre Bragg gratings</h3>
              <p style={{ margin: "0", fontSize: "14px", color: "#7A7286" }}>With Dr. Christopher Smelser and James Neumann · Oct 2024 – Apr 2025</p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Built the automation that applies strain to the fibres, ran the spectral monitoring and analysed the results for the group. Also characterised 3D-printed aspheric lenses.</p>
              <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(36,28,48,0.08)", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>FBGs</span><span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>OSA</span><span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>Python</span>
              </div>
            </div>
          </article>
    
          {/* NRC */}
          <article className="lift" style={{ background: "#FFFFFF", borderRadius: "28px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "5 / 4", position: "relative", background: "#241C30" }}>
              <img src="/fso-research.jpg" alt="Winny and teammates on the NRC rooftop next to the observatory dome" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
              <div className="mono" style={{ position: "absolute", left: "14px", right: "14px", top: "14px", display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#FFFFFF" }}><span style={{ padding: "5px 10px", borderRadius: "999px", background: "rgba(36,28,48,0.6)", backdropFilter: "blur(6px)" }}>NRC CANADA</span><span style={{ padding: "5px 10px", borderRadius: "999px", background: "rgba(36,28,48,0.6)", backdropFilter: "blur(6px)" }}>2025 – 26</span></div>
            </div>
            <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px", flex: "1" }}>
              <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.15" }}>A free-space optical link that tracks a drone</h3>
              <p style={{ margin: "0", fontSize: "14px", color: "#7A7286" }}>Supervised by Dr. Cheriton and Dr. Almuhtadi · Sept 2025 – June 2026</p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Machine vision steers a laser onto a retroreflector carried by a drone. I designed the target terminal: a weather-sealed enclosure with solar power, weather sensors and a protective lid.</p>
              <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(36,28,48,0.08)", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>Free-space optics</span><span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>Arduino</span>
                <a href="https://fso-system-free-space-optical-commu.vercel.app/" style={{ marginLeft: "auto", fontSize: "14px", fontWeight: "500", color: "var(--accent-ink)" }}>Project site ↗</a>
              </div>
            </div>
          </article>
    
          {/* ECG */}
          <article className="lift" style={{ background: "#FFFFFF", borderRadius: "28px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ aspectRatio: "5 / 4", background: "radial-gradient(90% 80% at 50% 60%, #EFE4FA, #FFFFFF 70%)", padding: "22px", display: "flex", flexDirection: "column" }}>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#7A7286" }}><span>CARLETON SCE</span><span>2024 – 26</span></div>
              <svg role="img" aria-label="Illustration: a noisy ECG signal passes through a filter and comes out clean" viewBox="0 0 300 240" style={{ flex: "1", width: "100%", marginTop: "8px" }}>
                <polyline fill="none" stroke="#241C30" strokeOpacity="0.5" strokeWidth="1.1" points="10,60 18,56 24,64 30,54 36,62 42,50 48,66 52,20 58,94 64,56 70,64 76,52 82,62 88,58 94,64 100,54 106,60 112,48 118,68 122,22 128,90 134,54 140,64 146,56 152,62 160,60"></polyline>
                <rect x="110" y="108" width="80" height="40" rx="10" fill="#FFFFFF" stroke="#241C30" strokeOpacity="0.55" strokeWidth="1.2"></rect>
                <text x="150" y="132" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#665E72">FILTER</text>
                <path d="M150 94 v12 m0 0 l-4 -5 m4 5 l4 -5 M150 150 v12 m0 0 l-4 -5 m4 5 l4 -5" fill="none" stroke="#241C30" strokeOpacity="0.45"></path>
                <polyline fill="none" stroke="#5B3F9E" strokeWidth="2" points="10,200 40,200 48,200 54,192 60,208 66,166 72,226 78,200 120,200 128,200 134,192 140,208 146,166 152,226 158,200 200,200 208,200 214,192 220,208 226,166 232,226 238,200 290,200"></polyline>
              </svg>
            </div>
            <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px", flex: "1" }}>
              <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em", lineHeight: "1.15" }}>ECG denoising for cardiovascular detection</h3>
              <p style={{ margin: "0", fontSize: "14px", color: "#7A7286" }}>With Sima Soltanpour · Sept 2024 – Jan 2026</p>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Wiener and wavelet filtering pipelines in MATLAB that clean noisy wearable ECG, then validated against datasets so a classifier can detect cardiovascular risk.</p>
              <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(36,28,48,0.08)", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>MATLAB</span><span className="mono" style={{ fontSize: "11px", padding: "5px 10px", borderRadius: "999px", background: "#F6F1EA" }}>DSP</span>
                <a href="#projects" style={{ marginLeft: "auto", fontSize: "14px", fontWeight: "500", color: "var(--accent-ink)" }}>Related projects →</a>
              </div>
            </div>
          </article>
        </div>
    
        <div style={{ marginTop: "64px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <span className="mono" style={{ fontSize: "11px", letterSpacing: "0.14em", color: "#7A7286", marginRight: "12px" }}>RESEARCH INTERESTS</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Fibre Bragg gratings</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Silicon photonics</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Optical communications</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Free-space optics</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Optical test automation</span>
          <span style={{ padding: "10px 18px", background: "#FFFFFF", borderRadius: "999px", fontSize: "15px" }}>Fibre sensing</span>
        </div>
      </div>
    </section>
  )
}
