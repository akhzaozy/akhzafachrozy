"use client"
import { useState, useEffect, useRef } from "react"
import Loader         from "@/components/Loader"
import Navbar         from "@/components/Navbar"
import Hero           from "@/components/Hero"
import About          from "@/components/About"
import Projects       from "@/components/Projects"
import Experience     from "@/components/Experience"
import Contact        from "@/components/Contact"
import SpaceBackground from "@/components/SpaceBackground"
import { useStore }   from "@/lib/store"

// Astronaut SVG cursor
function AstronautCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trail1Ref = useRef<HTMLDivElement>(null)
  const trail2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = -200, my = -200
    let cx = -200, cy = -200
    let t1x = -200, t1y = -200
    let t2x = -200, t2y = -200
    let raf: number

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    window.addEventListener("mousemove", onMove)

    function animate() {
      // Smooth follow
      cx += (mx - cx) * 0.12
      cy += (my - cy) * 0.12
      t1x += (cx - t1x) * 0.2
      t1y += (cy - t1y) * 0.2
      t2x += (t1x - t2x) * 0.15
      t2y += (t1y - t2y) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.left = cx + "px"
        cursorRef.current.style.top  = cy + "px"
      }
      if (trail1Ref.current) {
        trail1Ref.current.style.left   = t1x + "px"
        trail1Ref.current.style.top    = t1y + "px"
        trail1Ref.current.style.width  = "28px"
        trail1Ref.current.style.height = "28px"
        trail1Ref.current.style.opacity = "0.35"
      }
      if (trail2Ref.current) {
        trail2Ref.current.style.left   = t2x + "px"
        trail2Ref.current.style.top    = t2y + "px"
        trail2Ref.current.style.width  = "16px"
        trail2Ref.current.style.height = "16px"
        trail2Ref.current.style.opacity = "0.2"
      }
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      {/* Jet trail 2 (furthest back) */}
      <div ref={trail2Ref} className="cursor-trail" style={{ width:16, height:16, opacity:0 }} />
      {/* Jet trail 1 */}
      <div ref={trail1Ref} className="cursor-trail" style={{ width:28, height:28, opacity:0 }} />
      {/* Astronaut cursor */}
      <div ref={cursorRef} className="cursor-astronaut" style={{ left:-200, top:-200 }}>
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%",filter:"drop-shadow(0 0 8px rgba(129,140,248,0.8))"}}>
          {/* Suit body */}
          <ellipse cx="22" cy="28" rx="11" ry="13" fill="#c8d6e8" stroke="#8fa3bd" strokeWidth="1"/>
          {/* Helmet */}
          <circle cx="22" cy="14" r="9" fill="#dde8f5" stroke="#8fa3bd" strokeWidth="1"/>
          {/* Visor */}
          <ellipse cx="22" cy="14" rx="6" ry="5.5" fill="#1e3a5f"/>
          <ellipse cx="22" cy="14" rx="6" ry="5.5" fill="url(#visorGrad)" opacity="0.7"/>
          {/* Visor reflection */}
          <ellipse cx="19.5" cy="12" rx="2" ry="1.5" fill="rgba(255,255,255,0.4)" transform="rotate(-20 19.5 12)"/>
          {/* Arm left */}
          <ellipse cx="12" cy="26" rx="4" ry="7" fill="#b8c8de" stroke="#8fa3bd" strokeWidth="0.8" transform="rotate(-15 12 26)"/>
          {/* Arm right */}
          <ellipse cx="32" cy="26" rx="4" ry="7" fill="#b8c8de" stroke="#8fa3bd" strokeWidth="0.8" transform="rotate(15 32 26)"/>
          {/* Gloves */}
          <circle cx="10" cy="31" r="3.5" fill="#90a8c0"/>
          <circle cx="34" cy="31" r="3.5" fill="#90a8c0"/>
          {/* Backpack */}
          <rect x="16" y="22" width="12" height="14" rx="3" fill="#a8b8d0"/>
          <rect x="18" y="24" width="3" height="3" rx="1" fill="#6ee7f7" opacity="0.8"/>
          <rect x="23" y="24" width="3" height="3" rx="1" fill="#fbbf24" opacity="0.8"/>
          {/* Legs */}
          <rect x="16" y="38" width="6" height="5" rx="2" fill="#b8c8de"/>
          <rect x="22" y="38" width="6" height="5" rx="2" fill="#b8c8de"/>
          {/* Jet exhaust */}
          <ellipse cx="17" cy="43" rx="3" ry="1.5" fill="rgba(6,182,212,0.7)"/>
          <ellipse cx="27" cy="43" rx="3" ry="1.5" fill="rgba(6,182,212,0.7)"/>
          <defs>
            <linearGradient id="visorGrad" x1="17" y1="10" x2="27" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#0d47a1" stopOpacity="0.2"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  )
}

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const { data } = useStore()
  const morphCardRef = useRef<HTMLDivElement>(null)

  // Scroll and Morphing logic
  useEffect(() => {
    if (!loaded) return

    const morphCard = morphCardRef.current
    const onScroll = () => {
      // 1. Scroll Indicator
      const prog = document.getElementById("scroll-prog")
      const el = document.documentElement
      const scrollPct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      if (prog) prog.style.width = scrollPct + "%"

      // 2. Morph Card Position
      const heroPlaceholder = document.getElementById("hero-photo-placeholder")
      const aboutPlaceholder = document.getElementById("about-avatar-placeholder")

      if (!morphCard || !heroPlaceholder || !aboutPlaceholder) return

      const rectHero = heroPlaceholder.getBoundingClientRect()
      const rectAbout = aboutPlaceholder.getBoundingClientRect()
      const scrollY = window.scrollY

      // Threshold scroll position (when About section is near/visible)
      const aboutSection = document.getElementById("about")
      let endScroll = 600
      if (aboutSection) {
        endScroll = aboutSection.offsetTop - window.innerHeight * 0.2
      }
      if (endScroll <= 0) endScroll = 600

      const p = Math.min(Math.max(scrollY / endScroll, 0), 1)

      // Coordinates relative to viewport (fixed layout)
      const left = rectHero.left + p * (rectAbout.left - rectHero.left)
      const top = rectHero.top + p * (rectAbout.top - rectHero.top)
      const width = rectHero.width + p * (rectAbout.width - rectHero.width)
      const height = rectHero.height + p * (rectAbout.height - rectHero.height)

      // Radius & style interpolations
      const targetRadius = rectAbout.width / 2
      const currentRadius = 20 + p * (targetRadius - 20)
      const currentBorderWidth = 2.5 - p * 2.5

      morphCard.style.left = `${left}px`
      morphCard.style.top = `${top}px`
      morphCard.style.width = `${width}px`
      morphCard.style.height = `${height}px`
      morphCard.style.borderRadius = `${currentRadius}px`
      morphCard.style.borderWidth = `${currentBorderWidth}px`

      if (p < 0.05) {
        morphCard.style.pointerEvents = "auto"
        morphCard.classList.add("floating-active")
      } else {
        morphCard.style.pointerEvents = "none"
        morphCard.classList.remove("floating-active")
      }

      // Hide/Show HUD
      const hudElements = morphCard.querySelectorAll(".hero-card-hud")
      hudElements.forEach((el: any) => {
        el.style.opacity = `${1 - p}`
      })

      // Show about section details
      const decoElements = document.querySelectorAll(".about-avatar-deco")
      decoElements.forEach((el: any) => {
        el.style.opacity = `${p}`
      })

      morphCard.style.opacity = "1"
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    const timer1 = setTimeout(onScroll, 50)
    const timer2 = setTimeout(onScroll, 200)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [loaded])

  return (
    <>
      {/* Persistent space background behind everything */}
      <SpaceBackground />

      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      {loaded && (
        <>
          <AstronautCursor />
          <div id="scroll-prog" className="scroll-progress" />
          <Navbar />
          
          {/* Global Floating Morphing Profile Card */}
          <div
            ref={morphCardRef}
            id="morphing-profile-card"
            style={{
              position: "fixed",
              zIndex: 100,
              pointerEvents: "auto",
              background: "var(--card-bg)",
              border: "2.5px solid var(--border2)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.45), 0 0 30px var(--glow)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxSizing: "border-box",
              opacity: 0, // initially hidden, onScroll will show it
              transform: "translate3d(0, 0, 0)",
              willChange: "left, top, width, height, border-radius, opacity",
            }}
          >
            {/* Corner HUD details */}
            <div className="hero-card-hud" style={{ position: "absolute", top: -12, left: -12, width: 24, height: 24, borderTop: "3px solid var(--accent)", borderLeft: "3px solid var(--accent)", zIndex: 11 }} />
            <div className="hero-card-hud" style={{ position: "absolute", top: -12, right: -12, width: 24, height: 24, borderTop: "3px solid var(--accent)", borderRight: "3px solid var(--accent)", zIndex: 11 }} />
            <div className="hero-card-hud" style={{ position: "absolute", bottom: -12, left: -12, width: 24, height: 24, borderBottom: "3px solid var(--accent)", borderLeft: "3px solid var(--accent)", zIndex: 11 }} />
            <div className="hero-card-hud" style={{ position: "absolute", bottom: -12, right: -12, width: 24, height: 24, borderBottom: "3px solid var(--accent)", borderRight: "3px solid var(--accent)", zIndex: 11 }} />

            {/* Photo or Silhouette */}
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "inherit" }}>
              {data.profile.photo ? (
                <img src={data.profile.photo} alt={data.profile.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "#050515" }}>
                  <div className="hero-card-hud" style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "60%", height: "60%", opacity: 0.85, filter: "drop-shadow(0 0 12px var(--accent))" }}>
                      <circle cx="50" cy="40" r="22" stroke="var(--accent)" strokeWidth="2.5" fill="rgba(129,140,248,0.05)" />
                      <ellipse cx="50" cy="38" rx="16" ry="12" fill="#0d0d28" stroke="var(--accentc)" strokeWidth="2" />
                      <ellipse cx="46" cy="34" rx="4" ry="2.5" fill="rgba(255,255,255,0.4)" transform="rotate(-15 46 34)" />
                      <path d="M22 80 C26 62, 34 58, 50 58 C66 58, 74 62, 78 80" stroke="var(--accent)" strokeWidth="2.5" fill="rgba(129,140,248,0.05)" />
                      <rect x="42" y="64" width="16" height="10" rx="1.5" stroke="var(--accentc)" strokeWidth="1.5" />
                      <circle cx="47" cy="69" r="1.5" fill="#10b981" />
                      <circle cx="53" cy="69" r="1.5" fill="#fbbf24" />
                    </svg>
                    <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "var(--accentg)", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "pulseDot 1.5s infinite" }} />
                      DEFAULT_AVATAR.SYS
                    </div>
                  </div>
                </div>
              )}

              {/* Holographic scanline overlay */}
              <div className="hero-card-hud" style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.15) 50%)",
                backgroundSize: "100% 4px, 6px 100%",
                pointerEvents: "none",
                opacity: 0.8
              }} />

              {/* Glowing vertical scanline */}
              <div className="hero-card-hud card-scanline" />
            </div>

            {/* HUD Info panel footer */}
            <div className="hero-card-hud" style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 64,
              borderTop: "1px solid var(--border)",
              background: "rgba(3,3,20,0.8)",
              padding: "12px 18px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: "var(--text2)",
              boxSizing: "border-box"
            }}>
              <div>
                <div style={{ color: "var(--accentg)", fontWeight: 600, fontSize: 11 }}>SYSTEM ACTIVE</div>
                <div>LAT 01°15'S | LON 116°49'E</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: "var(--accenty)" }}>COMMS: ONLINE</div>
                <div>EST. 2025 // SECURE</div>
              </div>
            </div>
          </div>

          <main style={{ position: "relative", zIndex: 10 }}>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <footer style={{ position: "relative", zIndex: 10 }}>
            <div className="footer-l">© 2025 {data.profile.name} — Dibuat dengan ❤ dan Next.js 🚀</div>
            <div className="footer-r">
              <a onClick={() => document.getElementById("hero")?.scrollIntoView({behavior:"smooth"})}>↑ Kembali ke Atas</a>
            </div>
          </footer>
        </>
      )}
    </>
  )
}
