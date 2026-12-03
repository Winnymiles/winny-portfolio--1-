export function Nav() {
  return (
    <header style={{ position: "relative", zIndex: "2" }}>
      <div className="wrap" style={{ height: "76px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span aria-hidden="true" style={{ width: "26px", height: "26px", borderRadius: "50%", background: "var(--irid)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#241C30" }}></span></span>
          <span style={{ fontSize: "19px", fontWeight: "600", letterSpacing: "-0.02em" }}>Winny Kameni</span>
        </a>
        <nav className="navlinks" aria-label="Main" style={{ fontSize: "15px", color: "#665E72" }}>
          <a href="#about">About</a><a href="#research">Research</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#honours">Awards</a><a href="#contact">Contact</a>
        </nav>
        <a href="/winny-kameni-cv.pdf" style={{ display: "inline-flex", alignItems: "center", gap: "10px", height: "42px", padding: "0 20px", background: "#241C30", color: "#F8F5FB", fontSize: "14px", fontWeight: "500", borderRadius: "999px" }}>Resume <span aria-hidden="true">↓</span></a>
      </div>
    </header>
  )
}
