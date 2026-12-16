'use client'

import CurvedLoop from '@/components/bits/CurvedLoop'

const SEGMENTS = [
  { label: 'Clínica ou estética', seg: 0 },
  { label: 'Loja', seg: 1 },
  { label: 'Delivery', seg: 2 },
  { label: 'Oficina ou arquiteto', seg: 3 },
  { label: 'Agência', seg: 4 },
]

export default function ParaQuem() {
  return (
    <section id="para-quem" className="section" style={{ background: '#000', overflow: 'hidden' }}>
      {/* CurvedLoop marquee — reduzido: só pílulas */}
      <div className="motion-ok" style={{ marginBottom: 64 }}>
        <CurvedLoop
          marqueeText="Clínica ou estética  •  Loja  •  Delivery  •  Oficina  •  Agência  •"
          speed={1.2}
          color="rgba(156,92,252,0.5)"
          fontSize={56}
          fontWeight={600}
          shape="line"
          pauseOnHover
          interactive
        />
      </div>

      <div className="container">
        <div style={{ marginBottom: 48, maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9C5CFC' }}>
            Para quem
          </p>
          <h2 className="t-h2">Feita para quem vende conversando</h2>
          <p className="t-lead" style={{ color: '#B3B1BD', maxWidth: '52ch' }}>
            Donos de pequenas e médias empresas que estão crescendo e viraram o gargalo do próprio WhatsApp:
            clínicas e estética, agências, prestadores de serviço, lojas e delivery.
          </p>
          <p style={{ fontSize: 16, color: 'rgba(179,177,189,.6)', fontStyle: 'italic' }}>
            Se você ainda não sente o aperto, talvez não seja a hora.
          </p>
        </div>

        {/* Segment pills linking to simulator */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {SEGMENTS.map(s => (
            <a
              key={s.seg}
              href="#simulador"
              data-seg={s.seg}
              style={{
                padding: '12px 22px', borderRadius: 999, textDecoration: 'none',
                fontSize: 15, fontWeight: 500, minHeight: 44, display: 'inline-flex', alignItems: 'center',
                border: '1px solid rgba(156,92,252,.35)',
                background: 'rgba(156,92,252,.08)',
                color: '#B3B1BD',
                transition: 'background 200ms, border-color 200ms, color 200ms',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.background = 'rgba(156,92,252,.20)'
                el.style.borderColor = '#9C5CFC'
                el.style.color = '#E9E9E9'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.background = 'rgba(156,92,252,.08)'
                el.style.borderColor = 'rgba(156,92,252,.35)'
                el.style.color = '#B3B1BD'
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
