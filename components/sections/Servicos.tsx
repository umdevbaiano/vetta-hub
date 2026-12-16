'use client'

const CARDS = [
  {
    icon: '⚡',
    title: 'Automação de Atendimento',
    desc: 'Bot no WhatsApp que responde, agenda, confirma e faz follow-up — sem depender de você.',
    color: '#F5C842',
  },
  {
    icon: '🔒',
    title: 'Segurança Digital',
    desc: 'Monitoramento, backups e proteção de dados para sua operação não parar por imprevistos.',
    color: '#9C5CFC',
  },
  {
    icon: '🖥️',
    title: 'Infraestrutura',
    desc: 'Servidores, hospedagem e sistemas que ficam no ar 24/7, sem você precisar saber de TI.',
    color: '#9C5CFC',
  },
  {
    icon: '🔗',
    title: 'Integrações',
    desc: 'Conectamos o WhatsApp ao seu CRM, agenda, estoque, pagamentos e ao que mais precisar.',
    color: '#F5C842',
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
            <div
              key={c.title}
              className="glass r"
              style={{
                padding: '32px 24px',
                display: 'flex', flexDirection: 'column', gap: 16,
                borderRadius: i === 0 ? '16px 4px 4px 16px' : i === 3 ? '4px 16px 16px 4px' : '4px',
                transitionDelay: `${i * 80}ms`,
                cursor: 'default',
                transition: 'background 240ms, border-color 240ms, transform 200ms',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = '' }}
            >
              <span style={{ fontSize: 32, lineHeight: 1 }}>{c.icon}</span>
              <div style={{ width: 32, height: 2, background: c.color, borderRadius: 999 }} />
              <h3 className="t-h3">{c.title}</h3>
              <p className="t-body" style={{ color: '#B3B1BD', flex: 1 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
