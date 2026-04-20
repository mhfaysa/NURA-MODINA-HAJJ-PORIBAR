import { useState } from 'react'
import { store } from '../data/store'

export default function AdminSettings() {
  const [settings, setSettings] = useState(store.getSettings())
  const [saved, setSaved]       = useState(false)
  const [newPass, setNewPass]   = useState('')
  const [passMsg, setPassMsg]   = useState('')

  const upd = (k, v) => setSettings(s => ({ ...s, [k]: v }))

  const saveSettings = () => {
    store.setSettings(settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const changePass = () => {
    if (newPass.length < 6) { setPassMsg('Password must be at least 6 characters'); return }
    // Store custom password — store.login checks this
    localStorage.setItem('admin_custom_password', newPass)
    setPassMsg('✅ Password updated successfully!')
    setNewPass('')
    setTimeout(() => setPassMsg(''), 4000)
  }

  const inp = {
    width: '100%', padding: '10px 14px', border: '1.5px solid rgba(0,0,0,0.12)',
    borderRadius: '8px', fontSize: '14px', fontFamily: "'Lato',sans-serif",
    outline: 'none', background: '#fff', transition: 'border-color 0.2s',
  }
  const cardStyle = {
    background: '#fff', borderRadius: '14px', padding: '28px',
    boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)', marginBottom: '22px',
  }
  const labelStyle = {
    display: 'block', fontSize: '12px', fontWeight: 700, color: '#555',
    marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px',
  }

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '26px', color: '#0D1B0E' }}>Site Settings</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>Manage agency info, contact details, and stats</p>
      </div>

      {/* Agency Info */}
      <div style={cardStyle}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
          🏢 Agency Information
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[
            { k: 'agencyName', l: 'Agency Name', ph: 'Nura Modina Hajj Poribar', full: true },
            { k: 'tagline',    l: 'Tagline (Bengali)', ph: 'বিশ্বস্ত হজ ও উমরাহ সেবা', full: true },
            { k: 'registrationNo', l: 'Registration No.', ph: 'HAJJ-BD-XXXXX' },
            { k: 'address',    l: 'Office Address', ph: 'Narayanganj, Dhaka, Bangladesh', full: true },
          ].map(f => (
            <div key={f.k} style={{ gridColumn: f.full ? '1/-1' : 'auto' }}>
              <label style={labelStyle}>{f.l}</label>
              <input value={settings[f.k] || ''} onChange={e => upd(f.k, e.target.value)} placeholder={f.ph} style={inp}
                onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div style={cardStyle}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
          📞 Contact Information
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[
            { k: 'phone1',    l: 'Phone 1',          ph: '+880 1X-XXXX-XXXX' },
            { k: 'phone2',    l: 'Phone 2',          ph: '+880 1X-XXXX-XXXX' },
            { k: 'whatsapp',  l: 'WhatsApp Number',  ph: '+8801XXXXXXXXX' },
            { k: 'email',     l: 'Email Address',    ph: 'info@nuramodinahajj.com' },
            { k: 'facebook',  l: 'Facebook URL',     ph: 'https://facebook.com/...', full: true },
            { k: 'instagram', l: 'Instagram URL',    ph: 'https://instagram.com/...' },
            { k: 'youtube',   l: 'YouTube URL',      ph: 'https://youtube.com/...' },
          ].map(f => (
            <div key={f.k} style={{ gridColumn: f.full ? '1/-1' : 'auto' }}>
              <label style={labelStyle}>{f.l}</label>
              <input value={settings[f.k] || ''} onChange={e => upd(f.k, e.target.value)} placeholder={f.ph} style={inp}
                onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={cardStyle}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
          📊 Website Statistics
        </h2>
        <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>These numbers appear in the hero section of the homepage.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          {[
            { k: 'yearsExp',        l: 'Years of Experience', ph: '15' },
            { k: 'pilgrimsServed',  l: 'Pilgrims Served',     ph: '5000' },
            { k: 'visaSuccessRate', l: 'Visa Success Rate %', ph: '100' },
          ].map(f => (
            <div key={f.k}>
              <label style={labelStyle}>{f.l}</label>
              <input type="number" min="0" value={settings[f.k] || ''} onChange={e => upd(f.k, e.target.value)} placeholder={f.ph} style={inp}
                onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
        <button onClick={saveSettings} style={{ padding: '13px 32px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>
          💾 Save All Settings
        </button>
        {saved && <span style={{ color: '#2E7D32', fontWeight: 700, fontSize: '14px', background: 'rgba(46,125,50,0.1)', padding: '10px 18px', borderRadius: '8px' }}>✅ Settings saved successfully!</span>}
      </div>

      {/* Password */}
      <div style={cardStyle}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '8px', paddingBottom: '12px', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
          🔐 Change Admin Password
        </h2>
        <p style={{ fontSize: '14px', color: '#888', marginBottom: '18px' }}>
          Default password: <code style={{ background: '#f0f0f0', padding: '2px 8px', borderRadius: '4px', color: '#333' }}>admin123</code>. Change it for better security.
        </p>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', maxWidth: '480px' }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>New Password (min 6 chars)</label>
            <input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Enter new password..." style={inp}
              onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
          </div>
          <button onClick={changePass} style={{ padding: '10px 22px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif", whiteSpace: 'nowrap', height: '44px' }}>Update</button>
        </div>
        {passMsg && (
          <div style={{ marginTop: '12px', fontSize: '14px', color: passMsg.includes('✅') ? '#2E7D32' : '#C62828', background: passMsg.includes('✅') ? 'rgba(46,125,50,0.08)' : 'rgba(198,40,40,0.08)', padding: '10px 14px', borderRadius: '8px', maxWidth: '480px' }}>
            {passMsg}
          </div>
        )}
      </div>

      {/* Danger zone */}
      <div style={{ ...cardStyle, border: '1px solid rgba(211,47,47,0.2)', background: 'rgba(255,235,235,0.2)' }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#C62828', marginBottom: '8px', paddingBottom: '12px', borderBottom: '1px solid rgba(211,47,47,0.15)' }}>
          ⚠️ Danger Zone
        </h2>
        <p style={{ fontSize: '14px', color: '#888', marginBottom: '18px' }}>
          This will clear ALL data (bookings, packages, testimonials, gallery) and restore factory defaults. This action cannot be undone.
        </p>
        <button
          onClick={() => {
            if (window.confirm('Are you absolutely sure? This deletes ALL data and cannot be undone!')) {
              ['hajj_packages','umrah_packages','testimonials','gallery','bookings','site_settings'].forEach(k => localStorage.removeItem(k))
              window.location.reload()
            }
          }}
          style={{ padding: '11px 22px', background: 'rgba(211,47,47,0.1)', border: '1.5px solid rgba(211,47,47,0.35)', color: '#C62828', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}
        >
          🗑 Reset All Data to Defaults
        </button>
      </div>
    </div>
  )
}
