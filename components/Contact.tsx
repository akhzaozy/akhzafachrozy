"use client"
import { useEffect, useRef } from "react"
import { useStore } from "@/lib/store"

export default function Contact() {
  const { data } = useStore()
  const toastRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    import("animejs").then(({ default: anime }) => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return
          anime({ targets: e.target, opacity:[0,1], translateY:[40,0], duration:700, easing:"easeOutExpo" })
          obs.unobserve(e.target)
        })
      }, { threshold: .1 })
      document.querySelectorAll("#contact .reveal").forEach(el => obs.observe(el))
    })
  }, [])

  function send() {
    import("animejs").then(({ default: anime }) => {
      const t = toastRef.current!
      t.textContent = "Pesan terkirim! Terima kasih 🙏"
      anime({ targets: t, translateY:[80,0], opacity:[0,1], duration:400, easing:"easeOutBack" })
      setTimeout(() => anime({ targets: t, translateY:[0,80], opacity:[0], duration:300, easing:"easeInQuad" }), 3000)
    })
  }

  return (
    <section id="contact">
      <div className="s-tag reveal">KONTAK</div>
      <div className="contact-grid">
        <div>
          <h2 className="s-title reveal" dangerouslySetInnerHTML={{ __html: data.contactTxt.title.replace("\n","<br/>") }} />
          <div className="s-bar reveal" />
          <p style={{color:"var(--text2)",fontSize:15,lineHeight:1.75}} className="reveal">{data.contactTxt.desc}</p>
          <div className="reveal" style={{marginTop:32}}>
            {data.contacts.map(c => (
              <a key={c.id} className="c-link">
                <div className="c-icon">{c.icon}</div>
                <div style={{flex:1}}>
                  <div className="c-label">{c.label.toUpperCase()}</div>
                  <div className="c-val">{c.val}</div>
                </div>
                <span style={{color:"var(--text3)"}}>→</span>
              </a>
            ))}
          </div>
        </div>
        <div className="reveal">
          <div className="contact-form">
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:700,marginBottom:20}}>Kirim Pesan 💬</div>
            <label className="form-label">NAMA LENGKAP</label>
            <input className="form-input" placeholder="Nama kamu..." />
            <label className="form-label">EMAIL</label>
            <input className="form-input" placeholder="email@domain.com" />
            <label className="form-label">PESAN</label>
            <textarea className="form-input" placeholder="Ceritakan proyekmu..." />
            <button className="btn-p" style={{width:"100%",justifyContent:"center"}} onClick={send}>Kirim Pesan →</button>
          </div>
        </div>
      </div>
      <div ref={toastRef} className="toast" />
    </section>
  )
}
