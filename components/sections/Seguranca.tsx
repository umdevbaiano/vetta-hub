const items = [
  {
    title: 'CNPJ e nota fiscal',
    desc: 'Empresa formal, sem combinado de boca.',
  },
  {
    title: 'Contrato',
    desc: 'Escopo definido por escrito.',
  },
  {
    title: 'SLA documentado',
    desc: 'Os prazos de atendimento combinados no papel.',
  },
]

export default function Seguranca() {
  return (
    <section id="seguranca" className="section" style={{ backgroundColor: '#000' }}>
      <div className="container">
        <h2 className="t-h2" style={{ marginBottom: 64 }}>
          Seriedade faz parte do serviço
        </h2>
        <div
          style={{ display: 'grid', gap: 0 }}
          className="lg:grid-cols-3"
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                paddingBlock: 32,
                borderTop: '1px solid rgba(233,233,233,.12)',
              }}
              className={i < items.length - 1 ? 'lg:pr-12 lg:border-r lg:border-r-[rgba(233,233,233,.12)]' : 'lg:pl-0'}
            >
              <h3 className="t-h3" style={{ marginBottom: 12 }}>{item.title}</h3>
              <p className="t-body" style={{ color: '#B3B1BD', maxWidth: '36ch' }}>{item.desc}</p>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(233,233,233,.12)', gridColumn: '1 / -1' }} />
        </div>
      </div>
    </section>
  )
}
