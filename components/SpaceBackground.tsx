"use client"
import { useEffect, useRef } from "react"

interface Star { x: number; y: number; r: number; a: number; speed: number; twinkleSpeed: number; twinklePhase: number }
interface Planet { name: string; orbitR: number; r: number; color: string; speed: number; angle: number; glowRgb: string; colorRgb: string; moons?: { r: number; orbitR: number; angle: number; speed: number }[] }
interface Comet { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; active: boolean; tail: { x: number; y: number }[] }
interface Satellite { x: number; y: number; angle: number; orbitX: number; orbitY: number; speed: number; size: number; active: boolean }

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext("2d")!
    let raf: number
    let W = window.innerWidth, H = window.innerHeight
    let time = 0

    function resize() {
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W; canvas.height = H
    }
    resize()
    window.addEventListener("resize", resize)

    // ── Mouse & Parallax tracking ──────────────────────────
    let rawMX = W / 2
    let rawMY = H / 2
    let mx = 0, my = 0
    let targetOffsetLeft = 0, targetOffsetTop = 0
    let offsetLeft = 0, offsetTop = 0

    const onMouseMove = (e: MouseEvent) => {
      rawMX = e.clientX
      rawMY = e.clientY
      mx = (e.clientX - W / 2) / (W / 2)
      my = (e.clientY - H / 2) / (H / 2)
      targetOffsetLeft = mx * 2.2
      targetOffsetTop = my * 2.2
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true })

    // ── Stars ──────────────────────────────────────────────
    const stars: Star[] = Array.from({ length: 280 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.8 + 0.3,
      a: Math.random() * 0.7 + 0.3,
      speed: Math.random() * 0.015 + 0.005,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    }))

    // ── Solar System (centered slightly right) ─────────────
    const SX = W * 0.72, SY = H * 0.42
    const planets: Planet[] = [
      { name: "Mercury", orbitR: 80,  r: 5,  color: "#b5b5b5", colorRgb: "181,181,181", glowRgb: "136,136,136",   speed: 0.018, angle: 0 },
      { name: "Venus",   orbitR: 130, r: 9,  color: "#e8c97a", colorRgb: "232,201,122", glowRgb: "212,168,67",    speed: 0.012, angle: 1.2 },
      { name: "Earth",   orbitR: 195, r: 11, color: "#1e88e5", colorRgb: "30,136,229",  glowRgb: "66,165,245",   speed: 0.008, angle: 2.4,
        moons: [{ r: 3, orbitR: 20, angle: 0, speed: 0.04 }] },
      { name: "Mars",    orbitR: 265, r: 7,  color: "#ef5350", colorRgb: "239,83,80",   glowRgb: "229,57,53",     speed: 0.006, angle: 4.1 },
      { name: "Jupiter", orbitR: 360, r: 18, color: "#d4956a", colorRgb: "212,149,106", glowRgb: "191,112,66",   speed: 0.003, angle: 0.8 },
      { name: "Saturn",  orbitR: 455, r: 14, color: "#e8d5a3", colorRgb: "232,213,163", glowRgb: "201,168,76",   speed: 0.002, angle: 3.5 },
    ]

    // ── Comets ─────────────────────────────────────────────
    const comets: Comet[] = Array.from({ length: 4 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 180, active: false, tail: [],
    }))

    function spawnComet(c: Comet) {
      const side = Math.floor(Math.random() * 3)
      if (side === 0) { c.x = Math.random() * W; c.y = -20; c.vx = (Math.random()-0.5)*4; c.vy = Math.random()*6+3 }
      else if (side === 1) { c.x = -20; c.y = Math.random()*H*0.6; c.vx = Math.random()*6+3; c.vy = Math.random()*4+1 }
      else { c.x = W+20; c.y = Math.random()*H*0.5; c.vx = -(Math.random()*6+3); c.vy = Math.random()*4+1 }
      c.life = 0; c.maxLife = Math.floor(Math.random()*100+120); c.active = true; c.tail = []
    }
    comets.forEach((c, i) => { if (Math.random() > 0.5) { spawnComet(c); c.life = Math.floor(Math.random() * c.maxLife) } })

    // ── Satellites ─────────────────────────────────────────
    const satellites: Satellite[] = Array.from({ length: 3 }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H * 0.7,
      angle: Math.random() * Math.PI * 2,
      orbitX: Math.random() < 0.5 ? -1 : 1,
      orbitY: Math.random() < 0.5 ? -1 : 1,
      speed: 0.4 + Math.random() * 0.6,
      size: 5 + Math.random() * 3,
      active: true,
    }))

    let isLight = false

    // ── Draw Functions ─────────────────────────────────────
    function drawSun(x: number, y: number) {
      for (let i = 5; i >= 1; i--) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, 30 + i * 20)
        g.addColorStop(0, isLight ? `rgba(217,119,6,${0.02 * i})` : `rgba(255,200,50,${0.04 * i})`)
        g.addColorStop(1, "rgba(255,100,0,0)")
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(x, y, 30 + i * 20, 0, Math.PI * 2); ctx.fill()
      }
      const pulse = Math.sin(time * 0.03) * 4
      const corona = ctx.createRadialGradient(x, y, 22, x, y, 38 + pulse)
      corona.addColorStop(0, isLight ? "rgba(217,119,6,0.15)" : "rgba(255,220,80,0.3)")
      corona.addColorStop(0.6, isLight ? "rgba(217,119,6,0.05)" : "rgba(255,140,20,0.15)")
      corona.addColorStop(1, "rgba(255,100,0,0)")
      ctx.fillStyle = corona; ctx.beginPath(); ctx.arc(x, y, 38 + pulse, 0, Math.PI * 2); ctx.fill()
      const sunGrad = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, 24)
      sunGrad.addColorStop(0, "#fff8e1")
      sunGrad.addColorStop(0.4, "#ffd54f")
      sunGrad.addColorStop(1, isLight ? "#d97706" : "#ff6f00")
      ctx.fillStyle = sunGrad; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill()
    }

    function drawOrbit(cx: number, cy: number, r: number) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = isLight ? "rgba(79,70,229,0.22)" : "rgba(255,255,255,0.06)"
      ctx.lineWidth = 1; ctx.stroke()
    }

    function drawPlanet(p: Planet, cx: number, cy: number) {
      const px = cx + Math.cos(p.angle) * p.orbitR
      const py = cy + Math.sin(p.angle) * p.orbitR
      const glow = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3)
      glow.addColorStop(0, `rgba(${p.glowRgb},${isLight ? 0.35 : 0.33})`)
      glow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(px, py, p.r * 3, 0, Math.PI * 2); ctx.fill()
      const grad = ctx.createRadialGradient(px - p.r * 0.3, py - p.r * 0.3, 0, px, py, p.r)
      grad.addColorStop(0, `rgba(${p.colorRgb},1.0)`)
      grad.addColorStop(1, `rgba(${p.glowRgb},0.67)`)
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fill()

      if (p.name === "Saturn") {
        ctx.save(); ctx.translate(px, py); ctx.scale(1, 0.3)
        ctx.beginPath(); ctx.arc(0, 0, p.r * 2.2, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(232,213,163,${isLight ? 0.3 : 0.5})`; ctx.lineWidth = 4; ctx.stroke()
        ctx.beginPath(); ctx.arc(0, 0, p.r * 2.7, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(232,213,163,${isLight ? 0.15 : 0.25})`; ctx.lineWidth = 2; ctx.stroke()
        ctx.restore()
      }

      if (p.moons) {
        p.moons.forEach(m => {
          const mx = px + Math.cos(m.angle) * m.orbitR
          const my = py + Math.sin(m.angle) * m.orbitR
          ctx.fillStyle = isLight ? "#7a8591" : "#c0c0c0"
          ctx.beginPath(); ctx.arc(mx, my, m.r, 0, Math.PI * 2); ctx.fill()
          m.angle += m.speed
        })
      }

      p.angle += p.speed
    }

    function drawSatellite(s: Satellite) {
      const sz = s.size
      ctx.save(); ctx.translate(s.x, s.y)
      if (!isLight) {
        ctx.shadowColor = "#06b6d4"
        ctx.shadowBlur = 10
      }
      ctx.fillStyle = isLight ? "#64748b" : "#94a3b8"
      ctx.fillRect(-sz * 0.5, -sz * 0.25, sz, sz * 0.5)
      ctx.fillStyle = isLight ? "#2563eb" : "#1d4ed8"
      ctx.fillRect(-sz * 2, -sz * 0.15, sz * 1.2, sz * 0.3)
      ctx.fillRect(sz * 0.8, -sz * 0.15, sz * 1.2, sz * 0.3)
      ctx.strokeStyle = isLight ? "rgba(255,255,255,0.3)" : "rgba(96,165,250,0.5)"
      ctx.lineWidth = 0.5
      for (let i = 1; i <= 3; i++) {
        const lx = -sz * 2 + (sz * 1.2 / 4) * i
        ctx.beginPath(); ctx.moveTo(lx, -sz * 0.15); ctx.lineTo(lx, sz * 0.15); ctx.stroke()
        const rx = sz * 0.8 + (sz * 1.2 / 4) * i
        ctx.beginPath(); ctx.moveTo(rx, -sz * 0.15); ctx.lineTo(rx, sz * 0.15); ctx.stroke()
      }
      ctx.strokeStyle = isLight ? "#475569" : "#e2e8f0"; ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(0, -sz * 0.25); ctx.lineTo(0, -sz * 0.8); ctx.stroke()
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(0, -sz * 0.8, 1.5, 0, Math.PI * 2); ctx.fill()
      ctx.shadowBlur = 0; ctx.restore()
      s.x += s.speed * s.orbitX
      s.y += s.speed * 0.15 * s.orbitY
      if (s.x < -100 || s.x > W + 100) { s.x = s.orbitX > 0 ? -50 : W + 50; s.y = Math.random() * H * 0.7 }
    }

    function drawComet(c: Comet) {
      if (!c.active) return
      c.tail.unshift({ x: c.x, y: c.y })
      if (c.tail.length > 40) c.tail.pop()
      c.tail.forEach((pt, i) => {
        const alpha = (1 - i / c.tail.length) * 0.7 * (1 - c.life / c.maxLife)
        const width = Math.max(0.5, (1 - i / c.tail.length) * 3)
        ctx.beginPath(); ctx.arc(pt.x, pt.y, width, 0, Math.PI * 2)
        ctx.fillStyle = isLight ? `rgba(99,102,241,${alpha * 0.5})` : `rgba(150,220,255,${alpha})`
        ctx.fill()
      })
      const headGlow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 8)
      headGlow.addColorStop(0, isLight ? "rgba(99,102,241,0.8)" : "rgba(255,255,255,0.9)")
      headGlow.addColorStop(0.3, isLight ? "rgba(129,140,248,0.5)" : "rgba(150,220,255,0.6)")
      headGlow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = headGlow; ctx.beginPath(); ctx.arc(c.x, c.y, 8, 0, Math.PI * 2); ctx.fill()
      c.x += c.vx; c.y += c.vy; c.life++
      if (c.life >= c.maxLife || c.x < -50 || c.x > W + 50 || c.y > H + 50) {
        c.active = false
        setTimeout(() => { if (!c.active) spawnComet(c) }, Math.random() * 5000 + 3000)
      }
    }

    // ── Main Draw Loop ──────────────────────────────────────
    function draw() {
      isLight = document.documentElement.getAttribute("data-theme") === "light"
      ctx.clearRect(0, 0, W, H)

      // Interpolate offsets
      offsetLeft += (targetOffsetLeft - offsetLeft) * 0.05
      offsetTop += (targetOffsetTop - offsetTop) * 0.05

      if (!isLight) {
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H))
        bg.addColorStop(0, "#0a0520")
        bg.addColorStop(0.4, "#050b2e")
        bg.addColorStop(0.7, "#030314")
        bg.addColorStop(1, "#020208")
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H)

        const n1 = ctx.createRadialGradient(W * 0.2, H * 0.3, 0, W * 0.2, H * 0.3, W * 0.35)
        n1.addColorStop(0, "rgba(76,29,149,0.18)"); n1.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = n1; ctx.fillRect(0, 0, W, H)
        const n2 = ctx.createRadialGradient(W * 0.8, H * 0.7, 0, W * 0.8, H * 0.7, W * 0.3)
        n2.addColorStop(0, "rgba(6,78,115,0.15)"); n2.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = n2; ctx.fillRect(0, 0, W, H)
        const n3 = ctx.createRadialGradient(W * 0.5, H * 0.8, 0, W * 0.5, H * 0.8, W * 0.25)
        n3.addColorStop(0, "rgba(124,58,237,0.1)"); n3.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = n3; ctx.fillRect(0, 0, W, H)
      } else {
        const n1 = ctx.createRadialGradient(W * 0.2, H * 0.3, 0, W * 0.2, H * 0.3, W * 0.35)
        n1.addColorStop(0, "rgba(79,70,229,0.06)"); n1.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = n1; ctx.fillRect(0, 0, W, H)
      }

      // Draw Cursor Nebula Glow spotlight
      if (rawMX !== undefined && rawMY !== undefined) {
        ctx.save()
        const cursorGlow = ctx.createRadialGradient(rawMX, rawMY, 0, rawMX, rawMY, 200)
        cursorGlow.addColorStop(0, isLight ? "rgba(79,70,229,0.06)" : "rgba(129,140,248,0.12)")
        cursorGlow.addColorStop(0.5, isLight ? "rgba(6,182,212,0.03)" : "rgba(6,182,212,0.06)")
        cursorGlow.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = cursorGlow
        ctx.beginPath(); ctx.arc(rawMX, rawMY, 200, 0, Math.PI * 2); ctx.fill()
        ctx.restore()
      }

      // Stars (with interactive depth parallax)
      stars.forEach(s => {
        const tw = Math.sin(time * s.twinkleSpeed + s.twinklePhase) * 0.35 + 0.65
        ctx.globalAlpha = s.a * tw
        ctx.fillStyle = isLight ? "rgba(79,70,229,0.4)" : "#fff"
        
        // Stars offset based on depth (larger stars move more)
        const dx = offsetLeft * s.r * 12
        const dy = offsetTop * s.r * 12
        const curX = s.x + dx
        const curY = s.y + dy

        ctx.beginPath(); ctx.arc(curX, curY, s.r, 0, Math.PI * 2); ctx.fill()
        
        if (s.r > 1.4) {
          ctx.globalAlpha = s.a * tw * 0.5
          ctx.strokeStyle = isLight ? "rgba(79,70,229,0.3)" : "#fff"; ctx.lineWidth = 0.5
          ctx.beginPath(); ctx.moveTo(curX - s.r * 3, curY); ctx.lineTo(curX + s.r * 3, curY); ctx.stroke()
          ctx.beginPath(); ctx.moveTo(curX, curY - s.r * 3); ctx.lineTo(curX, curY + s.r * 3); ctx.stroke()
        }
        ctx.globalAlpha = 1
      })

      // Solar system (with center tracking the mouse parallax offset)
      if (W > 600) {
        const curSX = SX + offsetLeft * 25
        const curSY = SY + offsetTop * 25
        drawOrbit(curSX, curSY, planets[0].orbitR)
        drawOrbit(curSX, curSY, planets[1].orbitR)
        drawOrbit(curSX, curSY, planets[2].orbitR)
        drawOrbit(curSX, curSY, planets[3].orbitR)
        drawOrbit(curSX, curSY, planets[4].orbitR)
        drawOrbit(curSX, curSY, planets[5].orbitR)
        drawSun(curSX, curSY)
        planets.forEach(p => drawPlanet(p, curSX, curSY))
      }

      // Comets
      comets.forEach(drawComet)

      // Satellites
      satellites.forEach(drawSatellite)

      time++
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="space-bg-canvas"
      style={{
        position: "fixed", inset: 0, zIndex: 0,
        width: "100%", height: "100%", pointerEvents: "none",
      }}
    />
  )
}
