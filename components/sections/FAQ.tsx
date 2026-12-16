const faqs = [
  {
    q: 'Preciso entender de tecnologia?',
    a: 'Não. Você explica como o seu negócio funciona e a Vetta cuida da parte técnica.',
  },
  {
    q: 'A automação substitui minha equipe?',
    a: 'A ideia é tirar a tarefa repetitiva das pessoas, para elas cuidarem do que pede atenção humana.',
  },
  {
    q: 'Fico preso à Vetta?',
    a: 'Não é essa a proposta. Você entende o que foi feito e pode operar sem a gente.',
  },
  {
    q: 'Quanto custa?',
    a: 'O diagnóstico é grátis. O valor do projeto depende do que precisa ser feito e vem na proposta.',
  },
  {
    q: 'Para que tipo de empresa é?',
    a: 'PMEs que vendem e atendem pelo WhatsApp: clínicas e estética, agências, prestadores de serviço, lojas e delivery.',
  },
  {
    q: 'Atendem só em Jequié?',
    a: 'A Vetta é de Jequié, na Bahia, e trabalha para o mercado nacional.',
  },
]

export default function FAQ() {
  return (
    <section id="duvidas" className="section" style={{ backgroundColor: '#000' }}>
      <div className="container">
        <div
          style={{ display: 'grid', gap: 48 }}
          className="lg:grid-cols-[4fr_8fr] lg:gap-24"
        >
          <div>
            <h2 className="t-h2">Perguntas frequentes</h2>
          </div>
          <div>
            {faqs.map((item, i) => (
              <details key={i}>
                {i > 0 && <hr className="divider" />}
                <summary>
                  <span>{item.q}</span>
                  <svg
                    className="faq-icon"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
            <hr className="divider" />
          </div>
        </div>
      </div>
    </section>
  )
}
