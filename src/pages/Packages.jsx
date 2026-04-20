import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHero, QuranBanner, BtnPrimary, PackageCard } from '../components/UI'
import { store } from '../data/store'

export default function Packages() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('hajj')

  const hajjPkgs  = store.getHajjPackages().filter(p => p.active)
  const umrahPkgs = store.getUmrahPackages().filter(p => p.active)
  const list = tab === 'hajj' ? hajjPkgs : umrahPkgs

  return (
    <>
      <PageHero badge="Our Packages" title="Hajj & Umrah Packages 2026" subtitle="আপনার বাজেট ও চাহিদা অনুযায়ী প্যাকেজ বেছে নিন" />

      <QuranBanner
        arabic="وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا"
        translation="And Hajj to the House is a duty mankind owes to Allah, for those who are able."
        reference="Quran 3:97" compact
      />

      <section style={{ padding: '70px 24px', background: 'linear-gradient(180deg,#F0EAD6 0%,#FDF8EE 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '48px', flexWrap: 'wrap' }}>
            {[{ k: 'hajj', l: '🕋 Hajj Packages' }, { k: 'umrah', l: '🌙 Umrah Packages' }].map(t => (
              <button key={t.k} onClick={() => setTab(t.k)} style={{
                padding: '10px 30px', borderRadius: '30px', border: '2px solid',
                borderColor: tab === t.k ? '#1B5E20' : 'rgba(27,94,32,0.3)',
                background: tab === t.k ? '#1B5E20' : '#fff',
                color: tab === t.k ? '#fff' : '#1B5E20',
                fontWeight: 700, fontSize: '14px', cursor: 'pointer',
                fontFamily: "'Lato',sans-serif", letterSpacing: '0.5px', transition: 'all 0.3s',
              }}>{t.l}</button>
            ))}
          </div>

          {/* Package cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: '24px' }}>
            {list.map(pkg => <PackageCard key={pkg.id} pkg={pkg} onBook={() => navigate('/contact')} />)}
          </div>

          {/* Custom package CTA */}
          <div style={{ background: '#fff', borderRadius: '16px', padding: '36px', marginTop: '44px', border: '1px solid rgba(201,168,76,0.2)', textAlign: 'center' }}>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', color: '#0D1B0E', marginBottom: '12px' }}>Custom Package দরকার?</h3>
            <p style={{ color: '#555', marginBottom: '24px', fontFamily: "'Noto Serif Bengali',serif", fontSize: '15px', lineHeight: 1.8 }}>
              আমরা আপনার চাহিদা ও বাজেট অনুযায়ী কাস্টম প্যাকেজ তৈরি করে দিই। আজই যোগাযোগ করুন।
            </p>
            <BtnPrimary onClick={() => navigate('/contact')}>📞 যোগাযোগ করুন</BtnPrimary>
          </div>
        </div>
      </section>
    </>
  )
}
