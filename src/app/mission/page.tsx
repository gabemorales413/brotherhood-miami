import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function MissionPage() {
  return (
    <main>
      <Nav />
      <section style={{ padding: '120px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%,rgba(200,151,42,0.07) 0%,transparent 60%)', pointerEvents: 'none' }}/>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '20px' }}>Our Purpose</span>
        <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,8vw,100px)', color: '#f0eeea', maxWidth: '900px', margin: '0 auto 24px' }}>THE MISSION OF <span className="text-gold">BROTHERHOOD</span></h1>
        <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '20px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.75 }}>We exist to forge men of unshakeable character, rooted in purpose, committed to community.</p>
      </section>
      <section style={{ padding: '0 24px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.2)', padding: '48px', backdropFilter: 'blur(16px)' }}>
          <p style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '22px', lineHeight: 1.8, color: '#a8aab4', fontStyle: 'italic' }}>&ldquo;Brotherhood Miami was born from a simple truth: men in Miami were carrying impossible weight alone. No network. No elder. No brother to call at 2AM. We became that brother. We became that network. And we refuse to stop until no man in our city walks alone.&rdquo;</p>
          <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(200,151,42,0.7)', marginTop: '24px' }}>— Brotherhood Miami Founding Declaration</div>
        </div>
      </section>
      <section style={{ padding: '0 24px 100px', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
          <Link href="/volunteer" style={{ background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 36px', textDecoration: 'none', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)', display: 'inline-block' }}>Volunteer</Link>
          <Link href="/donate" style={{ border: '1px solid rgba(200,151,42,0.4)', color: '#f0eeea', fontFamily: '"Space Mono",monospace', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 36px', textDecoration: 'none', display: 'inline-block' }}>Donate</Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
