import { Link } from 'react-router-dom'
import { store } from '../data/store'

const StatCard = ({ icon, label, value, sub, color = '#C9A84C', to }) => (
  <Link to={to || '#'} style={{ textDecoration: 'none' }}>
    <div style={{
      background: '#fff', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
      border: '1px solid rgba(0,0,0,0.05)', transition: 'all 0.3s', cursor: to ? 'pointer' : 'default',
    }}
      onMouseEnter={e => { if (to) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)'; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div style={{ width: '48px', height: '48px', background: `${color}18`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', border: `1px solid ${color}30` }}>{icon}</div>
        {sub && <span style={{ fontSize: '12px', color: '#2E7D32', background: 'rgba(46,125,50,0.1)', padding: '3px 10px', borderRadius: '10px', fontWeight: 700 }}>{sub}</span>}
      </div>
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '32px', fontWeight: 700, color: '#0D1B0E', marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '13px', color: '#888' }}>{label}</div>
    </div>
  </Link>
)

const STATUS_COLORS = {
  pending:   { bg: 'rgba(255,152,0,0.1)', text: '#E65100', border: 'rgba(255,152,0,0.25)' },
  contacted: { bg: 'rgba(33,150,243,0.1)', text: '#0D47A1', border: 'rgba(33,150,243,0.25)' },
  confirmed: { bg: 'rgba(46,125,50,0.1)', text: '#1B5E20', border: 'rgba(46,125,50,0.25)' },
  cancelled: { bg: 'rgba(211,47,47,0.1)', text: '#B71C1C', border: 'rgba(211,47,47,0.25)' },
}

export default function Dashboard() {
  const bookings = store.getBookings()
  const hajj  = store.getHajjPackages()
  const umrah = store.getUmrahPackages()
  const testimonials = store.getTestimonials()
  const gallery = store.getGallery()
  const s = store.getSettings()

  const pending   = bookings.filter(b => b.status === 'pending').length
  const confirmed = bookings.filter(b => b.status === 'confirmed').length

  const recentBookings = [...bookings].reverse().slice(0, 5)

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '28px', color: '#0D1B0E', marginBottom: '6px' }}>Welcome back, Admin 👋</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>Here's what's happening with {s.agencyName} today.</p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '18px', marginBottom: '32px' }}>
        <StatCard icon="📋" label="Total Bookings"   value={bookings.length} to="/admin/bookings" color="#C9A84C" />
        <StatCard icon="⏳" label="Pending Bookings" value={pending}   sub={pending > 0 ? 'Action needed' : '✓ Clear'} to="/admin/bookings" color="#FF9800" />
        <StatCard icon="✅" label="Confirmed"        value={confirmed} to="/admin/bookings" color="#2E7D32" />
        <StatCard icon="📦" label="Active Packages"  value={hajj.filter(p=>p.active).length + umrah.filter(p=>p.active).length} to="/admin/packages" color="#9C27B0" />
        <StatCard icon="⭐" label="Testimonials"     value={testimonials.length} sub={`${testimonials.filter(t=>!t.approved).length} pending`} to="/admin/testimonials" color="#FF5722" />
        <StatCard icon="🖼️" label="Gallery Items"    value={gallery.length} to="/admin/gallery" color="#00BCD4" />
      </div>

      {/* Grid: Recent bookings + Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>

        {/* Recent Bookings */}
        <div style={{ background: '#fff', borderRadius: '14px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(0,0,0,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E' }}>Recent Bookings</h2>
            <Link to="/admin/bookings" style={{ fontSize: '13px', color: '#C9A84C', textDecoration: 'none', fontWeight: 700 }}>View All →</Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  {['Name', 'Phone', 'Package', 'Date', 'Status'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#888', fontWeight: 700, fontSize: '12px', letterSpacing: '0.5px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b, i) => {
                  const sc = STATUS_COLORS[b.status] || STATUS_COLORS.pending
                  return (
                    <tr key={b.id} style={{ borderTop: '1px solid rgba(0,0,0,0.05)', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#FAFBFE'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px 16px', fontWeight: 700, color: '#0D1B0E' }}>{b.name}</td>
                      <td style={{ padding: '14px 16px', color: '#555' }}>{b.phone}</td>
                      <td style={{ padding: '14px 16px', color: '#555', maxWidth: '160px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.package || '—'}</td>
                      <td style={{ padding: '14px 16px', color: '#888' }}>{b.date}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`, padding: '3px 10px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, textTransform: 'capitalize' }}>{b.status}</span>
                      </td>
                    </tr>
                  )
                })}
                {recentBookings.length === 0 && (
                  <tr><td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#aaa' }}>No bookings yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#fff', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '16px' }}>Quick Actions</h2>
            {[
              { to: '/admin/bookings',     icon: '📋', label: 'Manage Bookings',     color: '#C9A84C' },
              { to: '/admin/packages',     icon: '📦', label: 'Edit Packages',       color: '#2E7D32' },
              { to: '/admin/testimonials', icon: '⭐', label: 'Approve Reviews',     color: '#FF9800' },
              { to: '/admin/gallery',      icon: '🖼️', label: 'Manage Gallery',      color: '#9C27B0' },
              { to: '/admin/settings',     icon: '⚙️', label: 'Site Settings',       color: '#607D8B' },
            ].map(a => (
              <Link key={a.to} to={a.to} style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px',
                borderRadius: '10px', textDecoration: 'none', color: '#333', marginBottom: '6px',
                border: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.2s', fontSize: '14px', fontWeight: 600,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = `${a.color}10`; e.currentTarget.style.borderColor = `${a.color}40`; e.currentTarget.style.color = a.color; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; e.currentTarget.style.color = '#333'; }}
              >
                <span style={{ fontSize: '18px' }}>{a.icon}</span>
                {a.label}
              </Link>
            ))}
          </div>

          {/* Package summary */}
          <div style={{ background: 'linear-gradient(135deg,#0D1B0E,#1B3320)', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 16px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', color: '#fff', marginBottom: '14px' }}>Package Overview</h3>
            {[
              { label: 'Hajj Packages',  count: hajj.filter(p=>p.active).length,  total: hajj.length,  color: '#C9A84C' },
              { label: 'Umrah Packages', count: umrah.filter(p=>p.active).length, total: umrah.length, color: '#4CAF50' },
            ].map((p, i) => (
              <div key={i} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{p.label}</span>
                  <span style={{ fontSize: '13px', color: p.color, fontWeight: 700 }}>{p.count}/{p.total} active</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${p.total > 0 ? (p.count/p.total)*100 : 0}%`, background: `linear-gradient(90deg,${p.color},${p.color}aa)`, borderRadius: '3px', transition: 'width 0.6s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
