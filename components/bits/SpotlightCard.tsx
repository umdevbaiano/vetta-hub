// MIT License + Commons Clause — Copyright DavidHDev/react-bits
// https://github.com/DavidHDev/react-bits
'use client'
import { useEffect, useRef } from 'react'
import './SpotlightCard.css'

const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const clampV = (v: number, mn: number, mx: number) => Math.min(mx, Math.max(mn, v))

const falloff = (color: string, softness: number) => {
  const soft = clampV(softness, 0, 1)
  const core = (1 - soft) ** 1.5 * 0.85
  const stop = (alpha: number, at: number) => `color-mix(in srgb, ${color} ${(alpha*100).toFixed(2)}%, transparent) ${(at*100).toFixed(2)}%`
  const list = [stop(1, 0)]
  for (let i=0; i<=14; i++) {
    const t = core + ((1-core)*i)/14
    const g = (t-core)/(1-core)
    const smooth = 1 - g*g*(3-2*g)
    const glow = Math.exp(-4.6*g*g) * (1-g**6)
    list.push(stop(smooth+(glow-smooth)*soft, t))
  }
  return list.join(', ')
}

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  spotlightColor?: string
  intensity?: number
  spotlightSize?: number
  softness?: number
  borderGlow?: number
  proximity?: number
  smoothing?: number
  ambient?: boolean
  flare?: boolean
  [key: string]: any
}

export default function SpotlightCard({ children, className='', style, spotlightColor, intensity=0.15, spotlightSize=240, softness=0.7, borderGlow=0.6, proximity=80, smoothing=0.3, ambient=false, flare=true, ...rest }: SpotlightCardProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lightRef = useRef<HTMLSpanElement>(null)
  const grainRef = useRef<HTMLSpanElement>(null)
  const edgeRef = useRef<HTMLSpanElement>(null)
  const wakeRef = useRef<(() => void) | null>(null)
  const color = spotlightColor ?? '#ffffff'
  const settings = {
    fill: falloff(color, softness), edge: falloff(color, 1),
    size: Math.max(20, spotlightSize),
    intensity: clampV(intensity, 0, 1),
    borderGlow: clampV(borderGlow, 0, 1),
    proximity: Math.max(0, proximity),
    smoothing: clampV(smoothing, 0, 1),
    ambient, flare,
  }
  const settingsRef = useRef(settings); settingsRef.current = settings

  useEffect(() => { wakeRef.current?.() })

  useEffect(() => {
    const root = rootRef.current; const light = lightRef.current
    const noise = grainRef.current; const edge = edgeRef.current
    if (!root || !light || !noise || !edge) return

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const state = { x: 0, y: 0, presence: 0, flare: 0, time: Math.random()*60, pressed: false, visible: true }
    const pointer = { x: 0, y: 0, active: false }
    const drawn = { light: '', edge: '', noise: '' }
    let focus: Element | null = null, raf = 0, last = 0, alive = true

    const gradient = (s: typeof settings, size: number, x: number, y: number, stops: string) =>
      `radial-gradient(circle ${size.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${stops})`

    const paint = (s: typeof settings) => {
      const size = s.size*(1+0.2*state.flare); const boost = 1+0.7*state.flare
      const fill = gradient(s, size, state.x, state.y, s.fill)
      const rim = gradient(s, size*0.6, state.x, state.y, s.edge)
      if (fill !== drawn.light) { drawn.light=fill; light.style.background=fill }
      if (rim !== drawn.edge) { drawn.edge=rim; edge.style.background=rim }
      light.style.opacity = String(Math.min(1, state.presence*s.intensity*boost))
      edge.style.opacity = String(Math.min(1, state.presence*s.borderGlow*boost))
      const grainy = s.intensity>0 ? gradient(s, size, state.x, state.y, '#000 0%, transparent 100%') : 'none'
      if (grainy !== drawn.noise) { drawn.noise=grainy; noise.style.webkitMaskImage=grainy; noise.style.maskImage=grainy }
    }

    const tick = (now: number) => {
      raf = 0; if (!alive) return
      const s = settingsRef.current
      const dt = Math.min(0.05, Math.max(0.001, (now-last)/1000)); last = now
      const rect = root.getBoundingClientRect()
      let tx=state.x, ty=state.y, target=0
      if (focus && root.contains(focus)) { const box=focus.getBoundingClientRect(); tx=box.left+box.width/2-rect.left; ty=box.top+box.height/2-rect.top; target=1 }
      else if (pointer.active) {
        tx=pointer.x-rect.left; ty=pointer.y-rect.top
        const gap=Math.hypot(Math.max(0,-tx,tx-rect.width),Math.max(0,-ty,ty-rect.height))
        if(gap===0) target=1; else if(s.proximity>0) target=Math.max(0,1-gap/s.proximity)**2
      }
      if (target<0.6 && s.ambient && state.visible) { if(!reduce) state.time+=dt; const drift=0.6-target; tx+=(rect.width*(0.5+0.34*Math.sin(state.time*0.43))-tx)*(drift/0.6); ty+=(rect.height*(0.5+0.3*Math.sin(state.time*0.61+1.3))-ty)*(drift/0.6); target=0.6 }
      if (state.presence<0.02&&target>0&&!s.ambient) { state.x=tx; state.y=ty }
      const follow = reduce||s.smoothing===0 ? 1 : 1-Math.exp(-dt/(0.015+s.smoothing*0.22))
      state.x+=(tx-state.x)*follow; state.y+=(ty-state.y)*follow
      const fade = reduce ? 1 : 1-Math.exp(-dt/(target>state.presence?0.1:0.32))
      state.presence+=(target-state.presence)*fade; if(Math.abs(target-state.presence)<0.002) state.presence=target
      const press = state.pressed&&s.flare&&!reduce ? 1 : 0
      state.flare+=(press-state.flare)*(1-Math.exp(-dt/(press?0.05:0.28))); if(Math.abs(press-state.flare)<0.002) state.flare=press
      paint(s)
      const moving = Math.abs(tx-state.x)>0.1||Math.abs(ty-state.y)>0.1
      const settled = !moving&&state.presence===target&&state.flare===press
      if (!settled||(s.ambient&&state.visible&&!reduce)) raf=requestAnimationFrame(tick)
    }

    const wake = () => { if(raf||!alive) return; last=performance.now(); raf=requestAnimationFrame(tick) }
    wakeRef.current = wake

    const onMove = (e: MouseEvent) => { pointer.x=e.clientX; pointer.y=e.clientY; pointer.active=true; if(state.presence>0||settingsRef.current.proximity>0||root.contains(e.target as Element)) wake() }
    const onOut = (e: MouseEvent) => { if(e.relatedTarget) return; pointer.active=false; wake() }
    const onDown = (e: PointerEvent) => { pointer.x=e.clientX; pointer.y=e.clientY; pointer.active=true; state.pressed=true; wake() }
    const onUp = (e: PointerEvent) => { if(e.pointerType!=='mouse') pointer.active=false; if(!state.pressed&&e.pointerType==='mouse') return; state.pressed=false; wake() }
    const onFocusIn = (e: FocusEvent) => { if(!(e.target instanceof Element)||!e.target.matches(':focus-visible')) return; focus=e.target; wake() }
    const onFocusOut = (e: FocusEvent) => { if(root.contains(e.relatedTarget as Node)) return; focus=null; wake() }

    const observer = new IntersectionObserver(entries => { state.visible=entries.some(e=>e.isIntersecting); if(state.visible) wake() })
    observer.observe(root)
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp)
    document.addEventListener('pointerout', onOut)
    root.addEventListener('pointerdown', onDown); root.addEventListener('focusin', onFocusIn); root.addEventListener('focusout', onFocusOut)
    wake()

    return () => {
      alive=false; cancelAnimationFrame(raf); observer.disconnect()
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp)
      document.removeEventListener('pointerout', onOut)
      root.removeEventListener('pointerdown', onDown); root.removeEventListener('focusin', onFocusIn); root.removeEventListener('focusout', onFocusOut)
      wakeRef.current=null
    }
  }, [])

  return (
    <div ref={rootRef} className={`spotlight-card${className ? ` ${className}` : ''}`} style={style} {...rest}>
      <span ref={lightRef} className="spotlight-card__light" aria-hidden="true" />
      <span ref={grainRef} className="spotlight-card__grain" style={{ backgroundImage: NOISE }} aria-hidden="true" />
      {children}
      <span className="spotlight-card__border" aria-hidden="true" />
      <span ref={edgeRef} className="spotlight-card__edge" aria-hidden="true" />
    </div>
  )
}
