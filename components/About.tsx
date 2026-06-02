"use client"
import { useEffect, useRef } from "react"
import { useStore } from "@/lib/store"

export default function About() {
  const { data } = useStore()
  const didCount = useRef(false)

  useEffect(() => {
    import("animejs").then(({ default: anime }) => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return
          anime({ targets: e.target, opacity:[0,1], translateY:[40,0], duration:700, easing:"easeOutExpo" })
          obs.unobserve(e.target)
        })
      }, { threshold: .15 })
      document.querySelectorAll("#about .reveal").forEach(el => obs.observe(el))

      const counterObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting || didCount.current) return
          didCount.current = true
          const items = [
            { id: "cnt-proj", val: parseInt(data.profile.sp) },
            { id: "cnt-exp",  val: parseInt(data.profile.se) },
            { id: "cnt-cli",  val: parseInt(data.profile.sc) },
          ]
          items.forEach(({ id, val }) => {
            const el = document.getElementById(id)
            if (!el) return
            anime({ targets: el, innerHTML:[0,val], duration:1800, round:1, easing:"easeOutExpo",
              complete: () => { if (el) el.textContent = val + "+" }
            })
          })
        })
      }, { threshold: .3 })
      const statsEl = document.getElementById("stats-section")
      if (statsEl) counterObs.observe(statsEl)
    })
  }, [data])

  return (
    <section id="about" style={{ background:"var(--bg2)" }}>
      <div className="s-tag reveal">TENTANG SAYA</div>
      <div className="about-grid">
        <div>
          <h2 className="s-title reveal">Siapa Saya<br/>Sebenarnya?</h2>
          <div className="s-bar reveal" />
          <p style={{color:"var(--text2)",fontSize:15,lineHeight:1.8,marginBottom:14}} className="reveal">{data.profile.p1}</p>
          <p style={{color:"var(--text2)",fontSize:15,lineHeight:1.8}} className="reveal">{data.profile.p2}</p>
          <div className="reveal" style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:28}}>
            {data.skills.map(s => <div key={s} className="skill-chip">{s}</div>)}
          </div>
        </div>
        <div className="reveal">
          <div className="about-card">
            <div
              id="about-avatar-placeholder"
              className="avatar-ring about-avatar-deco"
              style={{
                background: "transparent",
                boxShadow: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0,
              }}
            >
              {/* Target placeholder untuk morphing profile card */}
            </div>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:800,marginBottom:4}}>{data.profile.name}</div>
            <div style={{fontSize:13,color:"var(--accent)",fontFamily:"'JetBrains Mono',monospace",marginBottom:20}}>{data.profile.role}</div>
            <div style={{fontSize:13,color:"var(--text3)",lineHeight:1.7}}>Passionate developer yang suka membangun hal-hal yang berguna dan indah. Currently open for freelance projects!</div>
            <div className="stats-row" id="stats-section">
              <div className="stat"><div className="stat-n" id="cnt-proj">0</div><div className="stat-l">PROYEK</div></div>
              <div className="stat"><div className="stat-n" id="cnt-exp">0</div><div className="stat-l">THN EXP</div></div>
              <div className="stat"><div className="stat-n" id="cnt-cli">0</div><div className="stat-l">KLIEN</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
