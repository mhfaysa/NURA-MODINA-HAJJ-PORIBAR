import { useState } from 'react'
import { store } from '../data/store'

const EMPTY = { id: '', name: '', location: '', stars: 5, text: '', package: '', approved: false, date: new Date().toISOString().split('T')[0] }

export default function ManageTestimonials() {
  const [items, setItems]     = useState(store.getTestimonials())
  const [editing, setEditing] = useState(null)
  const [filter, setFilter]   = useState('all')

  const save = data => { store.setTestimonials(data); setItems(data) }

  const openNew  = () => setEditing({ ...EMPTY, id: 't' + Date.now() })
  const openEdit = t => setEditing({ ...t })

  const saveEditing = () => {
    const exists = items.find(t => t.id === editing.id)
    save(exists ? items.map(t => t.id === editing.id ? editing : t) : [...items, editing])
    setEditing(null)
  }

  const toggle  = (id, key) => save(items.map(t => t.id === id ? { ...t, [key]: !t[key] } : t))
  const remove  = id => { if (confirm('Delete this review?')) { save(items.filter(t => t.id !== id)); if (editing?.id === id) setEditing(null) } }

  const shown = filter === 'all' ? items : filter === 'approved' ? items.filter(t => t.approved) : items.filter(t => !t.approved)

  const inp = { width: '100%', padding: '10px 14px', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px', fontSize: '14px', fontFamily: "'Lato', sans-serif", outline: 'none', background: '#fff' }

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', color: '#0D1B0E' }}>Manage Testimonials</h1>
          <p style={{ color: '#888', fontSize: '14px' }}>{items.filter(t=>!t.approved).length} pending approval</p>
        </div>
        <button onClick={openNew} style={{ background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato', sans-serif" }}>+ Add Review</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[['all','All'], ['pending','Pending Approval'], ['approved','Approved']].map(([k,l]) => (
          <button key={k} onClick={() => setFilter(k)} style={{ padding: '7px 18px', borderRadius: '20px', border: '1.5px solid', borderColor: filter===k ? '#0D1B0E' : 'rgba(0,0,0,0.12)', background: filter===k ? '#0D1B0E' : '#fff', color: filter===k ? '#fff' : '#555', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato', sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: editing ? '1fr 380px' : '1fr', gap: '22px', alignItems: 'start' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '18px' }}>
          {shown.map(t => (
            <div key={t.id} style={{ background: '#fff', borderRadius: '14px', padding: '22px', boxShadow: '0 2px 14px rgba(0,0,0,0.06)', border: `1px solid ${t.approved ? 'rgba(46,125,50,0.2)' : 'rgba(255,152,0,0.2)'}`, opacity: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: '#0D1B0E', fontFamily: "'Noto Serif Bengali', serif" }}>{t.name}</div>
                  <div style={{ fontSize: '13px', color: '#888', fontFamily: "'Noto Serif Bengali', serif" }}>{t.location} • {t.package}</div>
                </div>
                <span style={{ background: t.approved ? 'rgba(46,125,50,0.1)' : 'rgba(255,152,0,0.1)', color: t.approved ? '#2E7D32' : '#E65100', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '10px', border: `1px solid ${t.approved ? 'rgba(46,125,50,0.25)' : 'rgba(255,152,0,0.3)'}`, whiteSpace: 'nowrap' }}>
                  {t.approved ? '✓ Approved' : '⏳ Pending'}
                </span>
              </div>
              <div style={{ color: '#C9A84C', fontSize: '14px', marginBottom: '8px' }}>{'★'.repeat(t.stars)}{'☆'.repeat(5-t.stars)}</div>
              <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.75, marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: "'Noto Serif Bengali', serif" }}>{t.text}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button onClick={() => toggle(t.id, 'approved')} style={{ flex: 1, padding: '8px', background: t.approved ? 'rgba(0,0,0,0.06)' : 'linear-gradient(135deg,#2E7D32,#1B5E20)', color: t.approved ? '#555' : '#fff', border: 'none', borderRadius: '7px', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato', sans-serif" }}>
                  {t.approved ? 'Unapprove' : '✓ Approve'}
                </button>
                <button onClick={() => openEdit(t)} style={{ padding: '8px 14px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: '7px', fontSize: '12px', color: '#A07830', cursor: 'pointer', fontWeight: 700 }}>✏️</button>
                <button onClick={() => remove(t.id)} style={{ padding: '8px 14px', background: 'rgba(211,47,47,0.08)', border: 'none', borderRadius: '7px', fontSize: '12px', color: '#C62828', cursor: 'pointer' }}>🗑</button>
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'60px', color:'#aaa', background:'#fff', borderRadius:'14px', fontSize:'15px' }}>No reviews found.</div>
          )}
        </div>

        {/* Edit form */}
        {editing && (
          <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.06)', position: 'sticky', top: '20px' }}>
            <div style={{ background: 'linear-gradient(135deg,#0D1B0E,#1B3320)', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: '17px' }}>{items.find(t=>t.id===editing.id) ? 'Edit' : 'New'} Review</h3>
              <button onClick={() => setEditing(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '14px' }}>✕</button>
            </div>
            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { key: 'name',     label: 'Full Name',  ph: 'মোঃ রফিকুল ইসলাম' },
                { key: 'location', label: 'Location',   ph: 'নারায়ণগঞ্জ' },
                { key: 'package',  label: 'Package',    ph: 'Hajj Premium' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{f.label}</label>
                  <input value={editing[f.key]} onChange={e => setEditing({...editing,[f.key]:e.target.value})} placeholder={f.ph} style={inp} />
                </div>
              ))}
              <div>
                <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Star Rating</label>
                <div style={{ display:'flex', gap:'8px' }}>
                  {[1,2,3,4,5].map(n => (
                    <button key={n} onClick={() => setEditing({...editing,stars:n})} style={{ width:'36px', height:'36px', borderRadius:'50%', border:'1.5px solid', borderColor:editing.stars>=n?'#C9A84C':'rgba(0,0,0,0.15)', background:editing.stars>=n?'rgba(201,168,76,0.12)':'#fff', fontSize:'18px', cursor:'pointer', transition:'all 0.2s' }}>★</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Review Text</label>
                <textarea value={editing.text} onChange={e => setEditing({...editing,text:e.target.value})} placeholder="Customer review..." rows={4} style={{...inp,resize:'vertical'}} />
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:'8px', cursor:'pointer', fontSize:'14px', fontWeight:600 }}>
                <input type="checkbox" checked={editing.approved} onChange={e => setEditing({...editing,approved:e.target.checked})} style={{ width:'16px',height:'16px',accentColor:'#2E7D32' }} />
                Approved (visible on website)
              </label>
              <div style={{ display:'flex', gap:'10px', marginTop:'6px' }}>
                <button onClick={saveEditing} style={{ flex:1, padding:'12px', background:'linear-gradient(135deg,#C9A84C,#A07830)', color:'#fff', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato', sans-serif" }}>💾 Save</button>
                <button onClick={() => setEditing(null)} style={{ padding:'12px 18px', background:'rgba(0,0,0,0.06)', border:'none', borderRadius:'8px', fontSize:'15px', cursor:'pointer' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}