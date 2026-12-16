const items = [
  {
    name: 'Atendimento no WhatsApp',
    desc: 'Responde as perguntas que se repetem e encaminha o resto para sua equipe.',
  },
  {
    name: 'Follow-up',
    desc: 'Retoma a conversa com quem pediu informação e não respondeu.',
  },
  {
    name: 'Monitoramento',
    desc: 'Acompanha se os sistemas estão rodando como deveriam.',
  },
  {
    name: 'Integrações',
    desc: 'Faz as ferramentas que você usa conversarem entre si.',
  },
]

export default function Solucao() {
  return (
    <section id="solucao" className="section" style={{ backgroundColor: '#282828' }}>
      <div className="container">
        <h2 className="t-h2" style={{ marginBottom: 64 }}>
          O trabalho repetitivo sai da sua mão
        </h2>
        <div
          style={{ display: 'grid', gap: 0 }}
          className="lg:grid-cols-2"
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                padding: '32px 0',
                borderTop: '1px solid rgba(233,233,233,.12)',
                borderRight: 'none',
              }}
              className={
                i % 2 === 0
                  ? 'lg:pr-12 lg:border-r lg:border-r-[rgba(233,233,233,.12)]'
                  : 'lg:pl-12'
              }
            >
              <h3 className="t-h3" style={{ marginBottom: 12 }}>{item.name}</h3>
              <p className="t-body" style={{ color: '#B3B1BD', maxWidth: '44ch' }}>{item.desc}</p>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(233,233,233,.12)', gridColumn: '1 / -1' }} />
        </div>
      </div>
    </section>
  )
}
