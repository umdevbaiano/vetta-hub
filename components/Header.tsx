'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'Quem é', href: '#quem-e' },
  { label: 'O que faz', href: '#servicos' },
  { label: 'Teste', href: '#simulador' },
  { label: 'Como trabalha', href: '#como-funciona' },
]

const CTA_LINK = 'https://wa.me/5573982330065?text=Ol%C3%A1%2C%20Vetta%21%20Quero%20agendar%20o%20diagn%C3%B3stico%20gr%C3%A1tis.%20Meu%20neg%C3%B3cio%20%C3%A9%3A'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) firstMenuLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); menuBtnRef.current?.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        id="header"
        style={{
          position: 'fixed',
          top: 12, left: '50%', transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)', maxWidth: 1240,
          zIndex: 100,
          height: scrolled ? 60 : 72,
          borderRadius: 999,
          background: 'rgba(10,8,24,.60)',
          backdropFilter: 'blur(20px) saturate(1.6)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.6)',
          border: '1px solid rgba(233,233,233,.12)',
          boxShadow: '0 1px 0 rgba(255,255,255,.10) inset',
          transition: 'height 320ms cubic-bezier(.22,1,.36,1)',
          display: 'flex', alignItems: 'center',
          paddingInline: 20,
        }}
      >
        {/* Logo */}
        <a href="#inicio" aria-label="Vetta, início" style={{ display: 'flex', alignItems: 'center', marginRight: 'auto', flexShrink: 0 }}>
          <Image
            src="/vetta-logo.svg"
            alt="Vetta"
            width={175}
            height={52}
            style={{ height: 'clamp(36px, 4vw, 52px)', width: 'auto' }}
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Principal" className="header-desktop">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
          <a href={CTA_LINK} target="_blank" rel="noopener" className="btn-primary"
            style={{ height: 44, paddingInline: 24, fontSize: 15 }}>
            Diagnóstico grátis
          </a>
        </nav>

        {/* Mobile block */}
        <div className="header-mobile">
          <a href={CTA_LINK} target="_blank" rel="noopener" className="btn-primary"
            style={{ height: 44, paddingInline: 16, fontSize: 14 }}>
            Diagnóstico
          </a>
          <button
            ref={menuBtnRef}
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: '#E9E9E9' }}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <line x1="3" y1="3" x2="17" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="17" y1="3" x2="3" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile menu panel */}
      <nav
        id="mobile-menu"
        aria-label="Menu móvel"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
      >
        {NAV_LINKS.map((l, i) => (
          <a
            key={l.href}
            ref={i === 0 ? firstMenuLinkRef : undefined}
            href={l.href}
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            {l.label}
          </a>
        ))}
        <div style={{ marginTop: 24 }}>
          <a href={CTA_LINK} target="_blank" rel="noopener" className="btn-primary"
            style={{ width: '100%', display: 'flex' }} onClick={closeMenu}>
            Agendar diagnóstico grátis
          </a>
        </div>
      </nav>
    </>
  )
}
