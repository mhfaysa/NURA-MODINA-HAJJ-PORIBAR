import { useState } from 'react'
import { store } from '../data/store'

const STATUS_COLORS = {
  pending:   { bg: 'rgba(255,152,0,0.1)',   text: '#E65100', border: 'rgba(255,152,0,0.3)' },
  contacted: { bg: 'rgba(33,150,243,0.1)',  text: '#0D47A1', border: 'rgba(33,150,243,0.3)' },
  confirmed: { bg: 'rgba(46,125,50,0.1)',   text: '#1B5E20', border: 'rgba(46,125,50,0.3)' },
  cancelled: { bg: 'rgba(211,47,47,0.1)',   text: '#B71C1C', border: 'rgba(211,47,47,0.3)' },
}

export default function ManageBookings() {
  const [bookings, setBookings] = useState(store.getBookings())
  const [filter, setFilter]     = useState('all')
  const [search, setSearch]     = useState('')
  const [selected, setSelected] = useState(null)

  const save = data => { store.setBookings(data); setBookings(data) }

  const updateStatus = (id, status) => {
    save(bookings.map(b => b.id === id ? { ...b, status } : b))
    if (selected?.id === id) setSelected({ ...selected, status })
  }

  const deleteBooking = id => {
    if (!confirm('Delete this booking?')) return
    save(bookings.filter(b => b.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const filtered = bookings.filter(b => {
    const matchFilter = filter === 'all' || b.status === filter
    const q = search.toLowerCase()
    const matchSearch = !q || b.name?.toLowerCase().includes(q) || b.phone?.includes(q) || b.package?.toLowerCase().includes(q)
    return matchFilter && matchSearch
  })

  const counts = {
    all: bookings.length,
    pending:   bookings.filter(b => b.status === 'pending').length,
    contacted: bookings.filter(b => b.status === 'contacted').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  }

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '26px', color: '#0D1B0E' }}>Manage Bookings</h1>
          <p style={{ color: '#888', fontSize: '14px' }}>{bookings.length} total inquiries</p>
        </div>
        <input
          placeholder="🔍 Search name, phone, package..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 16px', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px', fontSize: '14px', width: '260px', outline: 'none', fontFamily: "'Lato',sans-serif" }}
        />
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {Object.entries(counts).map(([k, v]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: '7px 18px', borderRadius: '20px', border: '1.5px solid',
            borderColor: filter === k ? '#0D1B0E' : 'rgba(0,0,0,0.12)',
            background: filter === k ? '#0D1B0E' : '#fff',
            color: filter === k ? '#fff' : '#555',
            fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif", transition: 'all 0.2s',
            textTransform: 'capitalize',
          }}>
            {k} <span style={{ opacity: 0.7 }}>({v})</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: '20px', alignItems: 'start' }}>
        {/* Table */}
        <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#FAFAFA' }}>
                  {['Name', 'Phone', 'Package', 'Date', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '13px 16px', textAlign: 'left', color: '#888', fontWeight: 700, fontSize: '11px', letterSpacing: '0.8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => {
                  const sc = STATUS_COLORS[b.status] || STATUS_COLORS.pending
                  const isSelected = selected?.id === b.id
                  return (
                    <tr key={b.id}
                      style={{ borderTop: '1px solid rgba(0,0,0,0.05)', background: isSelected ? 'rgba(201,168,76,0.05)' : 'transparent', cursor: 'pointer', transition: 'background 0.15s' }}
                      onClick={() => setSelected(isSelected ? null : b)}
                      onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = '#FAFBFE' }}
                      onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'transparent' }}
                    >
                      <td style={{ padding: '14px 16px', fontWeight: 700, color: '#0D1B0E' }}>{b.name}</td>
                      <td style={{ padding: '14px 16px', color: '#555', whiteSpace: 'nowrap' }}>
                        <a href={`tel:${b.phone}`} onClick={e => e.stopPropagation()} style={{ color: '#2E7D32', textDecoration: 'none' }}>{b.phone}</a>
                      </td>
                      <td style={{ padding: '14px 16px', color: '#555', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.package || '—'}</td>
                      <td style={{ padding: '14px 16px', color: '#888', whiteSpace: 'nowrap' }}>{b.date}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`, padding: '3px 10px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{b.status}</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', gap: '6px' }} onClick={e => e.stopPropagation()}>
                          <select
                            value={b.status}
                            onChange={e => updateStatus(b.id, e.target.value)}
                            style={{ padding: '5px 8px', border: '1px solid rgba(0,0,0,0.15)', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button onClick={() => deleteBooking(b.id)} style={{ padding: '5px 9px', background: 'rgba(211,47,47,0.1)', border: '1px solid rgba(211,47,47,0.2)', borderRadius: '6px', color: '#C62828', cursor: 'pointer', fontSize: '13px' }} title="Delete">🗑</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#aaa', fontSize: '15px' }}>No bookings found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)', position: 'sticky', top: '20px' }}>
            <div style={{ background: 'linear-gradient(135deg,#0D1B0E,#1B3320)', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '18px' }}>Booking Detail</h3>
              <button onClick={() => setSelected(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '14px' }}>✕</button>
            </div>
            <div style={{ padding: '24px' }}>
              {[
                { l: 'Name',    v: selected.name },
                { l: 'Phone',   v: selected.phone },
                { l: 'Email',   v: selected.email || '—' },
                { l: 'Package', v: selected.package || '—' },
                { l: 'Date',    v: selected.date },
                { l: 'Status',  v: selected.status },
              ].map(r => (
                <div key={r.l} style={{ display: 'flex', gap: '12px', marginBottom: '14px', paddingBottom: '14px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                  <div style={{ width: '80px', fontSize: '12px', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', flexShrink: 0, paddingTop: '2px' }}>{r.l}</div>
                  <div style={{ fontSize: '15px', color: '#0D1B0E', fontWeight: r.l === 'Status' ? 700 : 400, textTransform: r.l === 'Status' ? 'capitalize' : 'none' }}>{r.v}</div>
                </div>
              ))}
              {selected.message && (
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Message</div>
                  <div style={{ fontSize: '14px', color: '#444', background: '#FAFAFA', padding: '12px', borderRadius: '8px', lineHeight: 1.7, fontFamily: "'Noto Serif Bengali',serif" }}>{selected.message}</div>
                </div>
              )}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href={`tel:${selected.phone}`} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg,#2E7D32,#1B5E20)', color: '#fff', padding: '11px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 700 }}>📞 Call</a>
                <a href={`https://wa.me/${selected.phone}`} target="_blank" rel="noreferrer" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#25D366', color: '#fff', padding: '11px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 700 }}>💬 WhatsApp</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
