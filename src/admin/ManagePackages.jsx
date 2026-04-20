import { useState } from 'react'
import { store } from '../data/store'

const EMPTY = { id: '', type: 'Hajj', name: '', price: '', duration: '', group: '', featured: false, active: true, features: [] }

export default function ManagePackages() {
  const [tab, setTab]       = useState('hajj')
  const [hajj, setHajj]     = useState(store.getHajjPackages())
  const [umrah, setUmrah]   = useState(store.getUmrahPackages())
  const [editing, setEditing] = useState(null) // package being edited
  const [featInput, setFeatInput] = useState('')

  const list   = tab === 'hajj' ? hajj : umrah
  const setList = tab === 'hajj' ? d => { setHajj(d); store.setHajjPackages(d) } : d => { setUmrah(d); store.setUmrahPackages(d) }

  const openNew = () => setEditing({ ...EMPTY, id: 'p' + Date.now(), type: tab === 'hajj' ? 'Hajj' : 'Umrah' })
  const openEdit = pkg => { setEditing({ ...pkg, features: [...pkg.features] }); setFeatInput('') }

  const save = () => {
    const exists = list.find(p => p.id === editing.id)
    setList(exists ? list.map(p => p.id === editing.id ? editing : p) : [...list, editing])
    setEditing(null)
  }

  const remove = id => { if (confirm('Delete this package?')) setList(list.filter(p => p.id !== id)) }

  const toggleActive = id => setList(list.map(p => p.id === id ? { ...p, active: !p.active } : p))

  const addFeature = () => {
    if (!featInput.trim()) return
    setEditing({ ...editing, features: [...editing.features, featInput.trim()] })
    setFeatInput('')
  }
  const removeFeature = i => setEditing({ ...editing, features: editing.features.filter((_, idx) => idx !== i) })

  const inp = { width: '100%', padding: '10px 14px', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px', fontSize: '14px', fontFamily: "'Lato',sans-serif", outline: 'none', background: '#fff' }
  const label = { display: 'block', fontSize: '12px', fontWeight: 700, color: '#555', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '26px', color: '#0D1B0E' }}>Manage Packages</h1>
          <p style={{ color: '#888', fontSize: '14px' }}>Add, edit, or disable Hajj & Umrah packages</p>
        </div>
        <button onClick={openNew} style={{ background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', padding: '11px 22px', borderRadius: '8px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif", display: 'flex', alignItems: 'center', gap: '8px' }}>+ Add Package</button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[{ k:'hajj', l:'🕋 Hajj' }, { k:'umrah', l:'🌙 Umrah' }].map(t => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{ padding: '8px 22px', borderRadius: '20px', border: '1.5px solid', borderColor: tab===t.k ? '#0D1B0E' : 'rgba(0,0,0,0.12)', background: tab===t.k ? '#0D1B0E' : '#fff', color: tab===t.k ? '#fff' : '#555', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>{t.l}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: editing ? '1fr 420px' : '1fr', gap: '22px', alignItems: 'start' }}>
        {/* Package cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '18px' }}>
          {list.map(pkg => (
            <div key={pkg.id} style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 14px rgba(0,0,0,0.06)', border: `1px solid ${pkg.featured ? '#C9A84C' : 'rgba(0,0,0,0.05)'}`, opacity: pkg.active ? 1 : 0.6 }}>
              <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#888', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>{pkg.type}</div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E' }}>{pkg.name}</div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: '#C9A84C', fontWeight: 700, marginTop: '6px' }}>৳{pkg.price}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
                  {pkg.featured && <span style={{ background: 'rgba(201,168,76,0.12)', color: '#A07830', border: '1px solid rgba(201,168,76,0.3)', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '8px' }}>★ Popular</span>}
                  <span style={{ background: pkg.active ? 'rgba(46,125,50,0.1)' : 'rgba(0,0,0,0.08)', color: pkg.active ? '#2E7D32' : '#888', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '8px' }}>{pkg.active ? '✓ Active' : '✗ Hidden'}</span>
                </div>
              </div>
              <div style={{ padding: '14px 20px' }}>
                <div style={{ fontSize: '13px', color: '#666', marginBottom: '10px' }}>📅 {pkg.duration} &nbsp;|&nbsp; 👥 {pkg.group}</div>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>{pkg.features.length} features included</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => openEdit(pkg)} style={{ flex: 1, padding: '8px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', color: '#fff', border: 'none', borderRadius: '7px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>✏️ Edit</button>
                  <button onClick={() => toggleActive(pkg.id)} style={{ padding: '8px 12px', background: pkg.active ? 'rgba(0,0,0,0.06)' : 'rgba(46,125,50,0.1)', border: 'none', borderRadius: '7px', fontSize: '13px', cursor: 'pointer', fontFamily: "'Lato',sans-serif", fontWeight: 700, color: pkg.active ? '#666' : '#2E7D32' }}>{pkg.active ? 'Hide' : 'Show'}</button>
                  <button onClick={() => remove(pkg.id)} style={{ padding: '8px 12px', background: 'rgba(211,47,47,0.08)', border: 'none', borderRadius: '7px', fontSize: '13px', cursor: 'pointer', color: '#C62828' }}>🗑</button>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: '#aaa', background: '#fff', borderRadius: '14px' }}>No packages yet. Click "Add Package" to create one.</div>
          )}
        </div>

        {/* Edit form */}
        {editing && (
          <div style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.06)', position: 'sticky', top: '20px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ background: 'linear-gradient(135deg,#0D1B0E,#1B3320)', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#fff', fontSize: '17px' }}>{editing.id && list.find(p=>p.id===editing.id) ? 'Edit' : 'New'} Package</h3>
              <button onClick={() => setEditing(null)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '14px' }}>✕</button>
            </div>
            <div style={{ padding: '22px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={label}>Package Name</label>
                  <input value={editing.name} onChange={e => setEditing({...editing, name:e.target.value})} placeholder="Economy" style={inp} />
                </div>
                <div>
                  <label style={label}>Price (৳)</label>
                  <input value={editing.price} onChange={e => setEditing({...editing, price:e.target.value})} placeholder="3,80,000" style={inp} />
                </div>
                <div>
                  <label style={label}>Duration</label>
                  <input value={editing.duration} onChange={e => setEditing({...editing, duration:e.target.value})} placeholder="40 Days" style={inp} />
                </div>
                <div>
                  <label style={label}>Group Type</label>
                  <input value={editing.group} onChange={e => setEditing({...editing, group:e.target.value})} placeholder="Group Tour" style={inp} />
                </div>
              </div>

              {/* Features */}
              <div style={{ marginBottom: '14px' }}>
                <label style={label}>Features</label>
                <div style={{ border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px', overflow: 'hidden' }}>
                  <div style={{ maxHeight: '180px', overflowY: 'auto', padding: '8px' }}>
                    {editing.features.map((f, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', background: '#FAFAFA', borderRadius: '6px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '13px', color: '#333' }}>✓ {f}</span>
                        <button onClick={() => removeFeature(i)} style={{ background: 'none', border: 'none', color: '#C62828', cursor: 'pointer', fontSize: '14px', padding: '2px 6px' }}>✕</button>
                      </div>
                    ))}
                    {editing.features.length === 0 && <div style={{ color: '#aaa', fontSize: '13px', padding: '8px', textAlign: 'center' }}>No features yet</div>}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', padding: '8px', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                    <input value={featInput} onChange={e => setFeatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addFeature()} placeholder="Add feature..." style={{ flex: 1, padding: '7px 10px', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '6px', fontSize: '13px', fontFamily: "'Lato',sans-serif", outline: 'none' }} />
                    <button onClick={addFeature} style={{ padding: '7px 14px', background: '#0D1B0E', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>+ Add</button>
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div style={{ display: 'flex', gap: '14px', marginBottom: '20px' }}>
                {[
                  { key: 'featured', label: '★ Most Popular' },
                  { key: 'active',   label: '✓ Active/Visible' },
                ].map(t => (
                  <label key={t.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600, color: '#333' }}>
                    <input type="checkbox" checked={editing[t.key]} onChange={e => setEditing({...editing, [t.key]:e.target.checked})} style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: '#C9A84C' }} />
                    {t.label}
                  </label>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={save} style={{ flex: 1, padding: '12px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>💾 Save Package</button>
                <button onClick={() => setEditing(null)} style={{ padding: '12px 18px', background: 'rgba(0,0,0,0.06)', border: 'none', borderRadius: '8px', fontSize: '15px', cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
