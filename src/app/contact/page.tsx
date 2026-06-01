'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <main>
      <Nav />
      <section style={{ padding: '120px 24px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Reach Out</span>
          <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,7vw,90px)', color: '#f0eeea' }}>LET&apos;S <span className="text-gold">CONNECT</span></h1>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '60px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {[{ label:'Email', value:'hello@brotherhoodmiami.org'},{ label:'Instagram', value:'@brotherhoodmiamii'},{ label:'Location', value:'Miami, Florida'}].map(item => (
              <div key={item.label} style={{ borderBottom: '1px solid rgba(200,151,42,0.1)', paddingBottom: '24px' }}>
                <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.5)', marginBottom: '6px' }}>{item.label}</div>
                <div style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '20px', color: '#a8aab4' }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.15)', padding: '40px' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '64px', color: '#c8972a', marginBottom: '12px' }}>✦</div>
                <h3 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '36px', color: '#f0eeea', marginBottom: '8px' }}>MESSAGE RECEIVED</h3>
                <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4' }}>We&apos;ll be in touch soon, brother.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Full Name *</label><input required className="input-field" placeholder="Your name"/></div>
                <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Email *</label><input type="email" required className="input-field" placeholder="you@email.com"/></div>
                <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Message *</label><textarea required rows={5} className="input-field" placeholder="Write your message..." style={{ resize:'none' }}/></div>
                <button type="submit" style={{ background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', border: 'none', cursor: 'pointer', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)' }}>Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
