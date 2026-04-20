import { useNavigate } from 'react-router-dom'
import { store } from '../data/store'
import { BtnPrimary, BtnOutline, BtnGreen, QuranBanner, PackageCard, Divider } from '../components/UI'

const KaabaIllustration = () => (
  <svg viewBox="0 0 320 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '380px', filter: 'drop-shadow(0 20px 60px rgba(201,168,76,0.25))' }}>
    <ellipse cx="160" cy="305" rx="120" ry="18" fill="#C9A84C" fillOpacity="0.12"/>
    <rect x="80" y="118" width="160" height="175" rx="4" fill="#1a1a1a"/>
    <rect x="80" y="118" width="160" height="175" rx="4" fill="none" stroke="#C9A84C" strokeWidth="2" strokeDasharray="4 8"/>
    <rect x="84" y="122" width="152" height="8" fill="#C9A84C" opacity="0.85"/>
    <rect x="84" y="278" width="152" height="8" fill="#C9A84C" opacity="0.85"/>
    <rect x="84" y="200" width="152" height="2" fill="#C9A84C" opacity="0.35"/>
    <rect x="118" y="210" width="84" height="83" rx="2" fill="#111"/>
    <rect x="118" y="210" width="84" height="83" rx="2" fill="none" stroke="#C9A84C" strokeWidth="1.5"/>
    <rect x="130" y="218" width="60" height="3" fill="#C9A84C" opacity="0.6"/>
    <rect x="130" y="225" width="60" height="3" fill="#C9A84C" opacity="0.4"/>
    <rect x="130" y="232" width="60" height="3" fill="#C9A84C" opacity="0.25"/>
    <text x="160" y="268" textAnchor="middle" fill="#C9A84C" fontSize="13" fontFamily="serif" opacity="0.7">بسم الله</text>
    <rect x="60" y="104" width="200" height="17" rx="3" fill="#C9A84C" opacity="0.9"/>
    <line x1="160" y1="18" x2="160" y2="104" stroke="#C9A84C" strokeWidth="2"/>
    <polygon points="145,18 160,4 175,18" fill="#C9A84C"/>
    {[0,45,90,135,180,225,270,315].map((angle, i) => {
      const x = 160 + 220 * Math.cos((angle * Math.PI) / 180)
      const y = 300 + 220 * 0.22 * Math.sin((angle * Math.PI) / 180)
      if (y > 320 || y < 180) return null
      return <circle key={i} cx={x} cy={y} r="2.5" fill="#C9A84C" opacity={0.15 + (i % 3) * 0.07} />
    })}
    <ellipse cx="160" cy="298" rx="180" ry="9" fill="none" stroke="#C9A84C" strokeWidth="1" strokeDasharray="3 8" opacity="0.18"/>
  </svg>
)

const SERVICES_PREVIEW = [
  { emoji: '📋', title: 'Visa Processing', text: 'সম্পূর্ণ হজ ও উমরাহ ভিসা প্রসেসিং। দ্রুত ও নির্ভরযোগ্য সেবা।' },
  { emoji: '✈️', title: 'Air Ticket',      text: 'Dhaka-Jeddah-Madinah সকল রুটে সেরা মূল্যে এয়ার টিকেট।' },
  { emoji: '🏨', title: 'Hotel Booking',   text: 'মক্কা ও মদিনায় হারামের নিকটবর্তী সেরা হোটেল বুকিং।' },
  { emoji: '🕌', title: 'Guidance Team',   text: 'অভিজ্ঞ বাংলাদেশি গাইড দল। প্রতিটি ধাপে আপনার পাশে।' },
]

export default function Home() {
  const navigate = useNavigate()
  const settings = store.getSettings()
  const hajjPkgs = store.getHajjPackages().filter(p => p.active).slice(0, 3)
  const testimonials = store.getTestimonials().filter(t => t.approved).slice(0, 3)

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,#0D1B0E 0%,#1B3320 40%,#0D2810 70%,#0D1B0E 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C' fill-opacity='0.04'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', padding: 'clamp(100px,14vw,130px) 24px 80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', width: '100%' }}>
          <div>
            <div style={{ fontSize: '18px', color: '#C9A84C', marginBottom: '12px', letterSpacing: '2px' }}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</div>
            <div style={{ display: 'inline-block', background: 'rgba(201,168,76,0.13)', border: '1px solid rgba(201,168,76,0.35)', color: '#C9A84C', padding: '6px 16px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px', fontFamily: "'Lato',sans-serif" }}>
              🕌 Registered Hajj Agency • Bangladesh
            </div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(34px,5vw,58px)', color: '#fff', lineHeight: 1.1, marginBottom: '16px' }}>
              Trusted Hajj &<br /><span style={{ color: '#C9A84C' }}>Umrah Services</span><br />2026
            </h1>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, marginBottom: '12px' }}>
              Your sacred journey to Makkah & Madinah, guided with care and expertise.
            </p>
            <p style={{ fontFamily: "'Noto Serif Bengali',serif", fontSize: '16px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.9, marginBottom: '36px' }}>
              আল্লাহর ঘরে যাওয়ার স্বপ্ন পূরণ করুন আমাদের সাথে।<br />বিশ্বস্ত সেবা, সাশ্রয়ী মূল্য, নিরাপদ যাত্রা।
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <BtnPrimary onClick={() => navigate('/packages')}>📦 Book Now</BtnPrimary>
              <BtnOutline onClick={() => navigate('/contact')}>📞 Contact Us</BtnOutline>
            </div>
            <div style={{ display: 'flex', gap: '36px', flexWrap: 'wrap' }}>
              {[
                { n: `${settings.pilgrimsServed}+`, l: 'Pilgrims Served' },
                { n: `${settings.yearsExp}+`,       l: 'Years Experience' },
                { n: `${settings.visaSuccessRate}%`, l: 'Visa Success' },
              ].map((s, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '28px', fontWeight: 700, color: '#C9A84C' }}>{s.n}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.5px' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <KaabaIllustration />
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.35)', fontSize: '11px', letterSpacing: '2px', textAlign: 'center', animation: 'bounce 2s infinite' }}>
          ↓ SCROLL
        </div>
        <style>{`@keyframes bounce{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(8px)}}`}</style>
        <style>{`@media(max-width:768px){section > div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important;} .hero-visual{order:-1}}`}</style>
      </section>

      {/* ── QURAN ── */}
      <QuranBanner
        arabic="وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ"
        translation="And complete the Hajj and Umrah for Allah."
        reference="Quran 2:196 (Surah Al-Baqarah)"
      />

      {/* ── SERVICES PREVIEW ── */}
      <section style={{ padding: '80px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', color: '#A07830', border: '1px solid rgba(201,168,76,0.3)', padding: '6px 18px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px', fontFamily: "'Lato',sans-serif" }}>Our Services</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,4vw,40px)', color: '#0D1B0E', marginBottom: '16px' }}>Everything for Your Sacred Journey</h2>
            <Divider />
            <p style={{ color: '#5a5a5a', fontSize: '16px', fontFamily: "'Noto Serif Bengali',serif" }}>আমরা আপনার হজ ও উমরাহ যাত্রার প্রতিটি প্রয়োজন পূরণ করি।</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '22px' }}>
            {SERVICES_PREVIEW.map((s, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '16px', padding: '30px 24px', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)'; }}
              >
                <div style={{ width: '70px', height: '70px', background: 'linear-gradient(135deg,rgba(201,168,76,0.12),rgba(201,168,76,0.04))', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px', fontSize: '30px', border: '1px solid rgba(201,168,76,0.2)' }}>{s.emoji}</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#0D1B0E', marginBottom: '10px' }}>{s.title}</div>
                <div style={{ fontSize: '14px', color: '#5a5a5a', lineHeight: 1.7, fontFamily: "'Noto Serif Bengali',serif" }}>{s.text}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '38px' }}>
            <BtnGreen onClick={() => navigate('/services')}>View All Services →</BtnGreen>
          </div>
        </div>
      </section>

      {/* ── HAJJ PACKAGES ── */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg,#F0EAD6 0%,#FDF8EE 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', color: '#A07830', border: '1px solid rgba(201,168,76,0.3)', padding: '6px 18px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px', fontFamily: "'Lato',sans-serif" }}>Popular Packages</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,4vw,40px)', color: '#0D1B0E' }}>Hajj Packages 2026</h2>
            <Divider />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: '24px' }}>
            {hajjPkgs.map(pkg => <PackageCard key={pkg.id} pkg={pkg} onBook={() => navigate('/contact')} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <BtnPrimary onClick={() => navigate('/packages')}>View All Packages Including Umrah →</BtnPrimary>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '80px 24px', background: '#F5F0E8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', color: '#A07830', border: '1px solid rgba(201,168,76,0.3)', padding: '6px 18px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px', fontFamily: "'Lato',sans-serif" }}>Testimonials</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,4vw,40px)', color: '#0D1B0E' }}>হাজিদের অভিজ্ঞতা</h2>
            <Divider />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '22px' }}>
            {testimonials.map(t => (
              <div key={t.id} style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid rgba(201,168,76,0.1)' }}>
                <div style={{ fontSize: '42px', color: '#C9A84C', lineHeight: 1, marginBottom: '14px', fontFamily: 'Georgia,serif', opacity: 0.45 }}>"</div>
                <div style={{ color: '#C9A84C', fontSize: '14px', marginBottom: '12px' }}>{'★'.repeat(t.stars)}</div>
                <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.85, marginBottom: '20px', fontFamily: "'Noto Serif Bengali',serif" }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg,#1B5E20,#2E7D32)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '15px', flexShrink: 0 }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', color: '#0D1B0E', fontFamily: "'Noto Serif Bengali',serif" }}>{t.name}</div>
                    <div style={{ fontSize: '13px', color: '#5a5a5a', fontFamily: "'Noto Serif Bengali',serif" }}>{t.location} • {t.package}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background: 'linear-gradient(135deg,#1B5E20,#0D1B0E)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(22px,4vw,34px)', color: '#fff', marginBottom: '16px' }}>
            আজই আপনার হজ/উমরাহ বুকিং দিন
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16px', marginBottom: '32px', fontFamily: "'Noto Serif Bengali',serif", lineHeight: 1.8 }}>
            আসন সংখ্যা সীমিত। দ্রুত যোগাযোগ করুন এবং আপনার স্বপ্নের যাত্রা নিশ্চিত করুন।
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <BtnPrimary onClick={() => navigate('/contact')}>📞 Call Now</BtnPrimary>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: '#fff',
              border: 'none', padding: '13px 28px', borderRadius: '6px', fontSize: '15px', fontWeight: 700,
              textDecoration: 'none', fontFamily: "'Lato',sans-serif",
            }}>💬 WhatsApp করুন</a>
          </div>
        </div>
      </section>
    </>
  )
}
