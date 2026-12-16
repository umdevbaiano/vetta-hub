'use client'
// Original motion background — Vetta Hub
// Canvas 2D particle network, scroll-synced, mouse/touch reactive.
// prefers-reduced-motion: static gradient only.
// No third-party video or assets; all shapes generated procedurally.

import { useEffect, useRef } from 'react'

const ACCENT   = { r: 156, g: 92,  b: 252 } // #9C5CFC
const DEEP     = { r: 36,  g: 29,  b: 89  } // #241D59
const YELLOW   = { r: 245, g: 197, b: 66  } // #F5C542
const BG_TOP   = { r: 36,  g: 29,  b: 89  } // brand-deep
const BG_BOT   = { r: 0,   g: 0,   b: 0   } // black

type Particle = {
  x: number; y: number
  vx: number; vy: number
  baseX: number; baseY: number
  r: number
  color: { r: number; g: number; b: number }
  alpha: number
  scroll: number   // 0–1 progress where this particle is most visible
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t }
function clamp(v: number, lo = 0, hi = 1) { return Math.max(lo, Math.min(hi, v)) }
function lerpColor(a: { r: number; g: number; b: number }, b: typeof a, t: number) {
  return { r: lerp(a.r, b.r, t), g: lerp(a.g, b.g, t), b: lerp(a.b, b.b, t) }
}

export default function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // ── Static fallback ───────────────────────────────────────────────
    if (reduced) {
      const resize = () => {
        canvas.width  = window.innerWidth
        canvas.height = window.innerHeight
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height)
        grad.addColorStop(0, '#241D59')
        grad.addColorStop(1, '#000000')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      resize()
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    // ── Responsive particle count ─────────────────────────────────────
    const isMobile = () => window.innerWidth < 768
    const COUNT = () => isMobile() ? 28 : 60
    const LINK_DIST = () => isMobile() ? 100 : 160

    let W = window.innerWidth
    let H = window.innerHeight
    canvas.width  = W
    canvas.height = H

    // Scroll and mouse state
    let scrollProgress = 0  // 0 = top, 1 = bottom
    let mouseX = W / 2
    let mouseY = H / 2
    let touchActive = false

    // ── Build particles ───────────────────────────────────────────────
    let particles: Particle[] = []
    const build = () => {
      const n = COUNT()
      particles = Array.from({ length: n }, (_, i) => {
        const sp = Math.random()
        const c = sp < 0.6 ? ACCENT : sp < 0.85 ? DEEP : YELLOW
        return {
          x:     Math.random() * W,
          y:     Math.random() * H,
          vx:    (Math.random() - 0.5) * 0.25,
          vy:    (Math.random() - 0.5) * 0.25,
          baseX: Math.random() * W,
          baseY: Math.random() * H,
          r:     Math.random() * 2 + 1.5,
          color: c,
          alpha: Math.random() * 0.4 + 0.3,
          scroll: i / n,
        }
      })
    }
    build()

    let raf = 0

    const draw = () => {
      raf = 0
      W = canvas.width
      H = canvas.height

      // Background gradient driven by scroll
      const grad = ctx.createLinearGradient(0, 0, 0, H)
      const topC = lerpColor(BG_TOP, BG_BOT, scrollProgress * 0.6)
      const botC = lerpColor(BG_TOP, BG_BOT, Math.min(1, scrollProgress * 0.6 + 0.4))
      grad.addColorStop(0, `rgb(${topC.r|0},${topC.g|0},${topC.b|0})`)
      grad.addColorStop(1, `rgb(${botC.r|0},${botC.g|0},${botC.b|0})`)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)

      const ld = LINK_DIST()

      // Update + draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Drift
        p.x += p.vx
        p.y += p.vy

        // Soft boundary bounce
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1

        // Mouse repulsion (desktop)
        if (!touchActive) {
          const dx = p.x - mouseX
          const dy = p.y - mouseY
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100 && dist > 0.1) {
            const force = (100 - dist) / 100 * 1.2
            p.vx += (dx / dist) * force * 0.06
            p.vy += (dy / dist) * force * 0.06
          }
        }

        // Speed cap
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.5) { p.vx *= 1.5 / speed; p.vy *= 1.5 / speed }

        // Scroll shift — particles move upward as page scrolls
        const displayY = p.y - scrollProgress * H * 0.35

        // Visibility fade based on scroll proximity
        const proximity = 1 - Math.abs(p.scroll - scrollProgress)
        const a = p.alpha * (0.4 + proximity * 0.6)

        const c = p.color
        ctx.beginPath()
        ctx.arc(p.x, displayY, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},${a.toFixed(2)})`
        ctx.fill()

        // Connections
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const displayQY = q.y - scrollProgress * H * 0.35
          const ddx = p.x - q.x
          const ddy = displayY - displayQY
          const d = Math.sqrt(ddx * ddx + ddy * ddy)
          if (d < ld) {
            const lineAlpha = (1 - d / ld) * a * 0.35
            ctx.beginPath()
            ctx.moveTo(p.x, displayY)
            ctx.lineTo(q.x, displayQY)
            ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${lineAlpha.toFixed(2)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    // ── Resize ────────────────────────────────────────────────────────
    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width  = W
      canvas.height = H
      build()
    }

    // ── Scroll ────────────────────────────────────────────────────────
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress = max > 0 ? clamp(window.scrollY / max) : 0
    }

    // ── Mouse ─────────────────────────────────────────────────────────
    const onMouse = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; touchActive = false }

    // ── Touch ─────────────────────────────────────────────────────────
    const onTouch = (e: TouchEvent) => {
      if (!e.touches[0]) return
      touchActive = true
      mouseX = e.touches[0].clientX
      mouseY = e.touches[0].clientY
      // Push particles away from touch point
      for (const p of particles) {
        const dx = p.x - mouseX
        const dy = p.y - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 80 && dist > 0.1) {
          const force = (80 - dist) / 80
          p.vx += (dx / dist) * force * 1.4
          p.vy += (dy / dist) * force * 1.4
        }
      }
    }

    // ── Pause when hidden ─────────────────────────────────────────────
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0 }
      else if (!raf) raf = requestAnimationFrame(draw)
    }

    window.addEventListener('resize',  onResize,     { passive: true })
    window.addEventListener('scroll',  onScroll,     { passive: true })
    window.addEventListener('mousemove', onMouse,    { passive: true })
    window.addEventListener('touchmove', onTouch,    { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize',  onResize)
      window.removeEventListener('scroll',  onScroll)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
