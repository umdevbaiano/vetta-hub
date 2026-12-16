'use client'

import SpotlightCard from '@/components/bits/SpotlightCard'

const CARDS = [
  {
    icon: '⚡',
    title: 'Automação de Atendimento',
    desc: 'Bot no WhatsApp que responde, agenda, confirma e faz follow-up — sem depender de você.',
    spotColor: 'rgba(245,200,66,0.14)',
  },
  {
    icon: '🔒',
    title: 'Segurança Digital',
    desc: 'Monitoramento, backups e proteção de dados para sua operação não parar por imprevistos.',
    spotColor: 'rgba(156,92,252,0.14)',
  },
  {
    icon: '🖥️',
    title: 'Infraestrutura',
    desc: 'Servidores, hospedagem e sistemas que ficam no ar 24/7, sem você precisar saber de TI.',
    spotColor: 'rgba(156,92,252,0.14)',
  },
  {
    icon: '🔗',
    title: 'Integrações',
    desc: 'Conectamos o WhatsApp ao seu CRM, agenda, estoque, pagamentos e ao que mais precisar.',
    spotColor: 'rgba(245,200,66,0.14)',
  },
]

export default function Servicos() {
  return (
    <section id="servicos" className="section" style={{ background: '#000' }}>
      <div className="container">
        <div style={{ marginBottom: 56, maxWidth: 540 }}>
          <span style={{
            display: 'inline-block', marginBottom: 16,
            fontSize: 11, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: '#9C5CFC',
          }}>
            Ecossistema Vetta
          </span>
          <h2 className="t-h2">Quatro pilares para sua operação rodar sozinha</h2>
        </div>

        <div style={{ display: 'grid', gap: 2 }}
          className="sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <SpotlightCard
              key={c.title}
              className="r"
              spotlightColor={c.spotColor}
              intensity={0.18}
              borderGlow={0.5}
              style={{
                '--spotlight-card-surface': 'rgba(20,16,48,.50)',
                '--spotlight-card-shadow': '0 24px 48px rgba(0,0,0,.35)',
                '--spotlight-card-border': 'linear-gradient(rgba(233,233,233,.12), rgba(233,233,233,.04))',
                padding: '32px 24px',
                display: 'flex', flexDirection: 'column', gap: 16,
                borderRadius: i === 0 ? '16px 4px 4px 16px' : i === 3 ? '4px 16px 16px 4px' : '4px',
                backdropFilter: 'blur(16px) saturate(1.5)',
                WebkitBackdropFilter: 'blur(16px) saturate(1.5)',
                border: '1px solid rgba(233,233,233,.14)',
                transitionDelay: `${i * 80}ms`,
              } as React.CSSProperties}
            >
              <span style={{ fontSize: 32, lineHeight: 1 }}>{c.icon}</span>
              <div style={{ width: 32, height: 2, background: i % 2 === 0 ? '#F5C542' : '#9C5CFC', borderRadius: 999 }} />
              <h3 className="t-h3">{c.title}</h3>
              <p className="t-body" style={{ color: '#B3B1BD', flex: 1 }}>{c.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
