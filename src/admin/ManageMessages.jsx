import { useState } from 'react'
import { store } from '../data/store'

export default function ManageMessages() {
  const [bookings] = useState(store.getBookings())
  const [selected, setSelected] = useState(null)

  const messages = [...bookings].filter(b => b.message).reverse()

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '26px', color: '#0D1B0E' }}>Messages</h1>
        <p style={{ color: '#888', fontSize: '14px' }}>Customer messages from the inquiry form ({messages.length} total)</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: '22px', alignItems: 'start' }}>
        <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
          {messages.length === 0 && (
            <div style={{ padding: '60px', textAlign: 'center', color: '#aaa', fontSize: '15px' }}>
              No messages yet. Messages from the Contact form will appear here.
            </div>
          )}
          {messages.map(b => (
            <div key={b.id}
              onClick={() => setSelected(selected?.id === b.id ? null : b)}
              style={{ padding: '18px 22px', borderBottom: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer', background: selected?.id === b.id ? 'rgba(201,168,76,0.06)' : 'transparent', transition: 'background 0.15s' }}
              onMouseEnter={e => { if (selected?.id !== b.id) e.currentTarget.style.background = '#FAFBFE' }}
              onMouseLeave={e => { if (selected?.id !== b.id) e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <div style={{ fontWeight: 700, fontSize: '15px', color: '#0D1B0E' }}>{b.name}</div>
                <div style={{ fontSize: '12px', color: '#aaa', flexShrink: 0, marginLeft: '12px' }}>{b.date}</div>
              </div>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '6px' }}>
                📞 {b.phone} {b.email && `• ✉️ ${b.email}`}
              </div>
              {b.package && <div style={{ fontSize: '12px', color: '#A07830', fontWeight: 700, marginBottom: '6px' }}>📦 {b.package}</div>}
              <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: "'Noto Serif Bengali',serif", margin: 0 }}>
                {b.message}
              </p>
            </div>
          ))}
        </div>

        {selected && (
          <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.06)', position: 'sticky', top: '20px' }}>
            <div style={{ background: 'linear-gradient(135deg,#0D1B0E,#1B3320)', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '17px' }}>Message Detail</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '14px' }}>✕</button>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
                <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '18px' }}>{selected.name.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '17px', color: '#0D1B0E', fontFamily: "'Noto Serif Bengali',serif" }}>{selected.name}</div>
                  <div style={{ fontSize: '13px', color: '#888' }}>{selected.date}</div>
                </div>
              </div>

              {[
                { icon: '📞', label: 'Phone',   val: selected.phone },
                { icon: '✉️', label: 'Email',   val: selected.email || '—' },
                { icon: '📦', label: 'Package', val: selected.package || '—' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', gap: '12px', marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <div style={{ width: '70px', fontSize: '12px', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', paddingTop: '2px', flexShrink: 0 }}>{r.icon} {r.label}</div>
                  <div style={{ fontSize: '14px', color: '#0D1B0E' }}>{r.val}</div>
                </div>
              ))}

              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>💬 Message</div>
                <div style={{ background: '#FAFAFA', borderRadius: '10px', padding: '16px', fontSize: '15px', color: '#333', lineHeight: 1.8, fontFamily: "'Noto Serif Bengali',serif" }}>{selected.message}</div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href={`tel:${selected.phone}`} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg,#2E7D32,#1B5E20)', color: '#fff', padding: '11px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 700 }}>📞 Call</a>
                <a href={`https://wa.me/${selected.phone}`} target="_blank" rel="noreferrer" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#25D366', color: '#fff', padding: '11px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 700 }}>💬 WhatsApp</a>
                {selected.email && (
                  <a href={`mailto:${selected.email}`} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', padding: '11px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 700 }}>📧 Email</a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
