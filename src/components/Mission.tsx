'use client'
import Link from 'next/link'

const pillars = [
  { icon: 'I', title: 'Integrity', body: 'Radical honesty and principled action in everything we do.' },
  { icon: 'A', title: 'Accountability', body: 'We challenge each other to rise and stand together in hard seasons.' },
  { icon: 'E', title: 'Empowerment', body: 'Lifting every brother to his highest potential through mentorship.' },
  { icon: 'S', title: 'Service', body: 'We roll up our sleeves and show up wherever Miami needs us.' },
]

export default function Mission() {
  return (
    <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '64px', alignItems: 'center', marginBottom: '80px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <span className="eyebrow">Our Purpose</span>
            <span style={{ flex: 1, height: '1px', background: 'linear-gradient(to right,#00e5c8,transparent)' }}/>
          </div>
          <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(40px,5vw,72px)', color: '#f0eeea', lineHeight: 0.95, marginBottom: '24px' }}>
            BUILT ON <span className="text-gold">BROTHERHOOD</span> & PURPOSE
          </h2>
          <p style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '18px', lineHeight: 1.75, color: '#a8aab4', marginBottom: '16px' }}>Brotherhood Miami is more than an organization — it&apos;s a covenant between men who refuse to walk alone. We build each other up, hold each other accountable, and forge a future worth living.</p>
          <p style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '18px', lineHeight: 1.75, color: 'rgba(168,170,180,0.7)', marginBottom: '32px' }}>In a city that never sleeps, we are the steady hand, the open door, and the voice that says: <em>you belong here.</em></p>
          <Link href="/mission" style={{ background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 36px', textDecoration: 'none', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)', display: 'inline-block' }}>Read Our Mission</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {pillars.map((p) => (
            <div key={p.title} style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.15)', padding: '28px', backdropFilter: 'blur(16px)', transition: 'border-color 0.3s', cursor: 'default' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor='rgba(200,151,42,0.4)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor='rgba(200,151,42,0.15)')}>
              <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '40px', color: '#c8972a', marginBottom: '12px', textShadow: '0 0 20px rgba(200,151,42,0.3)' }}>{p.icon}</div>
              <h3 style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f0eeea', marginBottom: '8px' }}>{p.title}</h3>
              <p style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '14px', color: 'rgba(168,170,180,0.7)', lineHeight: 1.6 }}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="section-divider"/>
    </section>
  )
}
