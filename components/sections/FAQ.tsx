const FAQS = [
  { q: 'O diagnóstico é pago?', a: 'Não, é grátis.' },
  { q: 'Quanto custa o projeto?', a: 'Depende do que vamos construir. O valor vem na proposta.' },
  { q: 'Meu cliente vai falar só com robô?', a: 'Não. O repetitivo fica automatizado e o que pede atenção vai para sua equipe.' },
  { q: 'Preciso entender de tecnologia?', a: 'Não. Você conhece seu negócio, a parte técnica é nossa.' },
  { q: 'Fico preso à Vetta?', a: 'Não é a proposta: tecnologia que liberta, não que cria dependência.' },
  { q: 'Atendem fora de Jequié?', a: 'A Vetta nasceu em Jequié e trabalha para o mercado nacional.' },
]

export default function FAQ() {
  return (
    <section id="duvidas" className="section" style={{ background: '#241D59', position: 'relative', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/vetta-pattern.svg')",
          backgroundSize: '480px', backgroundRepeat: 'repeat',
          opacity: 0.10, pointerEvents: 'none', zIndex: 0,
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ marginBottom: 56, maxWidth: 480 }}>
          <h2 className="t-h2">Perguntas</h2>
        </div>
        <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {FAQS.map((f, i) => (
            <details
              key={i}
              className="glass-card r"
              style={{ borderRadius: 16, padding: '0 24px', transitionDelay: `${i * 60}ms` }}
            >
              <summary>
                {f.q}
                <svg className="faq-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <line x1="10" y1="4" x2="10" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </summary>
              <p className="faq-answer">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
