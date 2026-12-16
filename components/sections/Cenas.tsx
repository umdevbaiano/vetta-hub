'use client'

import ScrollStack, { ScrollStackItem } from '@/components/bits/ScrollStack'

const CENAS = [
  { hora: '07:40', label: 'Clínica', msg: '"Tem horário hoje?" chega antes da recepção.' },
  { hora: '12:15', label: 'Delivery', msg: 'O pedido chega no pico e o endereço se perde na conversa.' },
  { hora: '15:30', label: 'Loja', msg: '"Ainda tem o tamanho M?" pela quinta vez no dia.' },
  { hora: '18:50', label: 'Oficina', msg: 'O orçamento foi enviado, o cliente disse "vou ver" e ninguém voltou.' },
  { hora: '22:10', label: 'Agência', msg: 'O cliente pergunta do relatório enquanto você janta.' },
]

export default function Cenas() {
  return (
    <section id="cenas" style={{ background: '#241D59' }}>
      <div className="container" style={{ paddingTop: 96, paddingBottom: 48 }}>
        <h2 className="t-h2 r" style={{ marginBottom: 16, maxWidth: 540 }}>Um dia comum no seu WhatsApp</h2>
        <p className="r" style={{ color: '#B3B1BD', maxWidth: '52ch', fontSize: 'clamp(16px,1.2vw,19px)', lineHeight: 1.65, marginBottom: 0 }}>
          Nada disso é falta de vontade. É trabalho repetido caindo em cima de uma pessoa só.
        </p>
      </div>

      <ScrollStack
        useWindowScroll
        itemDistance={80}
        itemStackDistance={20}
        stackPosition="20%"
        holdDistance={240}
        dimAmount={0.25}
        baseScale={0.9}
        itemScale={0.03}
      >
        {CENAS.map((c) => (
          <ScrollStackItem key={c.hora}>
            <div style={{
              display: 'flex', flexDirection: 'column', gap: 12,
              padding: 'clamp(32px,4vw,56px)',
              minHeight: 'clamp(200px,28vh,300px)',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px,5vw,80px)', fontWeight: 700, color: '#F5C542', letterSpacing: '-0.04em', lineHeight: 1 }}>{c.hora}</span>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9C5CFC' }}>{c.label}</span>
              </div>
              <p style={{ fontSize: 'clamp(18px,1.6vw,24px)', color: '#E9E9E9', lineHeight: 1.4, fontFamily: 'var(--font-display)', fontWeight: 400, maxWidth: '48ch' }}>{c.msg}</p>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>

      <div style={{ height: 96 }} />
    </section>
  )
}
