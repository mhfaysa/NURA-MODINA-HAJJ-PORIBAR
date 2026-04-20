import { useState } from 'react'
import { PageHero, Divider } from '../components/UI'
import { store } from '../data/store'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', package: '', message: '' })
  const [sent, setSent] = useState(false)
  const s = store.getSettings()

  const inp = {
    width: '100%', padding: '12px 16px',
    border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px',
    fontSize: '15px', fontFamily: "'Lato',sans-serif",
    outline: 'none', background: '#fff', color: '#1a1a1a',
    transition: 'border-color 0.2s',
  }

  const handleSubmit = e => {
    e.preventDefault()
    const bookings = store.getBookings()
    store.setBookings([...bookings, {
      id: 'b' + Date.now(),
      ...form,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
    }])
    setSent(true)
    setForm({ name: '', phone: '', email: '', package: '', message: '' })
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <>
      <PageHero badge="Contact Us" title="যোগাযোগ করুন" subtitle="আমরা আপনার সেবায় সর্বদা প্রস্তুত" />

      <section style={{ padding: '70px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>

          {/* ── Contact Info ── */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '28px', color: '#0D1B0E', marginBottom: '6px' }}>Get in Touch</h2>
            <Divider align="left" />
            <p style={{ color: '#555', fontSize: '15px', marginBottom: '32px', fontFamily: "'Noto Serif Bengali',serif", lineHeight: 1.85 }}>
              হজ বা উমরাহ সম্পর্কে যেকোনো তথ্য জানতে বা বুকিং করতে আমাদের সাথে যোগাযোগ করুন।
            </p>

            {[
              { icon: '📍', title: 'Office Address', value: s.address },
              { icon: '📞', title: 'Phone Numbers',  value: `${s.phone1}\n${s.phone2}` },
              { icon: '📧', title: 'Email Address',  value: s.email },
              { icon: '🕐', title: 'Office Hours',   value: 'Sat–Thu: 9:00 AM – 8:00 PM\nFriday: 2:00 PM – 8:00 PM' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '22px' }}>
                <div style={{ width: '46px', height: '46px', background: 'rgba(27,94,32,0.08)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0, border: '1px solid rgba(27,94,32,0.12)' }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#0D1B0E', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ fontSize: '14px', color: '#5a5a5a', whiteSpace: 'pre-line', lineHeight: 1.7 }}>{c.value}</div>
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#25D366', color: '#fff', padding: '13px 26px', borderRadius: '8px', fontSize: '15px', fontWeight: 700, textDecoration: 'none', fontFamily: "'Lato',sans-serif", marginTop: '6px' }}
            >💬 WhatsApp-এ বার্তা পাঠান</a>

            {/* Map placeholder */}
            <div
              onClick={() => window.open('https://maps.google.com/?q=Narayanganj+Bangladesh')}
              style={{ marginTop: '24px', background: 'linear-gradient(135deg,#1B3320,#0D1B0E)', borderRadius: '12px', height: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '1px solid rgba(201,168,76,0.2)', gap: '8px', transition: 'border-color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'}
            >
              <span style={{ fontSize: '30px' }}>🗺️</span>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>Narayanganj, Dhaka, Bangladesh</span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>Click to open in Google Maps</span>
            </div>
          </div>

          {/* ── Booking Form ── */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '36px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: '#0D1B0E', marginBottom: '24px' }}>Booking Inquiry Form</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Full Name *</label>
                  <input required placeholder="আপনার নাম" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inp}
                    onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Phone *</label>
                  <input required type="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inp}
                    onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Email Address</label>
                <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inp}
                  onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Interested Package</label>
                <select value={form.package} onChange={e => setForm({ ...form, package: e.target.value })} style={{ ...inp, cursor: 'pointer' }}>
                  <option value="">প্যাকেজ বেছে নিন</option>
                  <option>Hajj – Economy (৳3,80,000)</option>
                  <option>Hajj – Premium (৳5,50,000)</option>
                  <option>Hajj – VIP (৳8,00,000)</option>
                  <option>Umrah – Economy (৳80,000)</option>
                  <option>Umrah – Premium (৳1,20,000)</option>
                  <option>Umrah – Family (৳1,80,000)</option>
                  <option>Custom Package</option>
                </select>
              </div>
              <div style={{ marginBottom: '22px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Message / প্রশ্ন</label>
                <textarea placeholder="আপনার বার্তা বা প্রশ্ন লিখুন..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...inp, minHeight: '110px', resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
              </div>
              <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', padding: '15px', borderRadius: '8px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>
                📨 Submit Inquiry
              </button>
              {sent && (
                <div style={{ background: 'rgba(46,125,50,0.1)', border: '1px solid rgba(46,125,50,0.3)', color: '#2E7D32', padding: '13px 18px', borderRadius: '8px', fontSize: '14px', marginTop: '14px', fontFamily: "'Noto Serif Bengali',serif" }}>
                  ✅ ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){
          section > div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important;}
          div[style*="gridTemplateColumns:'1fr 1fr'"][style*="gap:14px"]{grid-template-columns:1fr!important;}
        }
      `}</style>
    </>
  )
}
