import { useState } from 'react'
import { PageHero } from '../components/UI'
import { store } from '../data/store'

export default function Gallery() {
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
                borderRadius: '12px', overflow: 'hidden',
                aspectRatio: g.large ? '2/1' : '4/3',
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
                <span style={{ fontSize: '11px', color: '#C9A84C', opacity: 0.7, background: 'rgba(201,168,76,0.1)', padding: '3px 10px', borderRadius: '10px' }}>{g.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:600px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr 1fr!important;} div[style*="gridColumn:span 2"]{grid-column:span 2!important;}}`}</style>
    </>
  )
}
