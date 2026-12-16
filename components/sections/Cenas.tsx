'use client'

import { useEffect, useRef, useState } from 'react'

const CENAS = [
  { hora: '07:40', label: 'Clínica', msg: '"Tem horário hoje?" chega antes da recepção.', bg: '#241D59' },
  { hora: '12:15', label: 'Delivery', msg: 'O pedido chega no pico e o endereço se perde na conversa.', bg: '#1e1649' },
  { hora: '15:30', label: 'Loja', msg: '"Ainda tem o tamanho M?" pela quinta vez no dia.', bg: '#181239' },
  { hora: '18:50', label: 'Oficina', msg: 'O orçamento foi enviado, o cliente disse "vou ver" e ninguém voltou.', bg: '#100d2a' },
  { hora: '22:10', label: 'Agência', msg: 'O cliente pergunta do relatório enquanto você janta.', bg: '#000' },
]

/* Scattered chaos items (inspiração #1: bagunça vira ordem) */
const CHAOS_ITEMS = [
  { text: '"Tem horário?"', x: '5%',  y: '20%', r: '-8deg' },
  { text: '"Qual o valor?"', x: '65%', y: '12%', r: '5deg'  },
  { text: '"Já confirmei?"', x: '78%', y: '55%', r: '-4deg' },
  { text: '"Me manda o pix"', x: '15%', y: '72%', r: '7deg'  },
  { text: '"Tô esperando"', x: '55%', y: '78%', r: '-6deg' },
  { text: '"Oi, tá aí?"', x: '40%', y: '5%',  r: '3deg'  },
]

export default function Cenas() {
  const [cena, setCena] = useState(0)
  const [chaosOrdered, setChaosOrdered] = useState(false)
  const chaosRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Chaos-to-order: trigger when section enters viewport
  useEffect(() => {
    const el = chaosRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setChaosOrdered(true) },
      { threshold: 0.4 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Mobile: simple intersection for each cena card
  useEffect(() => {
    const isLg = window.innerWidth >= 1024
    if (isLg) return
    // just show all on mobile
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) e.target.classList.add('in')
    }, { threshold: 0.3 })
    sectionRef.current?.querySelectorAll('.r').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Desktop: scroll-driven cena switching
  useEffect(() => {
    const isLg = window.matchMedia('(min-width:1024px)').matches
    if (!isLg) return
    const container = sectionRef.current
    if (!container) return

    const onScroll = () => {
      const rect = container.getBoundingClientRect()
      const totalH = container.offsetHeight - window.innerHeight
      const scrolled = -rect.top
      const prog = Math.max(0, Math.min(1, scrolled / totalH))
      setCena(Math.min(CENAS.length - 1, Math.floor(prog * CENAS.length)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="cenas"
      ref={sectionRef}
      style={{ position: 'relative', background: '#241D59' }}
    >
      <div className="container" style={{ paddingBlock: 96 }}>
        {/* Section header */}
        <div style={{ marginBottom: 56, maxWidth: 540 }}>
          <h2 className="t-h2" style={{ marginBottom: 16 }}>Um dia comum no seu WhatsApp</h2>
        </div>

        {/* Chaos-to-order (inspiração #1) — appears before the cenas */}
        <div
          ref={chaosRef}
          style={{
            position: 'relative',
            height: chaosOrdered ? 'auto' : 200,
            marginBottom: chaosOrdered ? 48 : 24,
            transition: 'height 600ms var(--ease-out)',
            overflow: chaosOrdered ? 'visible' : 'hidden',
          }}
        >
          {chaosOrdered ? (
            /* Ordered state: linha de mensagens */
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CHAOS_ITEMS.map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: '7px 14px', borderRadius: 999,
                    background: 'rgba(255,255,255,.07)',
                    border: '1px solid rgba(233,233,233,.14)',
                    fontSize: 14, color: '#B3B1BD',
                    animation: `cena-enter 400ms ${i * 60}ms both`,
                  }}
                >
                  {item.text}
                </span>
              ))}
              <span style={{ fontSize: 14, color: 'rgba(233,233,233,.4)', padding: '7px 0', alignSelf: 'center' }}>
                +47 hoje
              </span>
            </div>
          ) : (
            /* Chaos state: scattered */
            <div style={{ position: 'relative', height: 200 }}>
              {CHAOS_ITEMS.map((item, i) => (
                <span
                  key={i}
                  style={{
                    position: 'absolute', left: item.x, top: item.y,
                    transform: `rotate(${item.r})`,
                    padding: '7px 14px', borderRadius: 999,
                    background: 'rgba(255,255,255,.06)',
                    border: '1px solid rgba(233,233,233,.12)',
                    fontSize: 13, color: 'rgba(179,177,189,.7)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.text}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Cena cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          className="lg:hidden">
          {CENAS.map((c, i) => (
            <div key={i} className="glass-card r" style={{
              padding: '28px 24px', borderRadius: 20,
              display: 'flex', flexDirection: 'column', gap: 10,
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: '#F5C542', letterSpacing: '-0.03em' }}>{c.hora}</span>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9C5CFC' }}>{c.label}</span>
              <p className="t-body" style={{ color: '#E9E9E9' }}>{c.msg}</p>
            </div>
          ))}
        </div>

        {/* Desktop: active card highlight */}
        <div className="hidden lg:block" style={{ position: 'relative' }}>
          {/* Progress bar */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ height: 2, background: 'rgba(233,233,233,.1)', borderRadius: 999, overflow: 'hidden' }}>
              <div className="cenas-progress" style={{ width: `${((cena + 1) / CENAS.length) * 100}%` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              {CENAS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setCena(i)}
                  style={{
                    fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: i === cena ? '#F5C542' : '#B3B1BD',
                    background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0',
                    transition: 'color 240ms', minHeight: 44,
                  }}
                >
                  {c.hora}
                </button>
              ))}
            </div>
          </div>

          {/* Active cena */}
          <div className="glass-card" style={{ padding: '48px', display: 'flex', alignItems: 'flex-start', gap: 48 }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(56px,6vw,96px)', fontWeight: 700, color: '#F5C542', letterSpacing: '-0.04em', lineHeight: 1 }}>
                {CENAS[cena].hora}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9C5CFC', marginTop: 8 }}>
                {CENAS[cena].label}
              </div>
            </div>
            <p style={{ fontSize: 'clamp(20px,2vw,28px)', color: '#E9E9E9', lineHeight: 1.4, fontFamily: 'var(--font-display)', fontWeight: 400, alignSelf: 'center' }}>
              {CENAS[cena].msg}
            </p>
          </div>
        </div>

        {/* Fecho */}
        <p style={{ marginTop: 48, maxWidth: '52ch', color: '#B3B1BD', fontSize: 'clamp(16px,1.2vw,19px)', lineHeight: 1.65 }}>
          Nada disso é falta de vontade. É trabalho repetido caindo em cima de uma pessoa só.
        </p>
      </div>
    </section>
  )
}
