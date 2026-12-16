export default function BrandPattern() {
  return (
    <section className="brand-section" aria-hidden="true">
      <div className="brand-pattern-bg parallax-slow" />
      <div className="brand-overlay" />
      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          {/* Large symbol */}
          <svg
            viewBox="508 336 383 328"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: 'clamp(80px, 12vw, 140px)', height: 'auto', opacity: 0.9 }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brand-grad" x1="508" y1="336" x2="891" y2="664" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E9E9E9" />
                <stop offset="1" stopColor="#F5C842" />
              </linearGradient>
            </defs>
            <path d="M891.608,460.701v34.582h-30.469c-33.591,0-65.806-13.344-89.559-37.097h0c-11.918-11.918-31.242-11.918-43.16,0h0c-23.753,23.753-55.968,37.097-89.559,37.097h-30.469v-34.582h99.864l-70.615-70.614,24.454-24.453,70.614,70.614v-99.864h34.582v99.864l70.615-70.614,24.453,24.453-70.615,70.614H891.608Z" fill="url(#brand-grad)" />
            <path d="M861.139,504.717c-33.591,0-65.806,13.344-89.559,37.097h0c-11.918,11.918-31.241,11.918-43.16,0h0c-23.753-23.753-55.968-37.097-89.559-37.097h-30.469v34.582h99.864l-70.615,70.614,24.454,24.453,70.614-70.614v99.864h34.582v-99.864l70.615,70.614,24.453-24.453-70.615-70.614h99.864v-34.582H861.139Z" fill="url(#brand-grad)" />
          </svg>

          {/* Yellow divider */}
          <div style={{ width: 48, height: 2, background: '#F5C842', borderRadius: 999 }} />

          <blockquote style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(20px, 2.5vw, 32px)',
            fontWeight: 500, lineHeight: 1.3,
            letterSpacing: '-0.02em',
            color: '#E9E9E9',
            maxWidth: '640px',
          }}>
            &ldquo;Levar a empresa ao topo da própria operação.&rdquo;
          </blockquote>

          <p style={{ color: 'rgba(233,233,233,.55)', fontSize: 14 }}>
            Vetta Hub Tecnologia · Jequié, BA · desde 2017
          </p>
        </div>
      </div>
    </section>
  )
}
