'use client'

import { useEffect, useRef, useState } from 'react'

const STEPS = [
  { n: '01', title: 'Diagnóstico grátis', desc: 'Você abre a sua rotina e a gente encontra onde trava.' },
  { n: '02', title: 'Proposta e contrato', desc: 'Escopo e valor no papel antes de começar.' },
  { n: '03', title: 'Implantação', desc: 'Montamos o fluxo com as suas perguntas e o seu jeito de falar.' },
  { n: '04', title: 'Acompanhamento', desc: 'Monitoramos e ajustamos conforme o negócio muda.' },
]

export default function ComoFunciona() {
  const [active, setActive] = useState(-1)
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const numsRef = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        // Desktop: draw line + light steps sequentially
        if (lineRef.current) lineRef.current.style.transform = 'scaleX(1)'
        STEPS.forEach((_, i) => setTimeout(() => setActive(i), 300 + i * 280))
        numsRef.current.forEach((el, i) => setTimeout(() => el?.classList.add('lit'), 300 + i * 280))
        obs.disconnect()
      },
      { threshold: 0.3 }
    )
    obs.observe(section)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="como-funciona" className="section" ref={sectionRef} style={{ background: '#000' }}>
      <div className="container">
        <div style={{ marginBottom: 56, maxWidth: 480 }}>
          <span style={{ display: 'inline-block', marginBottom: 12, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#F5C542' }}>
            Como trabalha
          </span>
          <h2 className="t-h2">Do caos ao controle</h2>
        </div>

        {/* Mobile: vertical */}
        <div className="flex flex-col gap-6 lg:hidden">
          {STEPS.map((s, i) => (
            <div key={i} className="glass-card r" style={{ padding: '24px', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, color: '#F5C542', lineHeight: 1, flexShrink: 0, width: 52 }}>{s.n}</span>
              <div>
                <h3 className="t-h3" style={{ marginBottom: 8 }}>{s.title}</h3>
                <p className="t-body" style={{ color: '#B3B1BD' }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: horizontal timeline (inspiração #5) */}
        <div className="hidden lg:block" style={{ position: 'relative' }}>
          {/* Timeline track */}
          <div className="timeline-line-track">
            <div ref={lineRef} className="timeline-line-fill" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, paddingTop: 56 }}>
            {STEPS.map((s, i) => (
              <div
                key={i}
                className={`timeline-step${active >= i ? ' active' : ''}`}
                style={{ cursor: 'default', transition: 'opacity 400ms' }}
                onClick={() => setActive(i)}
              >
                <span
                  ref={el => { if (el) numsRef.current[i] = el }}
                  className="step-num"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700, fontSize: 52, color: '#F5C542',
                    lineHeight: 1, marginBottom: 20,
                  }}
                >
                  {s.n}
                </span>
                <h3 className="t-h3" style={{ marginBottom: 10 }}>{s.title}</h3>
                <p className="t-body" style={{ color: '#B3B1BD' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
