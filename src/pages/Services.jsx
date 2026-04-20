// ============ SERVICES ============
import { useNavigate } from 'react-router-dom'
import { PageHero, QuranBanner, Divider } from '../components/UI'
import { store } from '../data/store'

const ALL_SERVICES = [
  { emoji: '📋', title: 'Visa Processing',  text: 'সম্পূর্ণ হজ ও উমরাহ ভিসা প্রসেসিং। দ্রুত ও নির্ভরযোগ্য সেবা সরাসরি সৌদি দূতাবাস থেকে।' },
  { emoji: '✈️', title: 'Air Ticket',       text: 'Dhaka-Jeddah-Madinah সকল রুটে সেরা মূল্যে এয়ার টিকেট। Economy থেকে Business Class পর্যন্ত।' },
  { emoji: '🏨', title: 'Hotel Booking',    text: 'মক্কা ও মদিনায় হারামের নিকটবর্তী সেরা হোটেল বুকিং। ৪-স্টার থেকে ৫-স্টার হোটেল।' },
  { emoji: '🕌', title: 'Guidance Team',    text: 'অভিজ্ঞ বাংলাদেশি গাইড দল। হজ ও উমরাহর প্রতিটি ধাপে আপনার পাশে থাকবে।' },
  { emoji: '🚌', title: 'Transport Service',text: 'বিমানবন্দর থেকে হোটেল, হারাম, মিনা, আরাফাত সব জায়গায় নিরাপদ পরিবহন সেবা।' },
  { emoji: '📱', title: '24/7 Support',     text: 'যেকোনো সমস্যায় ২৪ ঘণ্টা সহায়তা। বাংলায় কথা বলুন, সহজে সমাধান পান।' },
  { emoji: '🍽️', title: 'Catering Service', text: 'হালাল বাংলাদেশি ও আরবি খাবারের ব্যবস্থা। প্রিমিয়াম ও ভিআইপি প্যাকেজে অন্তর্ভুক্ত।' },
  { emoji: '📚', title: 'Pre-Hajj Training',text: 'রওনার আগে বিস্তারিত হজ ট্রেনিং। মানাসিকের নিয়ম-কানুন বাংলায় শেখানো হয়।' },
]

export function Services() {
  const s = store.getSettings()
  return (
    <>
      <PageHero badge="Services" title="Our Services" subtitle="হজ ও উমরাহ সংক্রান্ত সকল সেবা এক ছাদের নিচে" />

      <section style={{ padding: '80px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(24px,4vw,38px)', color: '#0D1B0E' }}>সকল সেবাসমূহ</h2>
            <Divider />
            <p style={{ color: '#5a5a5a', fontFamily: "'Noto Serif Bengali',serif" }}>আমাদের অভিজ্ঞ দল আপনার যাত্রার প্রতিটি দিক পরিচালনা করে।</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '22px' }}>
            {ALL_SERVICES.map((sv, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '16px', padding: '30px 24px', textAlign: 'center', boxShadow: '0 4px 22px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 14px 44px rgba(0,0,0,0.1)'; e.currentTarget.querySelector('.svc-icon').style.background = 'linear-gradient(135deg,#1B5E20,#2E7D32)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 22px rgba(0,0,0,0.06)'; e.currentTarget.querySelector('.svc-icon').style.background = 'linear-gradient(135deg,rgba(201,168,76,0.12),rgba(201,168,76,0.04))'; }}
              >
                <div className="svc-icon" style={{ width: '68px', height: '68px', background: 'linear-gradient(135deg,rgba(201,168,76,0.12),rgba(201,168,76,0.04))', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: '28px', border: '1px solid rgba(201,168,76,0.2)', transition: 'background 0.3s' }}>{sv.emoji}</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '10px' }}>{sv.title}</div>
                <div style={{ fontSize: '14px', color: '#5a5a5a', lineHeight: 1.75, fontFamily: "'Noto Serif Bengali',serif" }}>{sv.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuranBanner arabic="إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ" translation="Indeed, Safa and Marwah are among the symbols of Allah." reference="Quran 2:158" compact />

      <section style={{ padding: '70px 24px', background: '#F5F0E8' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(22px,3vw,34px)', color: '#0D1B0E' }}>কেন আমাদের বেছে নেবেন?</h2>
            <Divider />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '18px' }}>
            {[
              { n: `${s.pilgrimsServed}+`, l: 'Pilgrims Served', e: '🤲' },
              { n: `${s.yearsExp}+`, l: 'Years Experience', e: '⭐' },
              { n: `${s.visaSuccessRate}%`, l: 'Visa Success Rate', e: '✅' },
              { n: '24/7', l: 'Customer Support', e: '📱' },
              { n: '50+', l: 'Expert Staff', e: '👥' },
            ].map((st, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '14px', padding: '26px 20px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>{st.e}</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '30px', fontWeight: 700, color: '#C9A84C' }}>{st.n}</div>
                <div style={{ fontSize: '13px', color: '#666', marginTop: '6px' }}>{st.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// ============ GALLERY ============
export function Gallery() {
  const items = store.getGallery()
  const cats = ['All', ...new Set(items.map(g => g.category))]
  const [cat, setCat] = useState('All')
  const shown = cat === 'All' ? items : items.filter(g => g.category === cat)

  return (
    <>
      <PageHero badge="Gallery" title="Photo Gallery" subtitle="আমাদের হজ ও উমরাহ যাত্রার স্মৃতি" />
      <section style={{ padding: '70px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px', flexWrap: 'wrap' }}>
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{
                padding: '8px 20px', borderRadius: '20px', border: '1.5px solid',
                borderColor: cat === c ? '#1B5E20' : 'rgba(0,0,0,0.12)',
                background: cat === c ? '#1B5E20' : 'transparent',
                color: cat === c ? '#fff' : '#444',
                fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif", transition: 'all 0.25s',
              }}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '14px' }}>
            {shown.map(g => (
              <div key={g.id} style={{
                borderRadius: '12px', overflow: 'hidden', aspectRatio: g.large ? '2/1' : '4/3',
                gridColumn: g.large ? 'span 2' : 'span 1',
                background: 'linear-gradient(135deg,#1B3320,#0D2810)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', border: '1px solid rgba(201,168,76,0.15)', transition: 'all 0.3s', flexDirection: 'column', gap: '10px',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(0,0,0,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <span style={{ fontSize: g.large ? '56px' : '44px' }}>{g.emoji}</span>
                <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', padding: '0 16px', textAlign: 'center' }}>{g.title}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px', background: 'rgba(201,168,76,0.07)', borderRadius: '12px', padding: '28px', border: '1px solid rgba(201,168,76,0.15)' }}>
            <p style={{ fontFamily: "'Noto Serif Bengali',serif", color: '#555', marginBottom: '18px', lineHeight: 1.8 }}>আরও ছবি ও ভিডিও দেখতে আমাদের সোশ্যাল মিডিয়া পেজ ভিজিট করুন।</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {['📘 Facebook', '📸 Instagram', '▶️ YouTube'].map(s => (
                <button key={s} style={{ background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '6px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:600px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr 1fr!important;}}`}</style>
    </>
  )
}

// ============ TESTIMONIALS ============
export function Testimonials() {
  const testimonials = store.getTestimonials().filter(t => t.approved)
  return (
    <>
      <PageHero badge="Testimonials" title="হাজিদের অভিজ্ঞতা" subtitle="আমাদের সেবায় সন্তুষ্ট হাজীদের কথা" />
      <section style={{ padding: '70px 24px', background: '#F5F0E8' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '22px' }}>
            {testimonials.map(t => (
              <div key={t.id} style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid rgba(201,168,76,0.1)' }}>
                <div style={{ fontSize: '40px', color: '#C9A84C', lineHeight: 1, marginBottom: '12px', fontFamily: 'Georgia,serif', opacity: 0.45 }}>"</div>
                <div style={{ color: '#C9A84C', fontSize: '14px', marginBottom: '10px' }}>{'★'.repeat(t.stars)}</div>
                <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.85, marginBottom: '20px', fontFamily: "'Noto Serif Bengali',serif" }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                  <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '15px', flexShrink: 0 }}>{t.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', color: '#0D1B0E', fontFamily: "'Noto Serif Bengali',serif" }}>{t.name}</div>
                    <div style={{ fontSize: '13px', color: '#5a5a5a', fontFamily: "'Noto Serif Bengali',serif" }}>{t.location} • {t.package}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: '#0D1B0E', marginBottom: '12px' }}>আপনার অভিজ্ঞতা শেয়ার করুন</h3>
            <p style={{ color: '#555', marginBottom: '24px', fontFamily: "'Noto Serif Bengali',serif" }}>আমাদের সেবায় হজ বা উমরাহ পালন করেছেন? আপনার মতামত জানান।</p>
          </div>
        </div>
      </section>
    </>
  )
}

// ============ CONTACT ============
export function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', package: '', message: '' })
  const [sent, setSent] = useState(false)
  const s = store.getSettings()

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

  const inp = { width: '100%', padding: '12px 16px', border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: '8px', fontSize: '15px', fontFamily: "'Lato',sans-serif", outline: 'none', transition: 'border 0.2s', background: '#fff', color: '#1a1a1a' }

  return (
    <>
      <PageHero badge="Contact Us" title="যোগাযোগ করুন" subtitle="আমরা আপনার সেবায় সর্বদা প্রস্তুত" />
      <section style={{ padding: '70px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
          {/* Info */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '28px', color: '#0D1B0E', marginBottom: '8px' }}>Get in Touch</h2>
            <Divider align="left" />
            <p style={{ color: '#555', fontSize: '15px', marginBottom: '32px', fontFamily: "'Noto Serif Bengali',serif", lineHeight: 1.8 }}>হজ বা উমরাহ সম্পর্কে যেকোনো তথ্য জানতে বা বুকিং করতে আমাদের সাথে যোগাযোগ করুন।</p>
            {[
              { icon: '📍', title: 'Office Address', value: s.address },
              { icon: '📞', title: 'Phone Numbers', value: `${s.phone1}\n${s.phone2}` },
              { icon: '📧', title: 'Email', value: s.email },
              { icon: '🕐', title: 'Office Hours', value: 'Sat–Thu: 9:00 AM – 8:00 PM\nFriday: 2:00 PM – 8:00 PM' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ width: '46px', height: '46px', background: 'rgba(27,94,32,0.08)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0, border: '1px solid rgba(27,94,32,0.12)' }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#0D1B0E', marginBottom: '4px' }}>{c.title}</div>
                  <div style={{ fontSize: '14px', color: '#5a5a5a', whiteSpace: 'pre-line', lineHeight: 1.7 }}>{c.value}</div>
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#25D366',
              color: '#fff', padding: '13px 26px', borderRadius: '8px', fontSize: '15px', fontWeight: 700,
              textDecoration: 'none', fontFamily: "'Lato',sans-serif", marginTop: '8px',
            }}>💬 WhatsApp-এ বার্তা পাঠান</a>
            <div onClick={() => window.open('https://maps.google.com/?q=Narayanganj+Bangladesh')}
              style={{ marginTop: '24px', background: 'linear-gradient(135deg,#1B3320,#0D1B0E)', borderRadius: '12px', height: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '1px solid rgba(201,168,76,0.2)', gap: '8px', transition: 'all 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'}
            >
              <span style={{ fontSize: '30px' }}>🗺️</span>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '14px' }}>Narayanganj, Dhaka, Bangladesh</span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>Click to open in Google Maps</span>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '36px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: '#0D1B0E', marginBottom: '24px' }}>Booking Inquiry Form</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                {[
                  { label: 'Full Name *', key: 'name', placeholder: 'আপনার নাম', required: true },
                  { label: 'Phone *', key: 'phone', placeholder: '01XXXXXXXXX', required: true },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>{f.label}</label>
                    <input required={f.required} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={inp} onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Email</label>
                <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inp} onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Interested Package</label>
                <select value={form.package} onChange={e => setForm({ ...form, package: e.target.value })} style={{ ...inp, cursor: 'pointer' }}>
                  <option value="">প্যাকেজ বেছে নিন</option>
                  <option>Hajj - Economy (৳3,80,000)</option>
                  <option>Hajj - Premium (৳5,50,000)</option>
                  <option>Hajj - VIP (৳8,00,000)</option>
                  <option>Umrah - Economy (৳80,000)</option>
                  <option>Umrah - Premium (৳1,20,000)</option>
                  <option>Umrah - Family (৳1,80,000)</option>
                  <option>Custom Package</option>
                </select>
              </div>
              <div style={{ marginBottom: '22px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '7px', color: '#0D1B0E' }}>Message</label>
                <textarea placeholder="আপনার বার্তা বা প্রশ্ন..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...inp, minHeight: '110px', resize: 'vertical' }} onFocus={e => e.target.style.borderColor = '#2E7D32'} onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.12)'} />
              </div>
              <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg,#C9A84C,#A07830)', color: '#fff', border: 'none', padding: '15px', borderRadius: '8px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', fontFamily: "'Lato',sans-serif" }}>📨 Submit Inquiry</button>
              {sent && <div style={{ background: 'rgba(46,125,50,0.1)', border: '1px solid rgba(46,125,50,0.3)', color: '#2E7D32', padding: '13px 18px', borderRadius: '8px', fontSize: '14px', marginTop: '14px', fontFamily: "'Noto Serif Bengali',serif" }}>✅ ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।</div>}
            </form>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){section > div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important;} div[style*="grid-template-columns:1fr 1fr"][style*="gap:14px"]{grid-template-columns:1fr!important;}}`}</style>
    </>
  )
}

// ---- named re-exports (React Router needs default exports per file) ----
import { useState } from 'react'

export default Services
