'use client'
import Link from 'next/link'
import { SITE } from '@/content'

export default function Events() {
  return (
    <section style={{ padding: '80px 24px', background: '#0a0a10' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>What is Next</span>
          <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(36px,5vw,64px)', color: '#f0eeea' }}>UPCOMING EVENTS</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {SITE.events.map((e, i) => (
            <div key={i}
              style={{ background: 'rgba(12,12,18,0.85)', border: '1px solid rgba(200,151,42,0.12)', overflow: 'hidden', transition: 'all 0.3s', cursor: 'default' }}
              onMouseEnter={el => { el.currentTarget.style.borderColor = 'rgba(200,151,42,0.45)'; el.currentTarget.style.transform = 'translateY(-6px)' }}
              onMouseLeave={el => { el.currentTarget.style.borderColor = 'rgba(200,151,42,0.12)'; el.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ height: '160px', background: e.color, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '64px', color: 'rgba(200,151,42,0.25)', letterSpacing: '0.05em' }}>BM</div>
                <div style={{ position: 'absolute', top: '16px', right: '16px', background: '#c8972a', color: '#050508', textAlign: 'center', padding: '8px 12px' }}>
                  <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '28px', lineHeight: 1 }}>{e.date}</div>
                  <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em' }}>{e.month}</div>
                </div>
              </div>
              <div style={{ padding: '24px' }}>
                <span style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00e5c8', display: 'block', marginBottom: '8px' }}>{e.tag}</span>
                <h3 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '26px', color: '#f0eeea', marginBottom: '8px' }}>{e.title}</h3>
                <p style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '14px', color: 'rgba(168,170,180,0.7)', lineHeight: 1.6 }}>{e.desc}</p>
              </div>
              <div style={{ padding: '12px 24px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(200,151,42,0.1)' }}>
                <span style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', color: 'rgba(168,170,180,0.5)' }}>{e.location} · {e.time}</span>
                <Link href="/events" style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#c8972a', textDecoration: 'none' }}>Register</Link>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/events" style={{ border: '1px solid rgba(200,151,42,0.3)', color: '#a8aab4', fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '12px 32px', textDecoration: 'none', display: 'inline-block' }}>
            View All Events
          </Link>
        </div>
      </div>
    </section>
  )
}
