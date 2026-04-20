import { Link, useNavigate } from 'react-router-dom'
import { store } from '../data/store'

const NAV = [
  { to: '/', l: 'Home' }, { to: '/about', l: 'About' },
  { to: '/packages', l: 'Packages' }, { to: '/services', l: 'Services' },
  { to: '/gallery', l: 'Gallery' }, { to: '/testimonials', l: 'Testimonials' },
  { to: '/contact', l: 'Contact' },
]

export default function Footer() {
  const navigate = useNavigate()
  const s = store.getSettings()

  return (
    <footer style={{ background: '#0D1B0E', color: 'rgba(255,255,255,0.65)', fontFamily: "'Lato',sans-serif" }}>
      <div style={{ padding: '60px 24px 40px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '40px' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <div style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>🕋</div>
              <div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', color: '#fff' }}>{s.agencyName}</div>
                <div style={{ fontSize: '11px', color: '#C9A84C' }}>{s.tagline}</div>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.8, marginBottom: '16px', fontFamily: "'Noto Serif Bengali',serif" }}>
              নারায়ণগঞ্জ থেকে পরিচালিত বাংলাদেশের বিশ্বস্ত হজ ও উমরাহ এজেন্সি। {s.yearsExp}+ বছরের অভিজ্ঞতা।
            </p>
            <p style={{ fontSize: '12px', color: '#C9A84C', opacity: 0.7 }}>Reg: {s.registrationNo}</p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', color: '#fff', marginBottom: '18px', paddingBottom: '10px', borderBottom: '1px solid rgba(201,168,76,0.25)' }}>Quick Links</div>
            {NAV.map(n => (
              <Link key={n.to} to={n.to} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginBottom: '9px', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#C9A84C'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{n.l}</Link>
            ))}
          </div>

          {/* Packages */}
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', color: '#fff', marginBottom: '18px', paddingBottom: '10px', borderBottom: '1px solid rgba(201,168,76,0.25)' }}>Packages</div>
            {['Hajj Economy','Hajj Premium','Hajj VIP','Umrah Economy','Umrah Premium','Family Umrah'].map(p => (
              <Link key={p} to="/packages" style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginBottom: '9px', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#C9A84C'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >{p}</Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', color: '#fff', marginBottom: '18px', paddingBottom: '10px', borderBottom: '1px solid rgba(201,168,76,0.25)' }}>Contact</div>
            {[
              { icon: '📍', text: s.address },
              { icon: '📞', text: s.phone1 },
              { icon: '📞', text: s.phone2 },
              { icon: '📧', text: s.email },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '12px', fontSize: '14px' }}>
                <span>{c.icon}</span><span>{c.text}</span>
              </div>
            ))}
            <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: '#25D366', color: '#fff', padding: '9px 18px', borderRadius: '6px',
              fontSize: '13px', fontWeight: 700, textDecoration: 'none', marginTop: '6px',
            }}>💬 WhatsApp</a>
          </div>
        </div>
      </div>

      <div style={{ padding: '18px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '13px' }}>
          <span>© 2026 {s.agencyName}. All rights reserved.</span>
          <span>Designed with ❤️ in Bangladesh</span>
          <span>
            <Link to="/admin" style={{ color: '#C9A84C', opacity: 0.5, textDecoration: 'none', fontSize: '12px' }}>Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
