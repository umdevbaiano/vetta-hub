export default function Problema() {
  const items = [
    'O cliente escreve fora do horário e só recebe resposta no dia seguinte.',
    'Alguém pede orçamento, fica de pensar e ninguém volta a falar com a pessoa.',
    'A equipe digita preço, horário e endereço de novo a cada conversa.',
  ]

  return (
    <section id="problema" className="section" style={{ backgroundColor: '#000' }}>
      <div className="container">
        <div
          style={{ display: 'grid', gap: 48 }}
          className="lg:grid-cols-[5fr_7fr] lg:gap-24"
        >
          <div>
            <h2 className="t-h2">Onde o seu dia vai embora</h2>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {items.map((text, i) => (
              <li key={i}>
                {i > 0 && <hr className="divider" />}
                <p className="t-body" style={{ color: '#B3B1BD', paddingBlock: 24, maxWidth: '52ch' }}>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
