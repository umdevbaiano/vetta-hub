'use client'

import { useState, useEffect, useRef } from 'react'

type Msg = { from: 'in' | 'out'; text: string }

const SEGMENTS: { label: string; msgs: Msg[] }[] = [
  {
    label: 'Clínica ou estética',
    msgs: [
      { from: 'out', text: 'Oi, tem horário para limpeza de pele essa semana?' },
      { from: 'in',  text: 'Tem sim. Posso ver quinta à tarde ou sexta de manhã. Qual fica melhor?' },
      { from: 'out', text: 'Quinta.' },
      { from: 'in',  text: 'Anotado. Envio um lembrete antes do horário.' },
    ],
  },
  {
    label: 'Loja',
    msgs: [
      { from: 'out', text: 'Ainda tem o tênis branco no 39?' },
      { from: 'in',  text: 'Vou conferir o estoque... Tem. Quer que eu separe?' },
      { from: 'out', text: 'Quero.' },
      { from: 'in',  text: 'Separado. Um atendente confirma o pagamento com você.' },
    ],
  },
  {
    label: 'Delivery',
    msgs: [
      { from: 'out', text: 'Quero pedir o de sempre.' },
      { from: 'in',  text: 'Me diga o que vai hoje e confirme o endereço, por favor.' },
      { from: 'out', text: 'Dois lanches, mesma rua.' },
      { from: 'in',  text: 'Pedido anotado. Aviso quando sair para entrega.' },
    ],
  },
  {
    label: 'Oficina ou arquiteto',
    msgs: [
      { from: 'in',  text: 'Oi! Conseguiu olhar o orçamento? Posso tirar alguma dúvida?' },
      { from: 'out', text: 'Tinha esquecido. Pode marcar.' },
      { from: 'in',  text: 'Ótimo, já passo para a equipe combinar o dia.' },
    ],
  },
  {
    label: 'Agência',
    msgs: [
      { from: 'out', text: 'Como está a campanha?' },
      { from: 'in',  text: 'Já anotei seu pedido e avisei o gestor, que responde com os dados.' },
      { from: 'out', text: 'Obrigado.' },
      { from: 'in',  text: 'Se quiser, adiante a dúvida e ele já chega preparado.' },
    ],
  },
]

export default function WASim() {
  const [seg, setSeg] = useState(0)
  const [step, setStep] = useState(-1)
  const [done, setDone] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const bodyRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const autoPlayed = useRef(false)

  const play = (s: number) => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setSeg(s); setStep(-1); setDone(false)
    const msgs = SEGMENTS[s].msgs
    msgs.forEach((_, i) => {
      timers.current.push(setTimeout(() => {
        setStep(i)
        if (i === msgs.length - 1) setTimeout(() => setDone(true), 600)
      }, 400 + i * 1300))
    })
  }

  // Auto-play on first enter at 50% viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !autoPlayed.current) {
        autoPlayed.current = true; play(0)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [step])

  const msgs = SEGMENTS[seg].msgs
  const waLink = `https://wa.me/5573982330065?text=${encodeURIComponent(`Olá, Vetta! Vi a simulação de ${SEGMENTS[seg].label} no site e quero um diagnóstico grátis.`)}`

  return (
    <section id="simulador" className="section" ref={sectionRef} style={{ background: '#241D59', position: 'relative', overflow: 'hidden' }}>
      {/* Symbol z1 */}
      <div aria-hidden="true" style={{ position: 'absolute', right: '-5%', top: '50%', transform: 'translateY(-50%)', width: 'clamp(200px,35vw,460px)', opacity: 0.1, pointerEvents: 'none', zIndex: 0 }}>
        <svg viewBox="508 336 383 328" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
          <path d="M891.608,460.701v34.582h-30.469c-33.591,0-65.806-13.344-89.559-37.097h0c-11.918-11.918-31.242-11.918-43.16,0h0c-23.753,23.753-55.968,37.097-89.559,37.097h-30.469v-34.582h99.864l-70.615-70.614,24.454-24.453,70.614,70.614v-99.864h34.582v99.864l70.615-70.614,24.453,24.453-70.615,70.614H891.608ZM861.139,504.717c-33.591,0-65.806,13.344-89.559,37.097h0c-11.918,11.918-31.241,11.918-43.16,0h0c-23.753-23.753-55.968-37.097-89.559-37.097h-30.469v34.582h99.864l-70.615,70.614,24.454,24.453,70.614-70.614v99.864h34.582v-99.864l70.615,70.614,24.453-24.453-70.615-70.614h99.864v-34.582H861.139Z" fill="#9C5CFC"/>
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Title */}
        <div style={{ marginBottom: 48, textAlign: 'center' }}>
          <h2 className="t-h2" style={{ marginBottom: 12 }}>Escolha seu negócio e veja a Vetta atendendo</h2>
          <p style={{ fontSize: 13, color: '#F5C542', fontWeight: 600 }}>Simulação de exemplo. Seu atendimento é montado no diagnóstico.</p>
        </div>

        <div style={{ display: 'grid', gap: 40, alignItems: 'start' }}
          className="lg:grid-cols-[1fr_auto] lg:gap-20">

          {/* Chips + controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="seg-pills">
              {SEGMENTS.map((s, i) => (
                <button
                  key={s.label}
                  className={`seg-pill-btn${seg === i ? ' active' : ''}`}
                  aria-pressed={seg === i}
                  onClick={() => play(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {done && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <a href={waLink} target="_blank" rel="noopener" className="btn-primary" style={{ maxWidth: 300 }}>
                  Quero isso no meu negócio
                </a>
                <button className="btn-ghost" style={{ maxWidth: 300 }} onClick={() => play(seg)}>Ver de novo</button>
              </div>
            )}
          </div>

          {/* Phone mockup */}
          <div style={{ width: 'min(100%, 360px)', margin: '0 auto' }}>
            <div
              role="log"
              aria-live="polite"
              aria-label="Simulador de atendimento"
              style={{
                borderRadius: 24, overflow: 'hidden',
                background: 'rgba(16,12,38,.72)',
                backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(233,233,233,.14)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.12), 0 32px 80px rgba(0,0,0,.55)',
              }}
            >
              {/* WA header */}
              <div style={{ background: '#1f2c33', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#9C5CFC,#241D59)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>⚡</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#E9E9E9' }}>Vetta • Atendimento</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,.45)' }}>{step >= 0 && step < msgs.length - 1 ? 'digitando...' : 'online'}</div>
                </div>
              </div>

              {/* Bubbles */}
              <div ref={bodyRef} style={{ padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 280, maxHeight: 380, overflowY: 'auto' }}>
                {msgs.map((m, i) => {
                  if (i > step) return null
                  return (
                    <div key={i} style={{
                      maxWidth: '78%', padding: '10px 14px', borderRadius: 12, fontSize: 14, lineHeight: 1.5,
                      background: m.from === 'in' ? '#1f2c33' : '#005c4b',
                      color: '#E9E9E9',
                      alignSelf: m.from === 'in' ? 'flex-start' : 'flex-end',
                      borderBottomLeftRadius: m.from === 'in' ? 4 : 12,
                      borderBottomRightRadius: m.from === 'out' ? 4 : 12,
                      animation: 'cena-enter 300ms both',
                    }}>
                      {m.text}
                    </div>
                  )
                })}
                {step >= 0 && step < msgs.length - 1 && (
                  <div style={{ display: 'flex', gap: 4, padding: '10px 14px', background: '#1f2c33', borderRadius: 12, alignSelf: 'flex-start', maxWidth: 56 }}>
                    {[0,1,2].map(i => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,.4)', display: 'inline-block' }} />)}
                  </div>
                )}
                {done && (
                  <div style={{ marginTop: 8, padding: '10px 12px', background: 'rgba(245,200,66,.10)', border: '1px solid rgba(245,200,66,.25)', borderRadius: 10, fontSize: 13, color: '#F5C542', textAlign: 'center' }}>
                    Isso acontece automaticamente. 24h por dia.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
