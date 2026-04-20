// ============ ABOUT PAGE ============
import { useNavigate } from 'react-router-dom'
import { PageHero, QuranBanner, BtnPrimary, Divider, SectionBadge } from '../components/UI'
import { store } from '../data/store'

export default function About() {
  const navigate = useNavigate()
  const s = store.getSettings()
  return (
    <>
      <PageHero badge="About Us" title="আমাদের সম্পর্কে" subtitle="নুরা মদিনা হজ পরিবার — বিশ্বস্ত সঙ্গী" />

      <section style={{ padding: '80px 24px', background: '#FDF8EE' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          {/* Illustration side */}
          <div style={{ position: 'relative' }}>
            <div style={{ background: 'linear-gradient(135deg,#1B5E20,#0D1B0E)', borderRadius: '16px', padding: '40px', textAlign: 'center', minHeight: '340px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', border: '1px solid rgba(201,168,76,0.2)' }}>
              <div style={{ fontSize: '60px' }}>🕋</div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '18px', color: '#C9A84C' }}>Nura Modina Hajj Poribar</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>নারায়ণগঞ্জ, বাংলাদেশ</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>Reg: {s.registrationNo}</div>
            </div>
            <div style={{ position: 'absolute', bottom: '-18px', right: '-18px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', borderRadius: '12px', padding: '18px 22px', textAlign: 'center', color: '#fff', boxShadow: '0 8px 32px rgba(201,168,76,0.3)' }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '30px', fontWeight: 700 }}>{s.yearsExp}+</div>
              <div style={{ fontSize: '12px', opacity: 0.85 }}>Years of Trust</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <SectionBadge>Our Story</SectionBadge>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,4vw,38px)', color: '#0D1B0E', marginBottom: '4px' }}>বিশ্বাস ও সেবার {s.yearsExp} বছর</h2>
            <Divider align="left" />
            <p style={{ fontSize: '16px', color: '#444', lineHeight: 1.85, marginBottom: '16px' }}>
              নুরা মদিনা হজ পরিবার বাংলাদেশের নারায়ণগঞ্জে প্রতিষ্ঠিত একটি সরকার নিবন্ধিত হজ ও উমরাহ এজেন্সি। গত {s.yearsExp} বছরেরও বেশি সময় ধরে আমরা হাজার হাজার বাংলাদেশি মুসলিমকে পবিত্র হজ ও উমরাহ পালনে সহায়তা করে আসছি।
            </p>
            <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.85, marginBottom: '28px', fontFamily: "'Noto Serif Bengali',serif" }}>
              আমাদের লক্ষ্য একটাই — আপনার পবিত্র যাত্রাকে নিরাপদ, আরামদায়ক ও আধ্যাত্মিকভাবে পরিপূর্ণ করে তোলা। হজ ও উমরাহ শুধু একটি সফর নয়, এটি একটি জীবন পরিবর্তনকারী অভিজ্ঞতা।
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '28px' }}>
              {[
                { icon: '🏛️', t: 'সরকারি নিবন্ধিত', d: 'বাংলাদেশ সরকার অনুমোদিত হজ এজেন্সি' },
                { icon: '🤝', t: 'বিশ্বস্ততা',      d: `${s.pilgrimsServed}+ সন্তুষ্ট হাজীর আস্থার এজেন্সি` },
                { icon: '🌟', t: 'অভিজ্ঞতা',       d: `${s.yearsExp} বছরের দক্ষ টিম ও অভিজ্ঞ গাইড` },
                { icon: '💰', t: 'সর্বোত্তম মূল্য', d: 'সর্বনিম্ন খরচে সর্বোচ্চ সেবা নিশ্চিত' },
              ].map((f, i) => (
                <div key={i} style={{ background: 'rgba(27,94,32,0.05)', border: '1px solid rgba(27,94,32,0.1)', borderRadius: '10px', padding: '16px', display: 'flex', gap: '12px' }}>
                  <span style={{ fontSize: '20px', flexShrink: 0 }}>{f.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: '#0D1B0E', marginBottom: '4px', fontFamily: "'Noto Serif Bengali',serif" }}>{f.t}</div>
                    <div style={{ fontSize: '12px', color: '#5a5a5a', lineHeight: 1.5, fontFamily: "'Noto Serif Bengali',serif" }}>{f.d}</div>
                  </div>
                </div>
              ))}
            </div>
            <BtnPrimary onClick={() => navigate('/contact')}>📞 যোগাযোগ করুন</BtnPrimary>
          </div>
        </div>
      </section>

      <QuranBanner arabic="وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا" translation="And Hajj to the House is a duty mankind owes to Allah, for those who are able." reference="Quran 3:97" compact />

      <section style={{ padding: '70px 24px', background: '#F5F0E8' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(24px,3vw,36px)', color: '#0D1B0E' }}>আমাদের মিশন</h2>
            <Divider />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '22px' }}>
            {[
              { icon: '🎯', t: 'Our Mission', d: 'To provide the most trustworthy, affordable, and spiritually enriching Hajj & Umrah experience to Bangladeshi Muslims.' },
              { icon: '👁️', t: 'Our Vision',  d: 'To be Bangladesh\'s most trusted Hajj & Umrah service provider, known for excellence, reliability, and Islamic values.' },
              { icon: '💎', t: 'Our Values',  d: 'Honesty, Transparency, Islamic ethics, Customer-first approach, and Continuous improvement in every service.' },
            ].map((v, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: '14px', padding: '28px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <div style={{ fontSize: '38px', marginBottom: '14px' }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', color: '#0D1B0E', marginBottom: '12px' }}>{v.t}</h3>
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.75 }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){section > div[style*="grid-template-columns:1fr 1fr"]{grid-template-columns:1fr!important;padding-top:40px;}}`}</style>
    </>
  )
}
