import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/packages', label: 'Packages' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [location])

  const isHome = location.pathname === '/'

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(13,27,14,0.97)' : isHome ? 'linear-gradient(180deg,rgba(13,27,14,0.75) 0%,transparent 100%)' : 'rgba(13,27,14,0.97)',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.3)' : 'none',
      transition: 'all 0.3s',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{ width: '42px', height: '42px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>🕋</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '15px', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>Nura Modina</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.5px' }}>হজ পরিবার • Bangladesh</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '2px', alignItems: 'center', flexWrap: 'nowrap' }} className="nav-desktop">
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to} style={{
              color: location.pathname === l.to ? '#C9A84C' : 'rgba(255,255,255,0.85)',
              textDecoration: 'none',
              padding: '8px 13px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: location.pathname === l.to ? 700 : 400,
              background: location.pathname === l.to ? 'rgba(201,168,76,0.1)' : 'transparent',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}>
              {l.label}
            </Link>
          ))}
          <button onClick={() => navigate('/contact')} style={{
            background: 'linear-gradient(135deg,#C9A84C,#A07830)',
            color: '#fff', border: 'none', padding: '9px 18px', borderRadius: '6px',
            fontSize: '14px', fontWeight: 700, cursor: 'pointer', marginLeft: '6px',
            fontFamily: "'Lato',sans-serif", whiteSpace: 'nowrap',
          }}>Book Now</button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{
          display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '8px',
        }} className="hamburger" aria-label="Menu">
          <div style={{ width: '22px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', height: '2px', background: '#fff', borderRadius: '2px',
                transition: 'all 0.3s',
                transform: open && i === 0 ? 'rotate(45deg) translateY(7px)' : open && i === 2 ? 'rotate(-45deg) translateY(-7px)' : '',
                opacity: open && i === 1 ? 0 : 1,
              }} />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(13,27,14,0.98)', padding: '12px 16px 20px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to} style={{
              display: 'block', color: location.pathname === l.to ? '#C9A84C' : 'rgba(255,255,255,0.8)',
              padding: '12px 16px', borderRadius: '6px', fontSize: '15px', textDecoration: 'none',
              background: location.pathname === l.to ? 'rgba(201,168,76,0.1)' : 'transparent',
              marginBottom: '2px',
            }}>{l.label}</Link>
          ))}
          <Link to="/contact" style={{
            display: 'block', textAlign: 'center', marginTop: '12px',
            background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff',
            padding: '13px', borderRadius: '8px', fontWeight: 700, textDecoration: 'none',
          }}>📦 Book Now</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
