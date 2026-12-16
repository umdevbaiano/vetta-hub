import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#000', borderTop: '1px solid rgba(233,233,233,.10)', paddingBlock: 56 }}>
      <div className="container">
        <div style={{ display: 'grid', gap: 32 }} className="lg:grid-cols-2 lg:gap-20">
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <a href="#inicio" aria-label="Vetta, início">
              <Image
                src="/vetta-logo.svg"
                alt="Vetta"
                width={175}
                height={52}
                style={{ height: 52, width: 'auto' }}
              />
            </a>
            <p className="t-small" style={{ color: '#B3B1BD', maxWidth: '44ch', lineHeight: 1.65 }}>
              Automação, segurança, infraestrutura e integrações. De Jequié, Bahia.
            </p>
            <p className="t-small" style={{ color: 'rgba(179,177,189,.5)' }}>CNPJ 65.434.389/0001-29</p>
          </div>

          {/* Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'flex-end' }}>
            <a href="mailto:contato@vettahub.com.br" className="footer-link t-small" style={{ minHeight: 44, display: 'flex', alignItems: 'center' }}>
              contato@vettahub.com.br
            </a>
            <a href="tel:+5573982330065" className="footer-link t-small" style={{ minHeight: 44, display: 'flex', alignItems: 'center' }}>
              (73) 98233-0065
            </a>
            <a href="https://www.instagram.com/vettahub" target="_blank" rel="noopener" className="footer-link t-small" style={{ minHeight: 44, display: 'flex', alignItems: 'center' }}>
              @vettahub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
