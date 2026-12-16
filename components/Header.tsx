'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { WA_LINK } from '@/lib/wa'

const NAV_LINKS = [
  { label: 'Solução', href: '#solucao' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Perguntas', href: '#duvidas' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      firstMenuLinkRef.current?.focus()
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); menuBtnRef.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      id="header"
      className={scrolled ? 'scrolled' : ''}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        zIndex: 50,
        backgroundColor: '#000',
        borderBottom: scrolled ? '1px solid rgba(233,233,233,.12)' : '1px solid transparent',
        transition: 'border-color 240ms cubic-bezier(.22,1,.36,1)',
      }}
    >
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#inicio" aria-label="Vetta, início" style={{ display: 'flex', alignItems: 'center', height: 32, flexShrink: 0 }}>
          <Image
            src="/vetta-01.svg"
            alt="Vetta"
            width={120}
            height={28}
            style={{ height: 28, width: 'auto' }}
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Principal" style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden lg:flex">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-primary" style={{ height: 40, paddingInline: 20 }}>
            Diagnóstico grátis
          </a>
        </nav>

        {/* Mobile: compact CTA + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="flex lg:hidden">
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn-primary" style={{ height: 40, paddingInline: 16, fontSize: 14 }}>
            Diagnóstico
          </a>
          <button
            ref={menuBtnRef}
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: '#E9E9E9' }}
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
      </div>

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
      </nav>
    </header>
  )
}
