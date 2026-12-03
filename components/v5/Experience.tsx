export function Experience() {
  return (
    <section id="experience" style={{ background: "#FCFAF6", padding: "120px 0" }}>
      <div className="wrap">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-end", paddingBottom: "48px", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
          <h2 style={{ flex: "999 1 620px", minWidth: "0", margin: "0", fontWeight: "400", fontSize: "clamp(42px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-0.04em" }}>Research and industry, <span style={{ color: "var(--accent-ink)" }}>running in parallel.</span></h2>
          <p style={{ flex: "1 1 280px", margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#665E72" }}>Since 2023 I've held lab research roles alongside industry and teaching work.</p>
        </div>
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "48px", marginTop: "56px" }}>
          <div>
            <p style={{ margin: "0 0 16px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 14px", borderRadius: "999px", background: "#241C30", color: "#F8F5FB", fontSize: "13px" }}>Research</p>
            <div style={{ borderTop: "1px solid #241C30" }}>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Student Researcher</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>SEPT 2025 – JUNE 2026</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>National Research Council Canada</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Free-space optical link with a machine-vision receiver that tracks a drone. Owned the target terminal; supported integration and rooftop testing.</p>
              </div>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Research Assistant</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>OCT 2024 – APR 2025</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>Carleton Optical Innovation Laboratory</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Built the automation that applies strain to fibre Bragg gratings, ran the monitoring and analysed the results, with Dr. Christopher Smelser and James Neumann.</p>
              </div>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Research Assistant</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>SEPT 2024 – JAN 2026</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>Carleton University — Systems &amp; Computer Engineering</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Signal processing for biomedical ECG denoising in MATLAB, with Sima Soltanpour.</p>
              </div>
            </div>
          </div>
          <div>
            <p style={{ margin: "0 0 16px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "7px 14px", borderRadius: "999px", background: "var(--accent-soft)", color: "var(--accent-ink)", fontSize: "13px" }}>Industry &amp; teaching</p>
            <div style={{ borderTop: "1px solid #241C30" }}>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Optical Test Technician</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>APR 2026 – PRESENT</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>Credo Semiconductor · Ottawa</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Characterisation, validation and performance testing of optical devices for high-speed optical communication.</p>
                <ul style={{ margin: "12px 0 0", padding: "0", listStyle: "none", fontSize: "14px", lineHeight: "1.5", color: "#48405A" }}>
                  <li style={{ padding: "5px 0" }}>— Python test scripts that drive instruments through their APIs</li>
                  <li style={{ padding: "5px 0" }}>— Measurements with OSAs, power meters, SMUs and oscilloscopes</li>
                  <li style={{ padding: "5px 0" }}>— Validating manufacturer data against engineering specifications</li>
                  <li style={{ padding: "5px 0" }}>— Troubleshooting setups and documenting procedures and results</li>
                </ul>
              </div>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Teaching Assistant</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>2024 – 2025</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>Carleton University</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Four semesters of labs in C, C++ and MATLAB, including digital signal processing.</p>
              </div>
              <div style={{ padding: "24px 0", borderBottom: "1px solid rgba(36,28,48,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}><p style={{ margin: "0", fontSize: "24px", fontWeight: "500", letterSpacing: "-0.025em" }}>Technical Support Specialist</p><p className="mono" style={{ margin: "0", fontSize: "11px", color: "#7A7286", whiteSpace: "nowrap" }}>JULY 2023 – APR 2024</p></div>
                <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#7A7286" }}>Xplore</p>
                <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#393148" }}>Diagnosed fibre-optic and satellite communication issues for customers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
