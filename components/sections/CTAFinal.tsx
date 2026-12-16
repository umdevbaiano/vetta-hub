'use client'

import ElectricBorder from '@/components/bits/ElectricBorder'
import Magnet from '@/components/bits/Magnet'

const CTA = 'https://wa.me/5573982330065?text=Ol%C3%A1%2C%20Vetta%21%20Quero%20agendar%20o%20diagn%C3%B3stico%20gr%C3%A1tis.%20Meu%20neg%C3%B3cio%20%C3%A9%3A'

export default function CTAFinal() {
  return (
    <section
      id="contato"
      style={{
        minHeight: '80svh', background: '#000',
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center',
      }}
    >
      {/* Símbolo remontando atrás */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', left: '50%', top: '50%',
          transform: 'translate(-50%,-50%)',
          width: 'clamp(300px, 50vw, 600px)',
          opacity: 0.08, zIndex: 1, pointerEvents: 'none',
        }}
      >
        <svg viewBox="508 336 383 328" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%' }}>
          <path d="M891.608,460.701v34.582h-30.469c-33.591,0-65.806-13.344-89.559-37.097h0c-11.918-11.918-31.242-11.918-43.16,0h0c-23.753,23.753-55.968,37.097-89.559,37.097h-30.469v-34.582h99.864l-70.615-70.614,24.454-24.453,70.614,70.614v-99.864h34.582v99.864l70.615-70.614,24.453,24.453-70.615,70.614H891.608ZM861.139,504.717c-33.591,0-65.806,13.344-89.559,37.097h0c-11.918,11.918-31.241,11.918-43.16,0h0c-23.753-23.753-55.968-37.097-89.559-37.097h-30.469v34.582h99.864l-70.615,70.614,24.454,24.453,70.614-70.614v99.864h34.582v-99.864l70.615,70.614,24.453-24.453-70.615-70.614h99.864v-34.582H861.139Z" fill="#9C5CFC"/>
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <ElectricBorder
            color="#F5C542"
            glowColor="#F5C542"
            borderRadius={32}
            thickness={1.2}
            spread={0.5}
            chaos={0.4}
            glow={0.5}
            intensity={0.7}
            arcs={1}
          >
            <div className="glass-panel r" style={{ padding: 'clamp(32px,4vw,56px)', display: 'flex', flexDirection: 'column', gap: 24 }}>
              <h2 className="t-h2">Quando você fechar hoje, quem responde?</h2>
              <p className="t-lead" style={{ color: '#B3B1BD' }}>
                Conte sua rotina. O diagnóstico é grátis e respondemos muito rápido.
              </p>
              <Magnet padding={80} magnetStrength={3} wrapperClassName="cta-magnet">
                <a
                  href={CTA}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary"
                  style={{ width: '100%', height: 64, fontSize: 18, borderRadius: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  Agendar diagnóstico grátis
                </a>
              </Magnet>
              <p style={{ fontSize: 13, color: 'rgba(179,177,189,.5)', textAlign: 'center' }}>
                Sem custo, sem compromisso.
              </p>
            </div>
          </ElectricBorder>
        </div>
      </div>
    </section>
  )
}
