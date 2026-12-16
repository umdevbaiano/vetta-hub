'use client'

import CurvedLoop from '@/components/bits/CurvedLoop'

const SEGMENTS = ['Clínica ou estética', 'Loja', 'Delivery', 'Oficina', 'Agência']

export default function ParaQuem() {
  return (
    <section id="para-quem" className="section" style={{ background: '#000', overflow: 'hidden' }}>
      {/* CurvedLoop marquee */}
      <div style={{ marginBottom: 64, overflow: 'hidden' }}>
        <CurvedLoop
          marqueeText="Clínica ou estética  •  Loja  •  Delivery  •  Oficina  •  Agência"
          speed={1.2}
          color="rgba(156,92,252,0.55)"
          fontSize={64}
          fontWeight={600}
          shape="arc"
          curveAmount={80}
          edgeFade={0.3}
          pauseOnHover
          interactive
        />
      </div>

      <div className="container">
        <div style={{ marginBottom: 56, maxWidth: 580, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9C5CFC' }}>Para Quem</p>
          <h2 className="t-h2 r">A Vetta foi feita<br />para você se <em>reconhecer.</em></h2>
          <p className="r t-lead" style={{ color: '#B3B1BD' }}>
            Se um desses perfis soa familiar, a gente tem muito a conversar.
          </p>
        </div>

        {/* Segment pills linking to simulator */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 56 }}>
          {SEGMENTS.map(s => (
            <a
              key={s}
              href="#simulador"
              style={{
                padding: '10px 20px', borderRadius: 999, textDecoration: 'none',
                fontSize: 14, fontWeight: 500,
                border: '1px solid rgba(156,92,252,.35)',
                background: 'rgba(156,92,252,.08)',
                color: '#B3B1BD',
                transition: 'all 200ms',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(156,92,252,.18)'; el.style.borderColor = '#9C5CFC'; el.style.color = '#E9E9E9' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(156,92,252,.08)'; el.style.borderColor = 'rgba(156,92,252,.35)'; el.style.color = '#B3B1BD' }}
            >
              {s}
            </a>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 16 }} className="sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-card r">
            <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#9C5CFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <h4 className="t-h3">A empresa que cresceu mais rápido que o sistema</h4>
              <p style={{ fontSize: 13, color: '#F5C542', fontStyle: 'italic' }}>"Nossas planilhas não aguentam mais."</p>
              <p className="t-body" style={{ color: '#B3B1BD' }}>Você tem um negócio funcionando, mas a tecnologia virou um freio. A Vetta moderniza sem parar sua operação.</p>
            </div>
          </div>

          <div className="glass-card r">
            <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#9C5CFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <h4 className="t-h3">A startup que precisa de velocidade</h4>
              <p style={{ fontSize: 13, color: '#F5C542', fontStyle: 'italic' }}>"Precisamos lançar rápido, mas fazer certo."</p>
              <p className="t-body" style={{ color: '#B3B1BD' }}>Construímos o seu MVP, escalamos a infraestrutura e ficamos do seu lado conforme você cresce.</p>
            </div>
          </div>

          <div className="glass-card r">
            <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#9C5CFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <h4 className="t-h3">A agência que quer expandir sem contratar</h4>
              <p style={{ fontSize: 13, color: '#F5C542', fontStyle: 'italic' }}>"Quero oferecer software, mas não sei por onde começar."</p>
              <p className="t-body" style={{ color: '#B3B1BD' }}>Trabalhamos como seu braço técnico invisível. Você vende, nós entregamos — sob sua marca.</p>
            </div>
          </div>

          <div className="glass-card r">
            <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#9C5CFC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 28, height: 28 }}>
                <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
              </svg>
              <h4 className="t-h3">A empresa presa no sistema legado</h4>
              <p style={{ fontSize: 13, color: '#F5C542', fontStyle: 'italic' }}>"Dependemos de um sistema que ninguém mais sabe mexer."</p>
              <p className="t-body" style={{ color: '#B3B1BD' }}>Fazemos a migração com segurança, sem jogar fora o que funciona e modernizando o que trava.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
