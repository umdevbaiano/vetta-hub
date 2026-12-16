'use client'

import { useEffect, useRef, useState } from 'react'
import Aurora from '@/components/bits/Aurora'

const CTA = 'https://wa.me/5573982330065?text=Ol%C3%A1%2C%20Vetta%21%20Quero%20agendar%20o%20diagn%C3%B3stico%20gr%C3%A1tis.%20Meu%20neg%C3%B3cio%20%C3%A9%3A'

const MINI_MSGS = [
  { from: 'out', text: 'Oi, ainda tem horário hoje?' },
  { from: 'in',  text: 'Tem sim! Às 15h ou 17h. Qual prefere?' },
  { from: 'out', text: '15h ótimo!' },
  { from: 'in',  text: 'Confirmado. Envio o endereço agora. 💜' },
]

const H1_L1 = ['O', 'WhatsApp', 'não', 'fecha']
const H1_L2 = ['quando', 'você', 'fecha']

function MiniWA() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= MINI_MSGS.length) return
    const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 800 : 1200)
    return () => clearTimeout(t)
  }, [step])

  return (
    <div style={{
      borderRadius: 20, overflow: 'hidden',
      background: 'rgba(16,12,38,.72)',
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      border: '1px solid rgba(233,233,233,.14)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12), 0 24px 60px rgba(0,0,0,.55)',
      width: '100%', maxWidth: 320,
    }}>
      <div style={{ background: '#1f2c33', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#9C5CFC,#241D59)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>⚡</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: '#E9E9E9' }}>Vetta • Atendimento</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.45)' }}>{step > 0 && step < MINI_MSGS.length ? 'digitando...' : 'online'}</div>
        </div>
      </div>
      <div style={{ padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 8, minHeight: 200 }}>
        {MINI_MSGS.slice(0, step).map((m, i) => (
          <div key={i} style={{
            maxWidth: '78%', padding: '9px 13px', borderRadius: 12, fontSize: 13, lineHeight: 1.5,
            background: m.from === 'in' ? '#1f2c33' : '#005c4b',
            color: '#E9E9E9',
            alignSelf: m.from === 'in' ? 'flex-start' : 'flex-end',
            borderBottomLeftRadius: m.from === 'in' ? 4 : 12,
            borderBottomRightRadius: m.from === 'out' ? 4 : 12,
          }}>
            {m.text}
          </div>
        ))}
        {step > 0 && step < MINI_MSGS.length && (
          <div style={{ display: 'flex', gap: 4, padding: '9px 13px', background: '#1f2c33', borderRadius: 12, alignSelf: 'flex-start', maxWidth: 56 }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,.4)', display: 'inline-block' }} />
            ))}
          </div>
        )}
        {step >= MINI_MSGS.length && (
          <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(245,200,66,.10)', border: '1px solid rgba(245,200,66,.25)', borderRadius: 10, fontSize: 12, color: '#F5C542', textAlign: 'center' }}>
            Isso acontece sozinho, 24h por dia.
          </div>
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const el = tiltRef.current
    if (!el) return
    if (!window.matchMedia('(pointer:fine)').matches) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    let curX = 0, curY = 0, targetX = 0, targetY = 0, running = false

    const tick = () => {
      curX = lerp(curX, targetX, 0.08)
      curY = lerp(curY, targetY, 0.08)
      el.style.transform = `perspective(700px) rotateY(${curX}deg) rotateX(${-curY}deg)`
      if (Math.abs(curX - targetX) > 0.01 || Math.abs(curY - targetY) > 0.01) {
        rafRef.current = requestAnimationFrame(tick)
      } else running = false
    }
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 10
      if (!running) { running = true; rafRef.current = requestAnimationFrame(tick) }
    }
    const onLeave = () => { targetX = 0; targetY = 0 }
    const section = el.closest('section') as HTMLElement
    section?.addEventListener('mousemove', onMove)
    section?.addEventListener('mouseleave', onLeave)
    return () => {
      section?.removeEventListener('mousemove', onMove)
      section?.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      id="inicio"
      style={{ background: '#241D59', minHeight: '100svh', paddingTop: 72, position: 'relative', overflow: 'hidden' }}
    >
      {/* Aurora background */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <Aurora
          colorStops={['#241D59', '#9C5CFC', '#241D59']}
          amplitude={1.2}
          blend={0.5}
          speed={0.4}
          height="100%"
        />
      </div>

      {/* Vetta symbol behind */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', right: '-6%', top: '50%', transform: 'translateY(-50%)',
          width: 'clamp(240px, 44vw, 580px)',
          zIndex: 1, opacity: 0.12, pointerEvents: 'none',
        }}
      >
        <svg viewBox="508 336 383 328" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
          <path d="M891.608,460.701v34.582h-30.469c-33.591,0-65.806-13.344-89.559-37.097h0c-11.918-11.918-31.242-11.918-43.16,0h0c-23.753,23.753-55.968,37.097-89.559,37.097h-30.469v-34.582h99.864l-70.615-70.614,24.454-24.453,70.614,70.614v-99.864h34.582v99.864l70.615-70.614,24.453,24.453-70.615,70.614H891.608ZM861.139,504.717c-33.591,0-65.806,13.344-89.559,37.097h0c-11.918,11.918-31.241,11.918-43.16,0h0c-23.753-23.753-55.968-37.097-89.559-37.097h-30.469v34.582h99.864l-70.615,70.614,24.454,24.453,70.614-70.614v99.864h34.582v-99.864l70.615,70.614,24.453-24.453-70.615-70.614h99.864v-34.582H861.139Z" fill="#9C5CFC"/>
        </svg>
      </div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: 'clamp(48px,8vw,96px)', display: 'flex', alignItems: 'center', minHeight: 'calc(100svh - 72px)' }}>
        <div style={{ display: 'grid', gap: 48, alignItems: 'center', width: '100%' }}
          className="lg:grid-cols-[6fr_5fr] lg:gap-20">

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                height: 32, paddingInline: 14, borderRadius: 999,
                background: 'rgba(255,255,255,.08)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(233,233,233,.18)',
                color: '#E9E9E9', fontSize: 12, fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F5C542', flexShrink: 0 }} />
                Vetta · tecnologia feita em Jequié, Bahia
              </span>
            </div>

            <h1 className="t-display">
              <span style={{ display: 'block' }}>
                {H1_L1.map((w, i) => (
                  <span key={i} className="blur-word" style={{ animationDelay: `${i * 90}ms` }}>{w}{' '}</span>
                ))}
              </span>
              <span style={{ display: 'block' }}>
                {H1_L2.map((w, i) => (
                  <span key={i} className="blur-word" style={{ animationDelay: `${(H1_L1.length + i) * 90}ms` }}>{w}{' '}</span>
                ))}
              </span>
            </h1>

            <p className="t-lead" style={{ color: 'rgba(233,233,233,.75)', maxWidth: '50ch' }}>
              A Vetta automatiza atendimento e retorno no WhatsApp e cuida da tecnologia que sustenta tudo isso.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
              <a href={CTA} target="_blank" rel="noopener" className="btn-primary"
                style={{ width: '100%', maxWidth: 340, height: 56, fontSize: 17 }}>
                Agendar diagnóstico grátis
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <a href="#simulador" className="link-text" style={{ fontSize: 15 }}>Ver a Vetta atendendo</a>
                <span style={{ color: 'rgba(233,233,233,.3)' }}>·</span>
                <span style={{ fontSize: 14, color: 'rgba(233,233,233,.55)' }}>Respondemos muito rápido.</span>
              </div>
            </div>
          </div>

          <div
            ref={tiltRef}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
              willChange: 'transform',
            }}
          >
            <MiniWA />
            <div style={{ display: 'flex', gap: 6, opacity: 0.7 }}>
              <div style={{ width: 32, height: 2, background: '#F5C542', borderRadius: 999 }} />
              <div style={{ width: 16, height: 2, background: '#F5C542', borderRadius: 999 }} />
              <div style={{ width: 8, height: 2, background: '#F5C542', borderRadius: 999 }} />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.5, zIndex: 2 }}>
        <span style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B3B1BD' }}>Role para conhecer</span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="5" y="1" width="4" height="8" rx="2" stroke="#B3B1BD" strokeWidth="1.5"/>
          <path d="M3 16l4 4 4-4" stroke="#B3B1BD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
