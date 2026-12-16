import Image from 'next/image'
import { WA_LINK } from '@/lib/wa'

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        backgroundColor: '#000',
        paddingTop: 'calc(64px + 80px)',
        paddingBottom: 80,
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gap: 48,
            alignItems: 'center',
          }}
          className="lg:grid-cols-[6fr_5fr] lg:gap-16 lg:pt-12"
        >
          {/* Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Yellow pill label */}
            <div style={{ display: 'flex' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 28,
                paddingInline: 12,
                borderRadius: 999,
                border: '1px solid rgba(245,200,66,.35)',
                background: 'rgba(245,200,66,.08)',
                color: '#F5C842',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F5C842', display: 'inline-block' }} />
                Automação para PMEs
              </span>
            </div>

            <h1 className="t-display title-reveal">
              <span>Sua operação rodando</span>
              <span>sob seu controle</span>
            </h1>
            <p className="t-lead" style={{ color: '#B3B1BD', maxWidth: '52ch' }}>
              Automação de atendimento, follow-up e tarefas repetitivas para sua empresa parar de depender de você em tudo.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener"
                className="btn-primary"
                style={{ width: '100%', maxWidth: 320 }}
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

          {/* Visual composition */}
          <div aria-hidden="true" className="hero-visual">
            {/* SVG decorative layer — rings, arcs, dots */}
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
            >
              {/* Outer yellow ring — slow pulse */}
              <circle cx="200" cy="200" r="175" stroke="#F5C842" strokeWidth="1" strokeDasharray="6 10" className="hero-ring" />
              {/* Mid purple ring — pulse offset */}
              <circle cx="200" cy="200" r="140" stroke="#9C5CFC" strokeWidth="1" strokeDasharray="4 14" className="hero-ring-2" />
              {/* Inner yellow ring */}
              <circle cx="200" cy="200" r="108" stroke="#F5C842" strokeWidth="0.8" strokeDasharray="2 8" className="hero-ring-3" />

              {/* Spinning arc — yellow */}
              <g className="hero-arc" style={{ transformOrigin: '200px 200px' }}>
                <path
                  d="M200 60 A140 140 0 0 1 320 150"
                  stroke="#F5C842"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>

              {/* Spinning arc reverse — purple */}
              <g className="hero-arc-rev" style={{ transformOrigin: '200px 200px' }}>
                <path
                  d="M200 340 A140 140 0 0 1 80 250"
                  stroke="#9C5CFC"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </g>

              {/* Floating dots */}
              <circle cx="68" cy="120" r="4" fill="#F5C842" className="hero-dot" />
              <circle cx="336" cy="280" r="3" fill="#F5C842" className="hero-dot-2" />
              <circle cx="310" cy="88" r="5" fill="#9C5CFC" className="hero-dot-3" />
              <circle cx="88" cy="320" r="3.5" fill="#F5C842" className="hero-dot" style={{ animationDelay: '.6s' }} />
              <circle cx="360" cy="160" r="2.5" fill="#F5C842" className="hero-dot-2" style={{ animationDelay: '2s' }} />

              {/* Yellow corner accent bars */}
              <line x1="30" y1="30" x2="60" y2="30" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              <line x1="30" y1="30" x2="30" y2="60" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              <line x1="370" y1="370" x2="340" y2="370" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              <line x1="370" y1="370" x2="370" y2="340" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            </svg>

            {/* Logo symbol in center */}
            <div className="hero-symbol-wrap sym-scroll">
              <div className="sym-top" style={{ overflow: 'hidden' }}>
                <Image
                  src="/vetta-04.svg"
                  alt="Vetta"
                  width={320}
                  height={213}
                  priority
                  style={{ width: '100%', height: 'auto', clipPath: 'inset(0 0 50% 0)', display: 'block' }}
                />
              </div>
              <div className="sym-bot" style={{ overflow: 'hidden', marginTop: -1 }}>
                <Image
                  src="/vetta-04.svg"
                  alt=""
                  width={320}
                  height={213}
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
