'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function VolunteerPage() {
  const [status, setStatus] = useState<'idle'|'success'>('idle')
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setStatus('success') }
  return (
    <main>
      <Nav />
      <section style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Get Involved</span>
        <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,8vw,96px)', color: '#f0eeea', marginBottom: '16px' }}>SERVE YOUR <span className="text-gold">CITY</span></h1>
        <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '20px', maxWidth: '500px', margin: '0 auto' }}>Volunteering with Brotherhood Miami isn&apos;t charity — it&apos;s covenant.</p>
      </section>
      <section style={{ padding: '0 24px 100px', maxWidth: '600px', margin: '0 auto' }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '60px' }}>
            <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '80px', color: '#c8972a', marginBottom: '16px' }}>✦</div>
            <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '48px', color: '#f0eeea', marginBottom: '12px' }}>APPLICATION RECEIVED</h2>
            <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '18px' }}>We&apos;ll be in touch within 48 hours. Welcome, brother.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.15)', padding: '48px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '40px', color: '#f0eeea', marginBottom: '4px' }}>APPLY NOW</h2>
            <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: 'rgba(168,170,180,0.7)', marginBottom: '8px' }}>We&apos;ll get back to you within 48 hours.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>First Name *</label><input required className="input-field" placeholder="Marcus" /></div>
              <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Last Name *</label><input required className="input-field" placeholder="Williams" /></div>
            </div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Email *</label><input type="email" required className="input-field" placeholder="you@email.com" /></div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Area of Interest</label>
              <select className="input-field" style={{ background: 'rgba(12,12,18,0.8)', color: '#f0eeea' }}>
                <option value="">Select a role...</option>
                <option>Mentorship</option><option>Event Operations</option><option>Media & Content</option><option>Community Outreach</option>
              </select>
            </div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Why do you want to volunteer?</label><textarea rows={4} className="input-field" placeholder="Tell us what drives you..." style={{ resize: 'none' }}/></div>
            <button type="submit" style={{ background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', border: 'none', cursor: 'pointer', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)' }}>Submit Application</button>
          </form>
        )}
      </section>
      <Footer />
    </main>
  )
}
