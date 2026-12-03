"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

const ACCENT = "#7C5CC4"
const ACCENT_INK = "#5B3F9E"
const TH = { skyTop: "#E4DCF3", panel: "#F6F1EA", skyline: "#E7E0EE", beam2: "#B39BE6", solar: "#E3CDAE", track: "#E9E1F3" }

type Mode = "auto" | "manual"
type Weather = "clear" | "fog" | "rain"
type State = { t: number; mode: Mode; theta: number; aim: number; weather: Weather; acqStart: number; lockTime: number | null; now: number }

const dronePos = (t: number) => ({ x: 600 + 300 * Math.sin(t * 0.45), y: 150 + 55 * Math.sin(t * 1.05 + 1) })
const targetAngle = (t: number) => {
  const d = dronePos(t)
  return (Math.atan2(d.y + 54 - 372, d.x - 110) * 180) / Math.PI
}

function step(s: State): State {
  const t = s.t + 0.06
  const now = s.now + 0.06
  let theta = s.theta
  if (s.mode === "auto") {
    const gain = now - s.acqStart < 0.8 ? 0.02 : 0.16
    theta = theta + (targetAngle(t) - theta) * gain
  } else {
    theta = -70 + (s.aim / 1000) * 70
  }
  const err = Math.abs(theta - targetAngle(t))
  let lockTime = s.lockTime
  if (lockTime === null && err < 1.2 && s.weather !== "rain") lockTime = now - s.acqStart
  return { ...s, t, now, theta, lockTime }
}

const btn = (on: boolean): CSSProperties =>
  on
    ? { border: "1px solid #241C30", background: "#241C30", color: "#F8F5FB" }
    : { border: "1px solid rgba(36,28,48,0.18)", background: "#FFFFFF", color: "#241C30" }

const RAIN = [
  [60, 20], [160, 70], [250, 10], [340, 90], [430, 40], [520, 120], [610, 30], [700, 100], [790, 20], [880, 80], [960, 40],
  [100, 200], [200, 260], [300, 220], [400, 280], [500, 210], [600, 270], [700, 230], [800, 290], [900, 220],
]

const mono: CSSProperties = { fontFamily: "'JetBrains Mono', ui-monospace, monospace" }
const panelCard: CSSProperties = { background: TH.panel, borderRadius: "20px", padding: "16px 18px" }
const label: CSSProperties = { ...mono, margin: 0, fontSize: "11px", letterSpacing: "0.1em", color: "#665E72" }

export function DroneDemo() {
  const [s, setS] = useState<State>({ t: 0, mode: "auto", theta: -8, aim: 500, weather: "clear", acqStart: 0, lockTime: null, now: 0 })
  const visible = useRef(true)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // only animate while the demo is on screen
    const el = rootRef.current
    const io = el ? new IntersectionObserver(([e]) => (visible.current = e.isIntersecting)) : null
    if (el && io) io.observe(el)
    const id = setInterval(() => {
      if (visible.current) setS(step)
    }, 60)
    return () => {
      clearInterval(id)
      io?.disconnect()
    }
  }, [])

  const d = dronePos(s.t)
  const err = Math.abs(s.theta - targetAngle(s.t))
  const rain = s.weather === "rain"
  const fog = s.weather === "fog"
  const locked = err < 1.2 && !rain
  let q = Math.max(0, 1 - err / 5)
  if (fog) q *= 0.42
  if (rain) q = 0
  const rad = (s.theta * Math.PI) / 180
  const beamX = 110 + Math.cos(rad) * 1300
  const beamY = 372 + Math.sin(rad) * 1300

  let statusText = "Searching…"
  let statusDot = "#B7AFC4"
  if (rain) {
    statusText = "Lid closed · link paused"
    statusDot = "#7D6142"
  } else if (locked) {
    statusText = fog ? "Locked · fog is attenuating" : "Locked on retroreflector"
    statusDot = ACCENT
  } else if (s.mode === "manual") statusText = "Manual · align the beam"

  const weatherNote = rain
    ? "Rain sensor tripped. The relay closes the lid over the retroreflector until it clears."
    : fog
      ? "Fog scatters the beam. The link holds, but with much less margin."
      : "Clear sky. Lid open, sensors reporting normal conditions."

  const set = (patch: Partial<State> | ((p: State) => Partial<State>)) =>
    setS((p) => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) }))

  return (
    <div ref={rootRef} style={{ color: "#241C30", background: "#FFFFFF", borderRadius: "28px", padding: "clamp(20px, 3vw, 32px)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          <p style={{ ...mono, margin: 0, fontSize: "11px", letterSpacing: "0.14em", color: ACCENT_INK }}>TRY IT · FREE-SPACE OPTICAL LINK</p>
          <h2 style={{ margin: "12px 0 0", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 500, letterSpacing: "-0.035em", lineHeight: 1.08 }}>Keep the laser on a moving drone.</h2>
          <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: 1.6, color: "#665E72", maxWidth: "600px" }}>
            A ground terminal aims a laser at a retroreflector carried by a drone. Let machine vision track it, or take the controls and try to hold the beam yourself. Then change the weather and watch the target terminal protect itself.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button type="button" className="dd-btn" aria-pressed={s.mode === "auto"} style={btn(s.mode === "auto")} onClick={() => set((p) => ({ mode: "auto", acqStart: p.now, lockTime: null }))}>Auto-track</button>
          <button type="button" className="dd-btn" aria-pressed={s.mode === "manual"} style={btn(s.mode === "manual")} onClick={() => set((p) => ({ mode: "manual", aim: Math.round(((p.theta + 70) / 70) * 1000), lockTime: null, acqStart: p.now }))}>Manual</button>
          <button type="button" className="dd-btn" style={btn(false)} onClick={() => set((p) => ({ theta: p.theta - 18, acqStart: p.now, lockTime: null }))}>Re-acquire</button>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "24px", alignItems: "stretch" }}>
        <div style={{ flex: "999 1 620px", minWidth: 0, borderRadius: "22px", overflow: "hidden", background: TH.panel, position: "relative" }}>
          <svg viewBox="0 0 1000 460" role="img" aria-label="Simulation: a ground terminal on the left points a laser beam at a drone flying across the sky. The drone carries a small weather-sealed terminal with a retroreflector." style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <linearGradient id="ddsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={TH.skyTop} /><stop offset="1" stopColor={TH.panel} /></linearGradient>
              <linearGradient id="ddbeam" x1="0" x2="1"><stop offset="0" stopColor={ACCENT} /><stop offset="1" stopColor={TH.beam2} /></linearGradient>
              <filter id="ddglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
            </defs>
            <rect x="0" y="0" width="1000" height="460" fill="url(#ddsky)" />
            <path d="M0 400 H70 V372 H110 V384 H170 V360 H220 V392 H330 V378 H360 V352 H392 V378 H520 V388 H620 V366 H660 V388 H780 V374 H840 V394 H1000 V460 H0 Z" fill={TH.skyline} />
            <line x1="0" y1="420" x2="1000" y2="420" stroke="#241C30" strokeOpacity="0.2" />

            <g opacity={rain ? 0.15 : 1}>
              <line x1="110" y1="372" x2={beamX} y2={beamY} stroke={ACCENT} strokeWidth="10" strokeOpacity="0.35" filter="url(#ddglow)" />
              <line x1="110" y1="372" x2={beamX} y2={beamY} stroke="url(#ddbeam)" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {locked && <line x1={d.x} y1={d.y + 54} x2="110" y2="372" stroke="#241C30" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="6 6" />}

            <rect x="0" y="0" width="1000" height="460" fill={TH.panel} opacity={fog ? 0.55 : 0} style={{ transition: "opacity .4s" }} />
            {rain && (
              <g className="dd-rain" stroke="#857D90" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round">
                {RAIN.map(([x, y]) => <line key={`${x}-${y}`} x1={x} y1={y} x2={x - 8} y2={y + 24} />)}
              </g>
            )}

            <g stroke="#241C30" strokeWidth="1.6" fill="none" strokeLinecap="round"><path d="M110 380 L88 420 M110 380 L132 420 M110 380 V420" /></g>
            <g transform={`rotate(${s.theta.toFixed(2)} 110 372)`}>
              <rect x="92" y="362" width="52" height="20" rx="6" fill="#241C30" />
              <rect x="140" y="365" width="10" height="14" rx="2" fill={ACCENT} />
            </g>
            <circle cx="110" cy="372" r="6" fill="#FFFFFF" stroke="#241C30" strokeWidth="1.6" />
            <text x="58" y="444" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#665E72">GROUND TERMINAL</text>

            <g transform={`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`}>
              <g fill="none" stroke={locked ? ACCENT : "#857D90"} strokeWidth="2" opacity={s.mode === "auto" ? 1 : 0.35}>
                <path d="M-62 -34 h14 M-62 -34 v14 M62 -34 h-14 M62 -34 v14 M-62 66 h14 M-62 66 v-14 M62 66 h-14 M62 66 v-14" />
              </g>
              <g stroke="#241C30" strokeWidth="2.4" strokeLinecap="round"><line x1="-40" y1="-10" x2="40" y2="-10" /></g>
              <rect x="-16" y="-16" width="32" height="12" rx="5" fill="#241C30" />
              <g stroke="#241C30" strokeWidth="1.6" fill="none">
                <ellipse className="dd-rotor" cx="-40" cy="-16" rx="18" ry="3" />
                <ellipse className="dd-rotor" cx="40" cy="-16" rx="18" ry="3" />
              </g>
              <line x1="-40" y1="-16" x2="-40" y2="-10" stroke="#241C30" strokeWidth="2" />
              <line x1="40" y1="-16" x2="40" y2="-10" stroke="#241C30" strokeWidth="2" />
              <line x1="0" y1="-4" x2="0" y2="8" stroke="#241C30" strokeWidth="1.6" />
              <rect x="-24" y="8" width="48" height="34" rx="6" fill="#FFFFFF" stroke="#241C30" strokeWidth="1.6" />
              <rect x="-18" y="12" width="12" height="7" rx="1.5" fill={TH.solar} />
              <path d="M-12 42 l12 12 l12 -12 z" fill={locked ? ACCENT : "#FFFFFF"} stroke="#241C30" strokeWidth="1.4" />
              <g transform={`rotate(${rain ? 0 : -110} -26 42)`} style={{ transition: "transform .5s" }}>
                <rect x="-26" y="40" width="52" height="16" rx="4" fill="#241C30" fillOpacity="0.92" />
              </g>
            </g>

            <g transform="translate(704 24)">
              <rect width="272" height="40" rx="20" fill="#FFFFFF" fillOpacity="0.9" />
              <circle cx="22" cy="20" r="6" fill={statusDot} />
              <text x="38" y="25" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fill="#241C30">{statusText}</text>
            </g>
          </svg>

          {s.mode === "manual" && (
            <div style={{ padding: "14px 20px 18px", background: "#FFFFFF", borderTop: "1px solid rgba(36,28,48,0.08)" }}>
              <label htmlFor="dd-aim" style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#48405A" }}>
                <span>Aim the ground terminal</span>
                <span style={{ ...mono, fontSize: "12px" }}>{s.theta.toFixed(1)}°</span>
              </label>
              <input id="dd-aim" className="dd-range" type="range" min={0} max={1000} value={Math.round(s.aim)} onChange={(e) => set({ aim: Number(e.target.value) })} />
            </div>
          )}
        </div>

        <div style={{ flex: "1 1 280px", minWidth: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ background: TH.panel, borderRadius: "20px", padding: "18px 20px" }}>
            <p style={{ ...label, letterSpacing: "0.14em" }}>LINK QUALITY</p>
            <p style={{ margin: "8px 0 0", fontSize: "40px", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>
              {Math.round(q * 100)}
              <span style={{ fontSize: "18px", color: "#7A7286" }}>%</span>
            </p>
            <div style={{ marginTop: "12px", height: "8px", borderRadius: "999px", background: TH.track, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: "999px", transition: "width .2s", width: `${Math.round(q * 100)}%`, background: `linear-gradient(90deg, ${ACCENT}, ${TH.beam2})` }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
            <div style={panelCard}>
              <p style={label}>POINTING ERROR</p>
              <p style={{ margin: "6px 0 0", fontSize: "22px", fontWeight: 500, letterSpacing: "-0.02em" }}>{rain ? "—" : `${err.toFixed(1)}°`}</p>
            </div>
            <div style={panelCard}>
              <p style={label}>TIME TO LOCK</p>
              <p style={{ margin: "6px 0 0", fontSize: "22px", fontWeight: 500, letterSpacing: "-0.02em" }}>{s.lockTime === null ? (rain ? "Paused" : "…") : `${s.lockTime.toFixed(1)} s`}</p>
            </div>
          </div>
          <div style={panelCard}>
            <p style={{ ...label, letterSpacing: "0.14em", marginBottom: "10px" }}>WEATHER AT THE TARGET</p>
            <div role="group" aria-label="Weather" style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <button type="button" className="dd-btn" aria-pressed={s.weather === "clear"} style={btn(s.weather === "clear")} onClick={() => set({ weather: "clear" })}>Clear</button>
              <button type="button" className="dd-btn" aria-pressed={fog} style={btn(fog)} onClick={() => set({ weather: "fog" })}>Fog</button>
              <button type="button" className="dd-btn" aria-pressed={rain} style={btn(rain)} onClick={() => set((p) => ({ weather: "rain", lockTime: null, acqStart: p.now }))}>Rain</button>
            </div>
            <p style={{ margin: "12px 0 0", fontSize: "14px", lineHeight: 1.5, color: "#48405A" }}>{weatherNote}</p>
          </div>
          <p style={{ ...mono, margin: "auto 0 0", fontSize: "11px", lineHeight: 1.6, color: "#7A7286" }}>
            Illustrative simulation of the NRC free-space link. I designed the target terminal: sealed enclosure, solar power, weather sensors and a relay-driven lid.
          </p>
        </div>
      </div>
    </div>
  )
}
