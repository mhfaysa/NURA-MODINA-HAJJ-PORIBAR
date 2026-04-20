/* ============================================
   SHARED UI COMPONENTS
   ============================================ */

export const SectionBadge = ({ children }) => (
  <span style={{
    display: 'inline-block',
    background: 'rgba(201,168,76,0.12)',
    color: '#A07830',
    border: '1px solid rgba(201,168,76,0.3)',
    padding: '6px 18px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginBottom: '16px',
    fontFamily: "'Lato', sans-serif",
  }}>{children}</span>
)

export const Divider = ({ align = 'center' }) => (
  <div style={{
    width: '60px',
    height: '3px',
    background: 'linear-gradient(90deg, #C9A84C, #A07830)',
    margin: align === 'center' ? '16px auto 24px' : '16px 0 24px',
    borderRadius: '2px',
  }} />
)

export const BtnPrimary = ({ children, onClick, style = {}, type = 'button' }) => (
  <button type={type} onClick={onClick} style={{
    background: 'linear-gradient(135deg, #C9A84C, #A07830)',
    color: '#fff',
    border: 'none',
    padding: '13px 30px',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontFamily: "'Lato', sans-serif",
    letterSpacing: '0.3px',
    ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(201,168,76,0.4)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
  >{children}</button>
)

export const BtnGreen = ({ children, onClick, style = {}, type = 'button' }) => (
  <button type={type} onClick={onClick} style={{
    background: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
    color: '#fff',
    border: 'none',
    padding: '13px 30px',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontFamily: "'Lato', sans-serif",
    ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(27,94,32,0.4)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
  >{children}</button>
)

export const BtnOutline = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{
    background: 'transparent',
    color: '#fff',
    border: '2px solid rgba(255,255,255,0.7)',
    padding: '11px 28px',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'all 0.3s',
    fontFamily: "'Lato', sans-serif",
    ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = ''; }}
  >{children}</button>
)

export const Card = ({ children, style = {} }) => (
  <div style={{
    background: '#fff',
    borderRadius: '14px',
    padding: '28px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
    border: '1px solid rgba(0,0,0,0.04)',
    ...style
  }}>{children}</div>
)

export const PageHero = ({ badge, title, subtitle, dark = true }) => (
  <div style={{
    background: dark ? 'linear-gradient(135deg, #0D1B0E, #1B3320)' : 'linear-gradient(135deg, #1B3320, #0D2810)',
    padding: 'clamp(100px, 15vw, 120px) 24px 60px',
    textAlign: 'center',
  }}>
    {badge && <SectionBadge>{badge}</SectionBadge>}
    <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 5vw, 52px)', color: '#fff', marginBottom: '14px' }}>
      {title}
    </h1>
    {subtitle && <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px', fontFamily: "'Noto Serif Bengali', serif" }}>{subtitle}</p>}
  </div>
)

export const QuranBanner = ({ arabic, translation, reference, compact }) => (
  <div style={{
    background: 'linear-gradient(135deg, #0D1B0E, #1B3320)',
    padding: compact ? '40px 24px' : '70px 24px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  }}>
    <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ fontSize: compact ? '20px' : '26px', color: '#C9A84C', marginBottom: '16px', lineHeight: 1.8, letterSpacing: '2px' }}>{arabic}</div>
      <p style={{ fontSize: compact ? '15px' : '18px', color: 'rgba(255,255,255,0.82)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '10px' }}>"{translation}"</p>
      <p style={{ fontSize: '13px', color: '#C9A84C', opacity: 0.75, letterSpacing: '1px' }}>— {reference}</p>
    </div>
  </div>
)

export const StarRating = ({ stars = 5, size = 14 }) => (
  <span style={{ color: '#C9A84C', fontSize: `${size}px` }}>{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
)

export const PackageCard = ({ pkg, onBook }) => (
  <div style={{
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
    border: pkg.featured ? '2px solid #C9A84C' : '1px solid rgba(0,0,0,0.06)',
    transition: 'all 0.3s',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.12)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.07)'; }}
  >
    {pkg.featured && (
      <div style={{ position: 'absolute', top: 16, right: 16, background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: '12px', letterSpacing: '1px' }}>
        Most Popular
      </div>
    )}
    <div style={{ padding: '28px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
      <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#888', marginBottom: '8px', fontFamily: "'Lato',sans-serif" }}>{pkg.type} Package</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', color: '#0D1B0E', marginBottom: '14px' }}>{pkg.name}</div>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <span style={{ background: 'rgba(0,0,0,0.04)', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', color: '#666' }}>📅 {pkg.duration}</span>
        <span style={{ background: 'rgba(0,0,0,0.04)', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', color: '#666' }}>👥 {pkg.group}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
        <span style={{ fontSize: '16px', color: '#C9A84C', fontWeight: 700 }}>৳</span>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '34px', fontWeight: 700, color: '#0D1B0E' }}>{pkg.price}</span>
        <span style={{ fontSize: '14px', color: '#888' }}>/person</span>
      </div>
    </div>
    <div style={{ padding: '24px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      <ul style={{ listStyle: 'none', marginBottom: '24px', flex: 1 }}>
        {pkg.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', gap: '10px', padding: '7px 0', fontSize: '14px', color: '#444', borderBottom: '1px dashed rgba(0,0,0,0.06)' }}>
            <span style={{ color: '#2E7D32', fontWeight: 700, flexShrink: 0 }}>✓</span>{f}
          </li>
        ))}
      </ul>
      {onBook && (
        <button onClick={onBook} style={{
          width: '100%',
          background: pkg.featured ? 'linear-gradient(135deg,#C9A84C,#A07830)' : 'linear-gradient(135deg,#2E7D32,#1B5E20)',
          color: '#fff', border: 'none', padding: '14px', borderRadius: '8px',
          fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif",
          transition: 'opacity 0.2s',
        }}>Book This Package</button>
      )}
    </div>
  </div>
)
