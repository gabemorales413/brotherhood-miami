const fs = require('fs')

const content = `export default function Testimonials() {
  const testimonials = [
    { initials: 'DM', name: 'DAVID M.', role: 'Member since 2021 - Coral Gables', quote: 'Before Brotherhood Miami, I was drifting. These men gave me purpose. My son sees a different father now.' },
    { initials: 'JR', name: 'JAMES R.', role: 'Volunteer Leader - Hialeah', quote: 'I came to one event skeptical. I left changed. The accountability, the love these men have for each other is real.' },
    { initials: 'MT', name: 'MARCO T.', role: 'Youth Mentor - Overtown', quote: 'This is not a nonprofit, it is a family. They showed up for me when no one else did. That is Brotherhood Miami.' },
    { initials: 'LC', name: 'LAURA C.', role: 'Family Supporter - Miami Lakes', quote: 'Watching my husband transform through this brotherhood has been everything. Men need men. Brotherhood Miami is proof.' },
  ]

  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Real Words</span>
          <h2 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 'clamp(36px,5vw,64px)', color: '#f0eeea' }}>
            BROTHERS SPEAK
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.1)', padding: '32px', position: 'relative', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(200,151,42,0.35)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,151,42,0.1)' }}
            >
              <div style={{ color: '#c8972a', fontSize: '12px', letterSpacing: '2px', marginBottom: '16px' }}>
                ★★★★★
              </div>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '16px', lineHeight: 1.75, color: '#a8aab4', marginBottom: '24px' }}>
                {t.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(200,151,42,0.3)', background: 'rgba(200,151,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Bebas Neue", sans-serif', fontSize: '16px', color: '#c8972a', flexShrink: 0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontFamily: '"Space Mono", monospace', fontSize: '11px', letterSpacing: '0.1em', color: '#f0eeea' }}>{t.name}</div>
                  <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '13px', color: 'rgba(168,170,180,0.5)', marginTop: '2px' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
`

fs.mkdirSync('src/components', { recursive: true })
fs.writeFileSync('src/components/Testimonials.tsx', content)
console.log('Fixed Testimonials.tsx successfully!')
