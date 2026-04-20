import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { store } from '../data/store'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (store.login(password)) {
        navigate('/admin/dashboard')
      } else {
        setError('Invalid password. Default: admin123')
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0D1B0E 0%, #1B3320 50%, #0D1B0E 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background pattern */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C' fill-opacity='0.04'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '420px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ width: '70px', height: '70px', background: 'linear-gradient(135deg,#C9A84C,#A07830)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 16px', boxShadow: '0 8px 32px rgba(201,168,76,0.3)' }}>🕋</div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '24px', color: '#fff', marginBottom: '6px' }}>Admin Panel</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>Nura Modina Hajj Poribar</p>
        </div>

        {/* Card */}
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '36px' }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', color: '#fff', marginBottom: '24px', textAlign: 'center' }}>Sign In to Dashboard</h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: '8px', letterSpacing: '0.5px' }}>
                ADMIN PASSWORD
              </label>
              <input
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                required
                style={{
                  width: '100%', padding: '13px 16px',
                  background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.15)',
                  borderRadius: '10px', fontSize: '16px', color: '#fff', outline: 'none',
                  fontFamily: "'Lato',sans-serif", transition: 'border-color 0.2s',
                  letterSpacing: '2px',
                }}
                onFocus={e => e.target.style.borderColor = '#C9A84C'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
              />
            </div>

            {error && (
              <div style={{ background: 'rgba(220,53,69,0.15)', border: '1px solid rgba(220,53,69,0.3)', color: '#ff8080', padding: '11px 16px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px' }}>
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '14px',
                background: loading ? 'rgba(201,168,76,0.5)' : 'linear-gradient(135deg,#C9A84C,#A07830)',
                color: '#fff', border: 'none', borderRadius: '10px',
                fontSize: '16px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Lato',sans-serif", transition: 'all 0.3s',
              }}
            >
              {loading ? '⏳ Signing in...' : '🔐 Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <a href="/" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', textDecoration: 'none' }}>← Back to Website</a>
          </div>

          {/* Default creds hint */}
          <div style={{ marginTop: '24px', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '8px', padding: '12px 16px', fontSize: '12px', color: 'rgba(255,255,255,0.45)', textAlign: 'center' }}>
            💡 Default password: <code style={{ color: '#C9A84C', background: 'rgba(201,168,76,0.1)', padding: '2px 8px', borderRadius: '4px' }}>admin123</code>
            <br /><span style={{ fontSize: '11px', marginTop: '4px', display: 'block' }}>Change it in Settings after login</span>
          </div>
        </div>
      </div>
    </div>
  )
}
