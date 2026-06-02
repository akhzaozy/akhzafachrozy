"use client"
import { useEffect, useRef } from "react"
import { useStore } from "@/lib/store"

function HeroProfilePhoto() {
  return (
    <div
      id="hero-photo-placeholder"
      style={{
        width: 320,
        height: 420,
        borderRadius: "20px",
        border: "2px dashed var(--border2)",
        background: "rgba(13,13,40,0.15)",
        boxShadow: "inset 0 0 20px rgba(129,140,248,0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box"
      }}
    >
      <div style={{
        fontSize: 11,
        fontFamily: "'JetBrains Mono', monospace",
        color: "var(--text3)",
        letterSpacing: "0.15em",
        textAlign: "center"
      }}>
        [DOCKING_BAY_EMPTY]
      </div>
    </div>
  )
}

export default function Hero() {
  const { data } = useStore()

  useEffect(() => {
    import("animejs").then(({ default: anime }) => {
      anime({ targets: "#h-tag",   opacity:[0,1], translateY:[20,0], duration:900, easing:"easeOutExpo", delay:150 })
      anime({ targets: "#h-line1", translateY:["100%",0], opacity:[0,1], duration:950, easing:"easeOutExpo", delay:300 })
      anime({ targets: "#h-line2", translateY:["100%",0], opacity:[0,1], duration:950, easing:"easeOutExpo", delay:450 })
      anime({ targets: "#h-h1",    opacity:[0,1], duration:60, delay:250 })
      anime({ targets: "#h-desc",  opacity:[0,1], translateY:[30,0], duration:850, easing:"easeOutExpo", delay:580 })
      anime({ targets: "#h-btns",  opacity:[0,1], translateY:[20,0], duration:750, easing:"easeOutExpo", delay:740 })
      anime({ targets: "#h-scroll",opacity:[0,.7], duration:750, delay:950 })
      anime({ targets: "#scroll-dot", translateY:[0,13,0], duration:1500, loop:true, easing:"easeInOutSine", delay:1100 })
      anime({ targets: ".hero-orb", scale:[.75,1], opacity:[0,1], duration:1400, easing:"easeOutQuad", delay:anime.stagger(250) })
      anime({ targets: "#earth-wrap", opacity:[0,1], scale:[0.8,1], duration:1200, easing:"easeOutBack", delay:600 })

      // Star particles
      const hero = document.getElementById("hero")
      if (!hero) return
      for (let i = 0; i < 18; i++) {
        const p = document.createElement("div")
        p.className = "particle"
        const s = Math.random() * 3 + 1
        p.style.cssText = `width:${s}px;height:${s}px;background:${
          ["rgba(129,140,248,.4)","rgba(6,182,212,.35)","rgba(251,191,36,.3)","rgba(255,255,255,.4)"][Math.floor(Math.random()*4)]
        };top:${Math.random()*100}%;left:${Math.random()*85}%;`
        hero.appendChild(p)
        anime({
          targets: p,
          translateY: [0, -(Math.random()*80+40)],
          translateX: [(Math.random()*50-25)+"px",(Math.random()*50-25)+"px"],
          opacity: [0, 0.8, 0],
          duration: Math.random()*5000+4000,
          delay: Math.random()*2500,
          loop: true, easing:"easeInOutSine"
        })
      }
    })
  }, [])

  return (
    <section id="hero" style={{ padding: 0, background: "transparent" }}>
      <div className="hero">
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />

        <div className="hero-grid">
          {/* Profile Photo Placeholder (Left Column) */}
          <div className="hero-photo-wrap" id="earth-wrap" style={{ opacity: 0 }}>
            <HeroProfilePhoto />
          </div>

          {/* Text Content & Buttons (Right Column) */}
          <div className="hero-text-wrap">
            <div id="h-tag" className="hero-tag" style={{ opacity:0 }}>
              🚀 {data.profile.heroRole} • BALIKPAPAN, ID
            </div>

            <h1 className="hero-h1" id="h-h1">
              <span className="line"><span id="h-line1">Halo, Saya</span></span>
              <span className="line"><span id="h-line2" className="hero-accent">{data.profile.name}</span></span>
            </h1>

            <p className="hero-desc" id="h-desc">{data.profile.hdesc}</p>

            <div className="hero-btns" id="h-btns">
              <button className="btn-p" onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>
                🚀 Lihat Proyek
              </button>
              <button className="btn-s" onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
                Hubungi Saya →
              </button>
            </div>
          </div>
        </div>

        <div className="hero-scroll" id="h-scroll" style={{ opacity:0 }}>
          <div className="scroll-box"><div className="scroll-dot" id="scroll-dot" /></div>
          SCROLL DOWN
        </div>
      </div>
    </section>
  )
}
