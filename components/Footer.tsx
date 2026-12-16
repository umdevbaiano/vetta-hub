import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#000', borderTop: '1px solid rgba(233,233,233,.12)', paddingBlock: 48 }}>
      <div className="container">
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
          className="lg:flex-row lg:items-start lg:justify-between"
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Image
              src="/vetta-01.svg"
              alt="Vetta"
              width={100}
              height={24}
              style={{ height: 24, width: 'auto' }}
            />
            <p className="t-small" style={{ color: '#B3B1BD', maxWidth: '36ch' }}>
              Automação, tecnologia e segurança para pequenas e médias empresas.
            </p>
          </div>

          {/* Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <a href="mailto:contato@vettahub.com.br" className="t-small footer-link">
              contato@vettahub.com.br
            </a>
            <a href="https://www.instagram.com/vettahub" target="_blank" rel="noopener" className="t-small footer-link">
              @vettahub
            </a>
            <span className="t-small" style={{ color: '#B3B1BD' }}>
              CNPJ 65.434.389/0001-29 · Jequié, BA
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
