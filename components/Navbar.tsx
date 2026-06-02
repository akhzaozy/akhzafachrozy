"use client"
import { useEffect, useState } from "react"
import { useStore } from "@/lib/store"

export default function Navbar() {
  const { theme, toggleTheme } = useStore()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", h)
    return () => window.removeEventListener("scroll", h)
  }, [])

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo" onClick={() => scrollTo("hero")}>
        <div className="logo-dot" />AF.
      </div>
      <div className="nav-links">
        {["about","projects","experience","contact"].map(id => (
          <button key={id} className="nav-link" onClick={() => scrollTo(id)}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </div>
      <div className="nav-right">
        <button className="theme-btn" onClick={() => {
          toggleTheme()
          import("animejs").then(m => m.default({ targets: ".theme-btn", rotate: [0,360], duration: 500, easing: "easeOutBack" }))
        }}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  )
}
