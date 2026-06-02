"use client"
import { useEffect } from "react"
import { useStore } from "@/lib/store"

export default function Experience() {
  const { data } = useStore()

  useEffect(() => {
    import("animejs").then(({ default: anime }) => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return
          anime({ targets: e.target, opacity:[0,1], translateY:[40,0], duration:700, easing:"easeOutExpo" })
          obs.unobserve(e.target)
        })
      }, { threshold: .1 })
      document.querySelectorAll("#experience .reveal").forEach(el => obs.observe(el))
    })
  }, [data.experience])

  return (
    <section id="experience" style={{ background:"var(--bg2)" }}>
      <div className="s-tag reveal">PENGALAMAN KERJA</div>
      <h2 className="s-title reveal">Perjalanan<br/>Karierku</h2>
      <div className="s-bar reveal" />
      <div className="timeline">
        {data.experience.map(e => (
          <div key={e.id} className="t-item reveal">
            <div className="t-dot" />
            <div className="t-date">{e.date}</div>
            <div className="t-role">{e.role}</div>
            <div className="t-co">📍 {e.company}</div>
            <div className="t-desc">{e.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
