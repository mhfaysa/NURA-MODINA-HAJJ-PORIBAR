import { useState } from 'react'
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom'
import { store } from '../data/store'

const NAV = [
  { to: '/admin/dashboard',    icon: '📊', label: 'Dashboard' },
  { to: '/admin/bookings',     icon: '📋', label: 'Bookings' },
  { to: '/admin/packages',     icon: '📦', label: 'Packages' },
  { to: '/admin/testimonials', icon: '⭐', label: 'Testimonials' },
  { to: '/admin/gallery',      icon: '🖼️', label: 'Gallery' },
  { to: '/admin/messages',     icon: '💬', label: 'Messages' },
  { to: '/admin/settings',     icon: '⚙️', label: 'Settings' },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [sideOpen, setSideOpen] = useState(true)

  const logout = () => { store.logout(); navigate('/admin/login') }

  const bookings = store.getBookings()
  const pendingCount = bookings.filter(b => b.status === 'pending').length
  const unapprovedCount = store.getTestimonials().filter(t => !t.approved).length

  const badgeCount = { '/admin/bookings': pendingCount, '/admin/testimonials': unapprovedCount }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F0F2F5', fontFamily: "'Lato',sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: sideOpen ? '240px' : '70px',
        background: '#0D1B0E',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.3s',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
        overflow: 'hidden',
      }}>
        {/* Sidebar header */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: '12px', minHeight: '72px' }}>
          <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>🕋</div>
          {sideOpen && (
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '13px', color: '#fff', lineHeight: 1.2, whiteSpace: 'nowrap' }}>Nura Modina</div>
              <div style={{ fontSize: '10px', color: '#C9A84C', opacity: 0.7 }}>Admin Panel</div>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
          {NAV.map(n => {
            const active = location.pathname === n.to
            const badge = badgeCount[n.to]
            return (
              <Link key={n.to} to={n.to} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '11px 12px', borderRadius: '10px', marginBottom: '4px',
                textDecoration: 'none',
                background: active ? 'rgba(201,168,76,0.15)' : 'transparent',
                border: active ? '1px solid rgba(201,168,76,0.25)' : '1px solid transparent',
                transition: 'all 0.2s',
                position: 'relative',
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
              >
                <span style={{ fontSize: '18px', flexShrink: 0 }}>{n.icon}</span>
                {sideOpen && (
                  <span style={{ fontSize: '14px', fontWeight: active ? 700 : 400, color: active ? '#C9A84C' : 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>{n.label}</span>
                )}
                {badge > 0 && sideOpen && (
                  <span style={{ marginLeft: 'auto', background: '#E74C3C', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '2px 7px', borderRadius: '10px', minWidth: '20px', textAlign: 'center' }}>{badge}</span>
                )}
                {badge > 0 && !sideOpen && (
                  <span style={{ position: 'absolute', top: '6px', right: '6px', width: '8px', height: '8px', background: '#E74C3C', borderRadius: '50%' }} />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom actions */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <Link to="/" target="_blank" style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px',
            textDecoration: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '4px',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
          >
            <span style={{ fontSize: '18px' }}>🌐</span>
            {sideOpen && <span style={{ whiteSpace: 'nowrap' }}>View Website</span>}
          </Link>
          <button onClick={logout} style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px',
            background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,100,100,0.7)', fontSize: '14px',
            fontFamily: "'Lato',sans-serif", transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,53,69,0.1)'; e.currentTarget.style.color = '#ff8080' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,100,100,0.7)' }}
          >
            <span style={{ fontSize: '18px' }}>🚪</span>
            {sideOpen && <span style={{ whiteSpace: 'nowrap' }}>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div style={{ flex: 1, marginLeft: sideOpen ? '240px' : '70px', transition: 'margin-left 0.3s', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Top bar */}
        <header style={{ background: '#fff', padding: '0 28px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => setSideOpen(!sideOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', padding: '6px', borderRadius: '8px', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#f0f0f0'}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}
            >{sideOpen ? '◀' : '▶'}</button>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0D1B0E' }}>
                {NAV.find(n => n.to === location.pathname)?.label || 'Admin Panel'}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>Nura Modina Hajj Poribar</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {pendingCount > 0 && (
              <Link to="/admin/bookings" style={{
                display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(231,76,60,0.1)',
                color: '#E74C3C', padding: '6px 14px', borderRadius: '20px', textDecoration: 'none',
                fontSize: '13px', fontWeight: 700, border: '1px solid rgba(231,76,60,0.2)',
              }}>
                🔔 {pendingCount} new booking{pendingCount > 1 ? 's' : ''}
              </Link>
            )}
            <div style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '15px' }}>A</div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '28px', overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>

      <style>{`
        @media(max-width:768px){
          aside { width: 0 !important; }
          div[style*="marginLeft"] { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  )
}
