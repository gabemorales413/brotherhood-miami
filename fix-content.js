const fs = require('fs')

// ── CONTENT FILE - Edit this file to change anything on the site ──────
fs.mkdirSync('src', { recursive: true })
fs.writeFileSync('src/content.ts', `// =====================================================================
// BROTHERHOOD MIAMI — CONTENT FILE
// =====================================================================
// Edit ANYTHING in this file to update your website.
// Save the file and your browser will refresh automatically.
// DO NOT change the structure, only change the VALUES in quotes.
// =====================================================================

export const SITE = {

  // ── STATS (the 4 numbers under the hero) ────────────────────────
  stats: [
    { value: 847,  suffix: '+', label: 'Brothers Strong' },
    { value: 3200, suffix: '+', label: 'Lives Impacted' },
    { value: 124,  suffix: '',  label: 'Events Hosted' },
    { value: 12,   suffix: '',  label: 'Communities Served' },
  ],

  // ── DONATION PROGRESS ───────────────────────────────────────────
  donation: {
    raised: 31200,   // How much you have raised so far
    goal:   50000,   // Your fundraising goal
  },

  // ── EVENTS (add, remove, or edit events here) ───────────────────
  events: [
    {
      date:     '14',
      month:    'JUN',
      tag:      'Leadership Summit',
      title:    'BROTHERHOOD FORGE',
      desc:     'An intensive day of brotherhood, workshops, and real talk about leading with purpose in Miami.',
      location: 'Wynwood',
      time:     '9AM - 6PM',
      color:    '#0a0a14',
    },
    {
      date:     '22',
      month:    'JUN',
      tag:      'Community Service',
      title:    'GIVE BACK DAY',
      desc:     'Rolling through Overtown and Liberty City with food, supplies, and men who care.',
      location: 'Liberty City',
      time:     '8AM - 2PM',
      color:    '#080a08',
    },
    {
      date:     '4',
      month:    'JUL',
      tag:      'Annual Gala',
      title:    'BROTHERHOOD GALA',
      desc:     'Our flagship celebration honoring the men who showed up, suited up, and never gave up.',
      location: 'Brickell',
      time:     '7PM - Midnight',
      color:    '#0a0808',
    },
  ],

  // ── TESTIMONIALS ─────────────────────────────────────────────────
  testimonials: [
    {
      initials: 'DM',
      name:     'DAVID M.',
      role:     'Member since 2021 - Coral Gables',
      quote:    'Before Brotherhood Miami, I was drifting. These men gave me purpose. My son sees a different father now.',
    },
    {
      initials: 'JR',
      name:     'JAMES R.',
      role:     'Volunteer Leader - Hialeah',
      quote:    'I came to one event skeptical. I left changed. The accountability and love these men have for each other is real.',
    },
    {
      initials: 'MT',
      name:     'MARCO T.',
      role:     'Youth Mentor - Overtown',
      quote:    'This is not a nonprofit, it is a family. They showed up for me when no one else did. That is Brotherhood Miami.',
    },
    {
      initials: 'LC',
      name:     'LAURA C.',
      role:     'Family Supporter - Miami Lakes',
      quote:    'Watching my husband transform through this brotherhood has been everything. Brotherhood Miami is proof that it works.',
    },
  ],

  // ── MISSION PAGE TEXT ────────────────────────────────────────────
  mission: {
    headline:    'We exist to forge men of unshakeable character, rooted in purpose, committed to community.',
    declaration: 'Brotherhood Miami was born from a simple truth: men in Miami were carrying impossible weight alone. No network. No elder. No brother to call at 2AM. We became that brother. We became that network. And we refuse to stop until no man in our city walks alone.',
  },

  // ── CONTACT INFO ─────────────────────────────────────────────────
  contact: {
    email:     'hello@brotherhoodmiami.org',
    instagram: '@brotherhoodmiamii',
    location:  'Miami, Florida',
  },

}
`)
console.log('Created src/content.ts')

// ── Update Stats component to use content file ───────────────────
fs.writeFileSync('src/components/Stats.tsx', `'use client'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '@/content'

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      const start = performance.now()
      const run = (now: number) => {
        const p = Math.min((now - start) / 2000, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        setVal(Math.round(ease * target))
        if (p < 1) requestAnimationFrame(run)
      }
      requestAnimationFrame(run)
      obs.disconnect()
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{val}{suffix}</span>
}

export default function Stats() {
  return (
    <div style={{ background: '#0a0a10', borderTop: '1px solid rgba(200,151,42,0.15)', borderBottom: '1px solid rgba(200,151,42,0.15)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))' }}>
        {SITE.stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '40px 24px', borderRight: i < SITE.stats.length - 1 ? '1px solid rgba(200,151,42,0.1)' : 'none' }}>
            <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '56px', color: '#c8972a', lineHeight: 1, textShadow: '0 0 30px rgba(200,151,42,0.25)' }}>
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', marginTop: '8px' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
`)
console.log('Updated Stats.tsx')

// ── Update Events component to use content file ──────────────────
fs.writeFileSync('src/components/Events.tsx', `'use client'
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
`)
console.log('Updated Events.tsx')

// ── Update Testimonials to use content file ──────────────────────
fs.writeFileSync('src/components/Testimonials.tsx', `'use client'
import { SITE } from '@/content'

export default function Testimonials() {
  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Real Words</span>
          <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(36px,5vw,64px)', color: '#f0eeea' }}>BROTHERS SPEAK</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {SITE.testimonials.map((t, i) => (
            <div key={i}
              style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.1)', padding: '32px', position: 'relative', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(200,151,42,0.35)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(200,151,42,0.1)' }}
            >
              <div style={{ color: '#c8972a', fontSize: '12px', letterSpacing: '2px', marginBottom: '16px' }}>★★★★★</div>
              <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', fontSize: '16px', lineHeight: 1.75, color: '#a8aab4', marginBottom: '24px' }}>
                {t.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(200,151,42,0.3)', background: 'rgba(200,151,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Bebas Neue",sans-serif', fontSize: '16px', color: '#c8972a', flexShrink: 0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.1em', color: '#f0eeea' }}>{t.name}</div>
                  <div style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: '13px', color: 'rgba(168,170,180,0.5)', marginTop: '2px' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
`)
console.log('Updated Testimonials.tsx')

// ── Update Donate to use content file ───────────────────────────
fs.writeFileSync('src/components/Donate.tsx', `'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SITE } from '@/content'

const AMOUNTS = [25, 50, 100, 250, 500]

export default function Donate() {
  const [selected, setSelected] = useState(50)
  const [custom, setCustom] = useState('')
  const [freq, setFreq] = useState<'once' | 'monthly'>('once')
  const amt = custom ? parseFloat(custom) : selected
  const progress = Math.round((SITE.donation.raised / SITE.donation.goal) * 100)

  return (
    <section id="donate" style={{ padding: '100px 24px', background: '#050508', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '700px', background: 'radial-gradient(circle,rgba(200,151,42,0.07) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Fuel the Mission</span>
        <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(40px,6vw,84px)', color: '#f0eeea', lineHeight: 0.95, marginBottom: '16px' }}>
          INVEST IN <span className="text-gold">BROTHERHOOD</span>
        </h2>
        <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '18px', lineHeight: 1.75, marginBottom: '40px' }}>
          Your contribution changes trajectories, restores dignity, and builds the Miami our children deserve.
        </p>
        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.5)', marginBottom: '10px' }}>
            <span>${"$"}{SITE.donation.raised.toLocaleString()} raised</span>
            <span>Goal: ${"$"}{SITE.donation.goal.toLocaleString()}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: progress + '%' }} />
          </div>
          <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', color: '#c8972a', marginTop: '6px', textAlign: 'right' }}>{progress}% of goal reached</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          {(['once', 'monthly'] as const).map(f => (
            <button key={f} onClick={() => setFreq(f)} style={{ padding: '10px 28px', fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', background: freq === f ? 'rgba(200,151,42,0.12)' : 'transparent', color: freq === f ? '#c8972a' : 'rgba(168,170,180,0.5)', border: \`1px solid \${freq === f ? '#c8972a' : 'rgba(200,151,42,0.25)'}\`, transition: 'all 0.2s' }}>
              {f === 'once' ? 'One-Time' : 'Monthly'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
          {AMOUNTS.map(a => (
            <button key={a} onClick={() => { setSelected(a); setCustom('') }} style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', padding: '10px 20px', minWidth: '76px', cursor: 'pointer', background: selected === a && !custom ? '#c8972a' : 'transparent', color: selected === a && !custom ? '#050508' : '#f0eeea', border: \`1px solid \${selected === a && !custom ? '#c8972a' : 'rgba(200,151,42,0.3)'}\`, transition: 'all 0.2s' }}>
              \${a}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(200,151,42,0.25)', maxWidth: '260px', margin: '0 auto 32px' }}>
          <span style={{ padding: '12px 16px', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#c8972a', background: 'rgba(200,151,42,0.08)', borderRight: '1px solid rgba(200,151,42,0.2)' }}>$</span>
          <input type="number" min="1" placeholder="Custom amount" value={custom} onChange={e => { setCustom(e.target.value); setSelected(0) }} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#f0eeea', padding: '12px 16px', textAlign: 'center', width: '100%' }} />
        </div>
        <Link href="/donate" style={{ display: 'block', maxWidth: '320px', margin: '0 auto', background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', textDecoration: 'none', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)', textAlign: 'center' }}>
          Donate \${amt || '—'}{freq === 'monthly' ? '/mo' : ''}
        </Link>
        <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(168,170,180,0.3)', textTransform: 'uppercase', marginTop: '16px' }}>
          Secured by Stripe · Tax-deductible · 100% to the mission
        </p>
      </div>
    </section>
  )
}
`)
console.log('Updated Donate.tsx')

console.log('\n✅ ALL DONE!')
console.log('\nTo edit your website content, open this ONE file:')
console.log('   src/content.ts')
console.log('\nChange numbers, names, events, quotes — save the file and your site updates instantly.')
