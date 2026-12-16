'use client'

import { useEffect, useRef } from 'react'

const steps = [
  { n: '01', title: 'Diagnóstico', desc: 'Você mostra como atende hoje e onde a operação trava.' },
  { n: '02', title: 'Proposta e contrato', desc: 'O que será feito fica por escrito.' },
  { n: '03', title: 'Implantação', desc: 'A Vetta monta a automação para o seu caso.' },
  { n: '04', title: 'Acompanhamento', desc: 'Ajustamos conforme o seu negócio muda.' },
]

export default function ComoFunciona() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const numsRef = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const section = sectionRef.current
    const line = lineRef.current
    if (!section || !line) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        line.classList.add('animate')
        numsRef.current.forEach((el, i) => {
          setTimeout(() => el?.classList.add('lit'), i * 220)
        })
        obs.disconnect()
      },
      { threshold: 0.4 }
    )
    obs.observe(section)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="como-funciona" className="section" style={{ backgroundColor: '#000' }} ref={sectionRef}>
      <div className="container">
        <h2 className="t-h2" style={{ marginBottom: 64 }}>Quatro passos</h2>

        {/* Mobile: vertical list */}
        <div className="flex flex-col gap-10 lg:hidden">
          {steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 500,
                  fontSize: 32,
                  color: '#9C5CFC',
                  lineHeight: 1,
                  flexShrink: 0,
                  width: 48,
                }}
              >
                {s.n}
              </span>
              <div>
                <h3 className="t-h3" style={{ marginBottom: 8 }}>{s.title}</h3>
                <p className="t-body" style={{ color: '#B3B1BD', maxWidth: '44ch' }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: horizontal with connecting line */}
        <div className="hidden lg:block" style={{ position: 'relative' }}>
          {/* Connecting line */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              right: 24,
              height: 2,
              backgroundColor: 'rgba(233,233,233,.12)',
              overflow: 'hidden',
            }}
          >
            <div
              ref={lineRef}
              className="steps-line"
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#9C5CFC',
                transformOrigin: 'left center',
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ paddingTop: 60 }}>
                <span
                  ref={el => { if (el) numsRef.current[i] = el }}
                  className="step-num"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: 48,
                    color: '#9C5CFC',
                    lineHeight: 1,
                    marginBottom: 20,
                  }}
                >
                  {s.n}
                </span>
                <h3 className="t-h3" style={{ marginBottom: 12 }}>{s.title}</h3>
                <p className="t-body" style={{ color: '#B3B1BD' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
