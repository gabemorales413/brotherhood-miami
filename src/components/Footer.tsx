import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#050508', borderTop: '1px solid rgba(200,151,42,0.12)', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '48px', marginBottom: '48px' }}>
          <div>
            <span style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '28px', color: '#c8972a', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>Brotherhood Miami</span>
            <p style={{ fontFamily: '"Cormorant Garamond",serif', color: 'rgba(168,170,180,0.6)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>Forging men of character, purpose, and unbreakable community in the heart of Miami since 2020.</p>
            <Link href="/donate" style={{ fontFamily: '"Space Mono",monospace', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#c8972a', color: '#050508', padding: '10px 20px', textDecoration: 'none', display: 'inline-block' }}>Donate Now</Link>
          </div>
          {[
            { title: 'Organization', links: [{ href:'/mission',label:'Mission' },{ href:'/about',label:'About Us' },{ href:'/community',label:'Community' }] },
            { title: 'Get Involved', links: [{ href:'/volunteer',label:'Volunteer' },{ href:'/donate',label:'Donate' },{ href:'/events',label:'Events' }] },
            { title: 'Connect',      links: [{ href:'/contact',label:'Contact Us' },{ href:'https://instagram.com/brotherhoodmiamii',label:'@brotherhoodmiamii' }] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(200,151,42,0.7)', marginBottom: '20px' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {col.links.map(l => (
                  <li key={l.href} style={{ marginBottom: '10px' }}>
                    <Link href={l.href} style={{ fontFamily: '"Cormorant Garamond",serif', color: 'rgba(168,170,180,0.6)', textDecoration: 'none', fontSize: '15px' }}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(200,151,42,0.1)', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(168,170,180,0.3)', textTransform: 'uppercase' }}>© {new Date().getFullYear()} Brotherhood Miami. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[{ href:'https://instagram.com/brotherhoodmiamii',label:'Instagram'},{ href:'/donate',label:'Donate'}].map(l => (
              <Link key={l.label} href={l.href} style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid rgba(200,151,42,0.2)', padding: '6px 14px', color: 'rgba(168,170,180,0.6)', textDecoration: 'none' }}>{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
