import Image from 'next/image'
import { WA_LINK } from '@/lib/wa'

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        backgroundColor: '#000',
        paddingTop: 'calc(64px + 96px)',
        paddingBottom: 96,
      }}
    >
      <div className="container">
        <div
          style={{ display: 'grid', gap: 64, alignItems: 'center' }}
          className="lg:grid-cols-[7fr_5fr] lg:gap-12 lg:pt-16"
        >
          {/* Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <h1 className="t-display title-reveal">
              <span>Sua operação rodando</span>
              <span>sob seu controle</span>
            </h1>
            <p className="t-lead" style={{ color: '#B3B1BD', maxWidth: '56ch' }}>
              Automação de atendimento, follow-up e tarefas repetitivas para sua empresa parar de depender de você em tudo.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener"
                className="btn-primary"
                style={{ width: '100%', maxWidth: 340 }}
              >
                Agendar diagnóstico grátis
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <a href="#como-funciona" className="link-text" style={{ fontSize: 15 }}>
                  Como funciona
                </a>
                <span style={{ color: 'rgba(179,177,189,.4)', fontSize: 13 }}>·</span>
                <span style={{ color: '#B3B1BD', fontSize: 14 }}>
                  Diagnóstico grátis. Respondemos muito rápido.
                </span>
              </div>
            </div>
          </div>

          {/* Symbol — split in two halves for assembly animation */}
          <div
            aria-hidden="true"
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ width: '100%', maxWidth: 200, position: 'relative' }} className="lg:max-w-[380px]">
              <div className="sym-top" style={{ overflow: 'hidden' }}>
                <Image
                  src="/vetta-04.svg"
                  alt="Vetta"
                  width={380}
                  height={253}
                  priority
                  style={{ width: '100%', height: 'auto', clipPath: 'inset(0 0 50% 0)', display: 'block' }}
                />
              </div>
              <div className="sym-bot" style={{ overflow: 'hidden', marginTop: -1 }}>
                <Image
                  src="/vetta-04.svg"
                  alt=""
                  width={380}
                  height={253}
                  aria-hidden="true"
                  style={{ width: '100%', height: 'auto', clipPath: 'inset(50% 0 0 0)', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
