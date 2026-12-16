import Image from 'next/image'
import { WA_LINK } from '@/lib/wa'

export default function CTAFinal() {
  return (
    <section
      id="contato"
      className="section"
      style={{ backgroundColor: '#241D59', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background pattern — right side, low opacity, never behind text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: '40%',
          maxWidth: 480,
          opacity: 0.12,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        className="parallax-pattern hidden lg:block"
      >
        <Image
          src="/vetta-pattern.svg"
          alt=""
          width={480}
          height={480}
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 600 }}>
          <h2 className="t-h2" style={{ marginBottom: 24 }}>
            O que você quer parar de fazer à mão?
          </h2>
          <p className="t-lead" style={{ color: '#B3B1BD', marginBottom: 40 }}>
            O diagnóstico é grátis. Chame no WhatsApp, respondemos muito rápido.
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener"
            className="btn-primary"
            style={{ width: '100%', maxWidth: 340 }}
          >
            Agendar diagnóstico grátis
          </a>
        </div>
      </div>
    </section>
  )
}
