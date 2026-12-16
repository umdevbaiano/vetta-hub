'use client'

import { useState } from 'react'

const TAREFAS = [
  'Responder as mesmas perguntas',
  'Cobrar quem sumiu',
  'Anotar pedidos',
  'Marcar horários',
  'Passar informação de uma ferramenta para outra',
  'Vigiar se os sistemas estão no ar',
]

export default function CTAInterativa() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (t: string) =>
    setSelected(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const preview = selected.length > 0
    ? `Olá, Vetta! Quero parar de fazer à mão: ${selected.join(', ')}. Podemos marcar o diagnóstico grátis?`
    : null

  const link = preview
    ? `https://wa.me/5573982330065?text=${encodeURIComponent(preview)}`
    : '#cta-interativo'

  return (
    <section id="monte-mensagem" className="section" style={{ background: '#000' }}>
      <div className="container">
        <div className="glass-panel r" style={{ padding: 'clamp(32px,4vw,56px)', maxWidth: 720, margin: '0 auto' }}>
          <div style={{ marginBottom: 32 }}>
            <span style={{ display: 'inline-block', marginBottom: 12, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#F5C542' }}>Monte sua mensagem</span>
            <h2 className="t-h2" style={{ marginBottom: 8 }}>O que você quer parar de fazer à mão?</h2>
            <p className="t-body" style={{ color: '#B3B1BD' }}>Marque o que mais toma seu tempo.</p>
          </div>

          <div className="cta-chips" style={{ marginBottom: 32 }}>
            {TAREFAS.map(t => (
              <button
                key={t}
                className={`cta-chip${selected.includes(t) ? ' selected' : ''}`}
                onClick={() => toggle(t)}
                aria-pressed={selected.includes(t)}
              >
                {selected.includes(t) && <span style={{ marginRight: 6 }}>✓</span>}
                {t}
              </button>
            ))}
          </div>

          {/* Live preview */}
          <div style={{ marginBottom: 24, minHeight: 56 }}>
            {preview ? (
              <div className="glass-yellow" style={{ padding: '14px 18px' }}>
                <p style={{ fontSize: 13, color: '#F5C542', marginBottom: 4, fontWeight: 600 }}>Mensagem que será enviada:</p>
                <p style={{ fontSize: 14, color: '#E9E9E9', lineHeight: 1.6 }}>{preview}</p>
              </div>
            ) : (
              <p style={{ fontSize: 14, color: 'rgba(179,177,189,.5)' }}>Marque pelo menos um item.</p>
            )}
          </div>

          <a
            href={link}
            target={selected.length > 0 ? '_blank' : undefined}
            rel="noopener"
            className={selected.length > 0 ? 'btn-yellow' : 'btn-ghost'}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
            aria-disabled={selected.length === 0}
          >
            Enviar no WhatsApp
          </a>
          <p style={{ marginTop: 12, fontSize: 12, color: 'rgba(179,177,189,.5)' }}>A mensagem abre pronta. Você revisa antes de enviar.</p>
        </div>
      </div>
    </section>
  )
}
