export default function QuemE() {
  return (
    <section id="quem-e" className="section" style={{ background: '#241D59', position: 'relative', overflow: 'hidden' }}>
      {/* Loggo pattern full-width */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '130%', top: '-15%',
          backgroundImage: "url('/vetta-pattern.svg')",
          backgroundSize: '480px', backgroundRepeat: 'repeat',
          opacity: 0.55,
          pointerEvents: 'none',
          zIndex: 0,
        }}
        className="parallax-slow"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gap: 48 }} className="lg:grid-cols-2 lg:gap-20">
          <div>
            <span style={{ display: 'inline-block', marginBottom: 16, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#F5C542' }}>
              Quem é a Vetta
            </span>
            <h2 className="t-h2">Começou numa loja de informática</h2>
          </div>

          <div className="glass-panel r" style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="t-body" style={{ color: '#E9E9E9', lineHeight: 1.75 }}>
              Em Jequié, um menino viu o pai cuidar de uma loja onde computador quebrado voltava a funcionar
              e gente comum chegava a uma tecnologia que parecia grande demais. A loja fechou. A pergunta ficou:
              e se ela tivesse virado a maior empresa de tecnologia do Brasil?
            </p>
            <p className="t-body" style={{ color: '#B3B1BD', lineHeight: 1.75 }}>
              A Vetta é a resposta em construção. Automação é o carro-chefe e o resto do ecossistema cresce em volta.
            </p>
            <div style={{ marginTop: 8 }}>
              <span style={{ fontSize: 13, color: '#F5C542', fontWeight: 600 }}>Jequié, Bahia · desde 2017</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
