import { PageHero } from '../components/UI'
import { store } from '../data/store'

export default function Testimonials() {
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
        </div>
      </section>
    </>
  )
}
