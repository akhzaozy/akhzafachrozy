"use client"
import { useEffect, useState, useRef } from "react"

type Props = { onDone: () => void }

export default function Loader({ onDone }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mountedRef = useRef(true)
  
  const [pct, setPct] = useState(0)
  const [statusText, setStatusText] = useState("INITIALIZING WARP DRIVE...")

  useEffect(() => {
    mountedRef.current = true
    let raf: number
    let progressInterval: ReturnType<typeof setInterval>
    let shootInterval: ReturnType<typeof setInterval>

    // 1. Initialize canvas stars
    if (canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (ctx) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        interface LStar { x: number; y: number; r: number; a: number; vx: number; vy: number }
        const stars: LStar[] = Array.from({ length: 120 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.3,
          a: Math.random() * 0.8 + 0.2,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
        }))

        interface Shoot { x: number; y: number; vx: number; vy: number; life: number; max: number }
        const shoots: Shoot[] = []

        const spawnShoot = () => {
          if (!mountedRef.current) return
          shoots.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.5,
            vx: Math.random() * 8 + 4,
            vy: Math.random() * 4 + 2,
            life: 0,
            max: 40,
          })
        }
        shootInterval = setInterval(spawnShoot, 1000)

        let time = 0
        const draw = () => {
          if (!mountedRef.current) return
          ctx.fillStyle = "#020210"
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          const nb = ctx.createRadialGradient(
            canvas.width * 0.5, canvas.height * 0.5, 0,
            canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.6
          )
          nb.addColorStop(0, "rgba(76,29,149,0.15)")
          nb.addColorStop(0.5, "rgba(6,78,115,0.1)")
          nb.addColorStop(1, "rgba(0,0,0,0)")
          ctx.fillStyle = nb
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          stars.forEach(s => {
            const tw = Math.sin(time * 0.04 + s.x) * 0.3 + 0.7
            ctx.globalAlpha = s.a * tw
            ctx.fillStyle = "#fff"
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill()
            ctx.globalAlpha = 1
            s.x += s.vx; s.y += s.vy
            if (s.x < 0 || s.x > canvas.width) s.vx *= -1
            if (s.y < 0 || s.y > canvas.height) s.vy *= -1
          })

          for (let i = shoots.length - 1; i >= 0; i--) {
            const sh = shoots[i]
            const alpha = (1 - sh.life / sh.max) * 0.8
            ctx.strokeStyle = `rgba(129,140,248,${alpha})`
            ctx.lineWidth = 2
            ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6); ctx.stroke()
            ctx.fillStyle = `rgba(255,255,255,${alpha})`
            ctx.beginPath(); ctx.arc(sh.x, sh.y, 1.5, 0, Math.PI * 2); ctx.fill()
            sh.x += sh.vx; sh.y += sh.vy; sh.life++
            if (sh.life >= sh.max) shoots.splice(i, 1)
          }

          time++
          raf = requestAnimationFrame(draw)
        }
        draw()
      }
    }

    // 2. Progress simulation
    let currentPct = 0
    progressInterval = setInterval(() => {
      if (!mountedRef.current) return
      currentPct += Math.floor(Math.random() * 8) + 2
      if (currentPct >= 100) {
        currentPct = 100
        setPct(100)
        setStatusText("LAUNCH SUCCESSFUL! 🚀")
        clearInterval(progressInterval)
        setTimeout(finish, 400) // small delay for final animation
      } else {
        setPct(currentPct)
        if (currentPct < 25) setStatusText("INITIALIZING WARP ENGINE...")
        else if (currentPct < 55) setStatusText("LOADING STABILITY CONTROL...")
        else if (currentPct < 85) setStatusText("ENGAGING WARP DRIVE SYSTEM...")
        else setStatusText("THRUSTERS AT MAXIMUM...")
      }
    }, 120)

    function finish() {
      if (!mountedRef.current) return
      cancelAnimationFrame(raf)
      clearInterval(shootInterval)

      import("animejs").then(({ default: anime }) => {
        // Fast rocket fly off-screen!
        anime({
          targets: "#loader-rocket-container",
          translateX: window.innerWidth * 0.6,
          opacity: [1, 0],
          duration: 650,
          easing: "easeInQuad"
        })

        // Fade out loader page
        anime({
          targets: "#loader",
          opacity: 0,
          duration: 800,
          delay: 200,
          easing: "easeOutQuad",
          complete() {
            if (mountedRef.current) onDone()
          }
        })
      })
    }

    return () => {
      mountedRef.current = false
      cancelAnimationFrame(raf)
      clearInterval(progressInterval)
      clearInterval(shootInterval)
    }
  }, [onDone])

  return (
    <div id="loader" className="loader">
      <canvas ref={canvasRef} className="loader-canvas" />
      <div className="loader-inner" style={{ width: "100%", maxWidth: 360, padding: "0 20px" }}>
        
        {/* Tech Header */}
        <div id="ll-logo" className="loader-logo" style={{ fontSize: 28, textAlign: "center", marginBottom: 4 }}>
          SPACE.DEV
        </div>
        
        {/* Tech Status Text */}
        <div id="ll-sub" className="loader-sub" style={{ fontSize: 10, textAlign: "center", marginBottom: 30, opacity: 0.85, height: 16 }}>
          {statusText}
        </div>

        {/* Progress Track */}
        <div style={{
          position: "relative",
          width: "100%",
          height: 6,
          background: "rgba(255,255,255,0.06)",
          borderRadius: 3,
          border: "1px solid var(--border)",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)",
          marginBottom: 16,
          display: "flex",
          alignItems: "center"
        }}>
          {/* Progress Fill */}
          <div style={{
            width: `${pct}%`,
            height: "100%",
            background: "linear-gradient(90deg, #818cf8, #06b6d4)",
            boxShadow: "0 0 10px rgba(6,182,212,0.8)",
            borderRadius: 3,
            transition: "width 0.12s ease-out"
          }} />

          {/* Flying Rocket above progress bar */}
          <div id="loader-rocket-container" style={{
            position: "absolute",
            left: `calc(${pct}% - 20px)`,
            top: -22,
            width: 44,
            height: 44,
            transition: "left 0.12s ease-out",
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(45deg)", // Pointing up-right
            zIndex: 10
          }}>
            {/* SVG Rocket */}
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 28, height: 28, filter: "drop-shadow(0 0 6px var(--accent))" }}>
              {/* Rocket body */}
              <path d="M12 2C12 2 15 6 15 11C15 15 12 18 12 18C12 18 9 15 9 11C9 6 12 2 12 2Z" fill="#fff" stroke="var(--accent)" strokeWidth="1.5" />
              {/* Visor */}
              <circle cx="12" cy="9" r="2" fill="var(--accentc)" />
              {/* Wings */}
              <path d="M9 13C7 14.5 6 17 6 17C6 17 8 17 10 15.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M15 13C17 14.5 18 17 18 17C18 17 16 17 14 15.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
              {/* Exhaust flame */}
              <path d="M12 18C11 19.5 11 22 12 23C13 22 13 19.5 12 18Z" fill="#fbbf24" style={{ transformOrigin: "12px 18px", animation: "exhaustPulse 0.15s infinite" }} />
            </svg>
            
            {/* Exhaust particle spark glow */}
            <div style={{
              position: "absolute",
              bottom: 0,
              left: 4,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "rgba(251,191,36,0.6)",
              filter: "blur(2px)",
              animation: "sparkPulse 0.1s infinite"
            }} />
          </div>
        </div>

        {/* Percentage text */}
        <div style={{
          textAlign: "center",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          color: "var(--accent)",
          fontWeight: 600,
          letterSpacing: ".08em"
        }}>
          {pct}%
        </div>
      </div>

      {/* Expose exhaust pulse animation in inline styles */}
      <style jsx global>{`
        @keyframes exhaustPulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.3) translateY(2px); opacity: 1; }
        }
        @keyframes sparkPulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.6); opacity: 0.8; }
        }
      `}</style>
    </div>
  )
}
