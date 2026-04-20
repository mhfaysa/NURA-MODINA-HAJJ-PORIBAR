import { useState } from 'react'
import { store } from '../data/store'

/* ============================================================
   MANAGE GALLERY
   ============================================================ */
const CATS = ['Makkah','Madinah','Hajj','Umrah','Travel','Group']
const EMPTY_G = { id:'', emoji:'🕌', title:'', category:'Makkah', large:false }

export function ManageGallery() {
  const [items, setItems]     = useState(store.getGallery())
  const [editing, setEditing] = useState(null)

  const save = data => { store.setGallery(data); setItems(data) }

  const openNew  = () => setEditing({ ...EMPTY_G, id: 'g' + Date.now() })
  const openEdit = g  => setEditing({ ...g })

  const saveEdit = () => {
    const exists = items.find(g => g.id === editing.id)
    save(exists ? items.map(g => g.id === editing.id ? editing : g) : [...items, editing])
    setEditing(null)
  }

  const remove = id => { if (confirm('Delete?')) save(items.filter(g => g.id !== id)) }

  const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid rgba(0,0,0,0.12)', borderRadius:'8px', fontSize:'14px', fontFamily:"'Lato',sans-serif", outline:'none', background:'#fff' }

  const EMOJIS = ['🕋','🕌','☪️','🌙','🤲','🏔️','✈️','🌟','📿','🏨','🇸🇦','🇧🇩','👥','🌅','🌃','🛕']

  return (
    <div>
      <div style={{ marginBottom:'24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'26px', color:'#0D1B0E' }}>Manage Gallery</h1>
          <p style={{ color:'#888', fontSize:'14px' }}>{items.length} items in gallery</p>
        </div>
        <button onClick={openNew} style={{ background:'linear-gradient(135deg,#C9A84C,#A07830)', color:'#fff', border:'none', padding:'11px 22px', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato',sans-serif" }}>+ Add Item</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: editing ? '1fr 360px' : '1fr', gap:'22px', alignItems:'start' }}>
        {/* Gallery grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'14px' }}>
          {items.map(g => (
            <div key={g.id} style={{ background:'linear-gradient(135deg,#1B3320,#0D2810)', borderRadius:'12px', overflow:'hidden', border:'1px solid rgba(201,168,76,0.15)', position:'relative' }}>
              <div style={{ aspectRatio:'4/3', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'8px', padding:'16px' }}>
                <span style={{ fontSize:'40px' }}>{g.emoji}</span>
                <span style={{ color:'rgba(255,255,255,0.7)', fontSize:'12px', textAlign:'center', lineHeight:1.4 }}>{g.title}</span>
                <span style={{ fontSize:'11px', color:'#C9A84C', opacity:0.7, background:'rgba(201,168,76,0.1)', padding:'2px 8px', borderRadius:'8px' }}>{g.category}</span>
                {g.large && <span style={{ fontSize:'10px', color:'rgba(255,255,255,0.4)', background:'rgba(255,255,255,0.08)', padding:'2px 8px', borderRadius:'8px' }}>Wide</span>}
              </div>
              <div style={{ display:'flex', borderTop:'1px solid rgba(255,255,255,0.07)' }}>
                <button onClick={() => openEdit(g)} style={{ flex:1, padding:'9px', background:'rgba(255,255,255,0.05)', border:'none', color:'rgba(255,255,255,0.7)', cursor:'pointer', fontSize:'13px', fontFamily:"'Lato',sans-serif", transition:'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(201,168,76,0.15)'} onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.05)'}>✏️ Edit</button>
                <button onClick={() => remove(g.id)} style={{ padding:'9px 14px', background:'rgba(211,47,47,0.08)', border:'none', color:'rgba(255,100,100,0.8)', cursor:'pointer', fontSize:'13px' }}>🗑</button>
              </div>
            </div>
          ))}
          {items.length === 0 && <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'60px', color:'#aaa', background:'#fff', borderRadius:'14px' }}>No gallery items yet.</div>}
        </div>

        {/* Edit form */}
        {editing && (
          <div style={{ background:'#fff', borderRadius:'14px', overflow:'hidden', boxShadow:'0 2px 16px rgba(0,0,0,0.08)', border:'1px solid rgba(0,0,0,0.06)', position:'sticky', top:'20px' }}>
            <div style={{ background:'linear-gradient(135deg,#0D1B0E,#1B3320)', padding:'18px 22px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", color:'#fff', fontSize:'17px' }}>{items.find(g=>g.id===editing.id)?'Edit':'New'} Gallery Item</h3>
              <button onClick={() => setEditing(null)} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:'28px', height:'28px', borderRadius:'50%', cursor:'pointer', fontSize:'14px' }}>✕</button>
            </div>
            <div style={{ padding:'22px', display:'flex', flexDirection:'column', gap:'14px' }}>
              <div>
                <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Choose Emoji Icon</label>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
                  {EMOJIS.map(e => (
                    <button key={e} onClick={() => setEditing({...editing,emoji:e})} style={{ width:'38px', height:'38px', fontSize:'20px', borderRadius:'8px', border:'1.5px solid', borderColor:editing.emoji===e?'#C9A84C':'rgba(0,0,0,0.1)', background:editing.emoji===e?'rgba(201,168,76,0.1)':'#fff', cursor:'pointer', transition:'all 0.2s' }}>{e}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Caption / Title</label>
                <input value={editing.title} onChange={e => setEditing({...editing,title:e.target.value})} placeholder="Masjid al-Haram, Makkah" style={inp} />
              </div>
              <div>
                <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' }}>Category</label>
                <select value={editing.category} onChange={e => setEditing({...editing,category:e.target.value})} style={{...inp,cursor:'pointer'}}>
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:'8px', cursor:'pointer', fontSize:'14px', fontWeight:600 }}>
                <input type="checkbox" checked={editing.large} onChange={e => setEditing({...editing,large:e.target.checked})} style={{ width:'16px',height:'16px',accentColor:'#C9A84C' }} />
                Wide layout (2 columns wide)
              </label>
              <div style={{ display:'flex', gap:'10px' }}>
                <button onClick={saveEdit} style={{ flex:1, padding:'12px', background:'linear-gradient(135deg,#C9A84C,#A07830)', color:'#fff', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato',sans-serif" }}>💾 Save</button>
                <button onClick={() => setEditing(null)} style={{ padding:'12px 18px', background:'rgba(0,0,0,0.06)', border:'none', borderRadius:'8px', fontSize:'15px', cursor:'pointer' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================
   MANAGE MESSAGES (Bookings viewed as inbox)
   ============================================================ */
export function ManageMessages() {
  const [bookings, setBookings] = useState(store.getBookings())
  const [selected, setSelected] = useState(null)

  const messages = [...bookings].filter(b => b.message).reverse()

  return (
    <div>
      <div style={{ marginBottom:'24px' }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'26px', color:'#0D1B0E' }}>Messages</h1>
        <p style={{ color:'#888', fontSize:'14px' }}>Customer messages from the inquiry form</p>
      </div>
      <div style={{ display:'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap:'22px', alignItems:'start' }}>
        <div style={{ background:'#fff', borderRadius:'14px', overflow:'hidden', boxShadow:'0 2px 16px rgba(0,0,0,0.06)', border:'1px solid rgba(0,0,0,0.05)' }}>
          {messages.length === 0 && <div style={{ padding:'60px', textAlign:'center', color:'#aaa', fontSize:'15px' }}>No messages yet.</div>}
          {messages.map((b, i) => (
            <div key={b.id} onClick={() => setSelected(selected?.id===b.id ? null : b)} style={{ padding:'18px 22px', borderBottom:'1px solid rgba(0,0,0,0.06)', cursor:'pointer', background: selected?.id===b.id ? 'rgba(201,168,76,0.06)' : 'transparent', transition:'background 0.15s' }}
              onMouseEnter={e => { if(selected?.id!==b.id) e.currentTarget.style.background='#FAFBFE' }}
              onMouseLeave={e => { if(selected?.id!==b.id) e.currentTarget.style.background='transparent' }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'6px' }}>
                <div style={{ fontWeight:700, fontSize:'15px', color:'#0D1B0E' }}>{b.name}</div>
                <div style={{ fontSize:'12px', color:'#aaa' }}>{b.date}</div>
              </div>
              <div style={{ fontSize:'13px', color:'#888', marginBottom:'4px' }}>{b.phone} {b.email && `• ${b.email}`}</div>
              <p style={{ fontSize:'13px', color:'#555', lineHeight:1.6, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', fontFamily:"'Noto Serif Bengali',serif", margin:0 }}>{b.message}</p>
            </div>
          ))}
        </div>

        {selected && (
          <div style={{ background:'#fff', borderRadius:'14px', overflow:'hidden', boxShadow:'0 2px 16px rgba(0,0,0,0.08)', border:'1px solid rgba(0,0,0,0.06)', position:'sticky', top:'20px' }}>
            <div style={{ background:'linear-gradient(135deg,#0D1B0E,#1B3320)', padding:'18px 22px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", color:'#fff', fontSize:'17px' }}>Message Detail</h3>
              <button onClick={() => setSelected(null)} style={{ background:'rgba(255,255,255,0.1)', border:'none', color:'#fff', width:'28px', height:'28px', borderRadius:'50%', cursor:'pointer', fontSize:'14px' }}>✕</button>
            </div>
            <div style={{ padding:'24px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'20px', paddingBottom:'20px', borderBottom:'1px solid rgba(0,0,0,0.07)' }}>
                <div style={{ width:'48px', height:'48px', background:'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:'18px' }}>{selected.name.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'17px', color:'#0D1B0E', fontFamily:"'Noto Serif Bengali',serif" }}>{selected.name}</div>
                  <div style={{ fontSize:'13px', color:'#888' }}>{selected.date}</div>
                </div>
              </div>
              {selected.package && <div style={{ background:'rgba(201,168,76,0.08)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:'8px', padding:'10px 14px', fontSize:'14px', color:'#A07830', marginBottom:'16px', fontWeight:700 }}>📦 {selected.package}</div>}
              <div style={{ background:'#FAFAFA', borderRadius:'10px', padding:'16px', fontSize:'15px', color:'#333', lineHeight:1.8, marginBottom:'20px', fontFamily:"'Noto Serif Bengali',serif" }}>{selected.message}</div>
              <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
                <a href={`tel:${selected.phone}`} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', background:'linear-gradient(135deg,#2E7D32,#1B5E20)', color:'#fff', padding:'11px', borderRadius:'8px', textDecoration:'none', fontSize:'14px', fontWeight:700 }}>📞 Call</a>
                <a href={`https://wa.me/${selected.phone}`} target="_blank" rel="noreferrer" style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', background:'#25D366', color:'#fff', padding:'11px', borderRadius:'8px', textDecoration:'none', fontSize:'14px', fontWeight:700 }}>💬 WhatsApp</a>
                {selected.email && <a href={`mailto:${selected.email}`} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', background:'linear-gradient(135deg,#C9A84C,#A07830)', color:'#fff', padding:'11px', borderRadius:'8px', textDecoration:'none', fontSize:'14px', fontWeight:700 }}>📧 Email</a>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================
   ADMIN SETTINGS
   ============================================================ */
export function AdminSettings() {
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
    localStorage.setItem('admin_password', newPass)
    setPassMsg('✅ Password updated! (Note: Re-login required next time)')
    setNewPass('')
    setTimeout(() => setPassMsg(''), 4000)
  }

  const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid rgba(0,0,0,0.12)', borderRadius:'8px', fontSize:'14px', fontFamily:"'Lato',sans-serif", outline:'none', background:'#fff', transition:'border-color 0.2s' }
  const label = s => ({ display:'block', fontSize:'12px', fontWeight:700, color:'#555', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px', ...s })
  const section = { background:'#fff', borderRadius:'14px', padding:'28px', boxShadow:'0 2px 16px rgba(0,0,0,0.06)', border:'1px solid rgba(0,0,0,0.05)', marginBottom:'22px' }
  const sectionTitle = { fontFamily:"'Playfair Display',serif", fontSize:'18px', color:'#0D1B0E', marginBottom:'20px', paddingBottom:'12px', borderBottom:'1px solid rgba(0,0,0,0.07)' }

  const fields = [
    { key:'agencyName', label:'Agency Name', ph:'Nura Modina Hajj Poribar' },
    { key:'tagline',    label:'Tagline (Bengali)', ph:'বিশ্বস্ত হজ ও উমরাহ সেবা' },
    { key:'registrationNo', label:'Registration No.', ph:'HAJJ-BD-XXXXX' },
    { key:'phone1',   label:'Phone 1', ph:'+880 1X-XXXX-XXXX' },
    { key:'phone2',   label:'Phone 2', ph:'+880 1X-XXXX-XXXX' },
    { key:'whatsapp', label:'WhatsApp Number', ph:'+8801XXXXXXXXX' },
    { key:'email',    label:'Email', ph:'info@nuramodinahajj.com' },
    { key:'address',  label:'Office Address', ph:'Narayanganj, Dhaka, Bangladesh' },
    { key:'facebook',  label:'Facebook URL', ph:'https://facebook.com/...' },
    { key:'instagram', label:'Instagram URL', ph:'https://instagram.com/...' },
    { key:'youtube',   label:'YouTube URL',   ph:'https://youtube.com/...' },
  ]

  const statsFields = [
    { key:'yearsExp',        label:'Years of Experience', ph:'15' },
    { key:'pilgrimsServed',  label:'Pilgrims Served',     ph:'5000' },
    { key:'visaSuccessRate', label:'Visa Success Rate (%)', ph:'100' },
  ]

  return (
    <div style={{ maxWidth:'800px' }}>
      <div style={{ marginBottom:'24px' }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'26px', color:'#0D1B0E' }}>Site Settings</h1>
        <p style={{ color:'#888', fontSize:'14px' }}>Manage agency info, contact details, and stats shown on the website</p>
      </div>

      {/* Agency info */}
      <div style={section}>
        <h2 style={sectionTitle}>Agency Information</h2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
          {fields.map(f => (
            <div key={f.key} style={{ gridColumn: ['agencyName','tagline','address','facebook','instagram','youtube'].includes(f.key) ? '1/-1' : 'auto' }}>
              <label style={label()}>{f.label}</label>
              <input value={settings[f.key] || ''} onChange={e => upd(f.key, e.target.value)} placeholder={f.ph} style={inp}
                onFocus={e => e.target.style.borderColor='#C9A84C'} onBlur={e => e.target.style.borderColor='rgba(0,0,0,0.12)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={section}>
        <h2 style={sectionTitle}>Website Statistics (Hero Section)</h2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'16px' }}>
          {statsFields.map(f => (
            <div key={f.key}>
              <label style={label()}>{f.label}</label>
              <input value={settings[f.key] || ''} onChange={e => upd(f.key, e.target.value)} placeholder={f.ph} style={inp} type="number" min="0"
                onFocus={e => e.target.style.borderColor='#C9A84C'} onBlur={e => e.target.style.borderColor='rgba(0,0,0,0.12)'} />
            </div>
          ))}
        </div>
      </div>

      {/* Save button */}
      <div style={{ display:'flex', gap:'14px', alignItems:'center', marginBottom:'22px' }}>
        <button onClick={saveSettings} style={{ padding:'13px 32px', background:'linear-gradient(135deg,#C9A84C,#A07830)', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato',sans-serif" }}>💾 Save All Settings</button>
        {saved && <span style={{ color:'#2E7D32', fontWeight:700, fontSize:'14px' }}>✅ Settings saved!</span>}
      </div>

      {/* Change password */}
      <div style={section}>
        <h2 style={sectionTitle}>🔐 Change Admin Password</h2>
        <p style={{ fontSize:'14px', color:'#888', marginBottom:'16px' }}>Default password is <code style={{ background:'#f0f0f0', padding:'2px 8px', borderRadius:'4px' }}>admin123</code>. Change it for security.</p>
        <div style={{ display:'flex', gap:'12px', alignItems:'flex-end' }}>
          <div style={{ flex:1 }}>
            <label style={label()}>New Password (min 6 chars)</label>
            <input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="New password..." style={inp}
              onFocus={e => e.target.style.borderColor='#C9A84C'} onBlur={e => e.target.style.borderColor='rgba(0,0,0,0.12)'} />
          </div>
          <button onClick={changePass} style={{ padding:'10px 22px', background:'linear-gradient(135deg,#1B5E20,#2E7D32)', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato',sans-serif", whiteSpace:'nowrap', height:'44px' }}>Update</button>
        </div>
        {passMsg && <div style={{ marginTop:'12px', fontSize:'14px', color: passMsg.includes('✅') ? '#2E7D32' : '#C62828', background: passMsg.includes('✅') ? 'rgba(46,125,50,0.08)' : 'rgba(198,40,40,0.08)', padding:'10px 14px', borderRadius:'8px' }}>{passMsg}</div>}
      </div>

      {/* Danger zone */}
      <div style={{ ...section, border:'1px solid rgba(211,47,47,0.2)', background:'rgba(255,235,235,0.3)' }}>
        <h2 style={{ ...sectionTitle, color:'#C62828', borderBottomColor:'rgba(211,47,47,0.15)' }}>⚠️ Danger Zone</h2>
        <p style={{ fontSize:'14px', color:'#888', marginBottom:'16px' }}>This will clear ALL data (bookings, packages, testimonials, gallery) and restore defaults.</p>
        <button
          onClick={() => {
            if (confirm('Are you sure? This will delete ALL data and restore defaults. This cannot be undone.')) {
              ['hajj_packages','umrah_packages','testimonials','gallery','bookings','site_settings'].forEach(k => localStorage.removeItem(k))
              window.location.reload()
            }
          }}
          style={{ padding:'11px 22px', background:'rgba(211,47,47,0.1)', border:'1.5px solid rgba(211,47,47,0.3)', color:'#C62828', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer', fontFamily:"'Lato',sans-serif" }}
        >🗑 Reset All Data to Defaults</button>
      </div>
    </div>
  )
}

export default ManageGallery
