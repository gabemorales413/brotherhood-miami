'use client'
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
            <span>${SITE.donation.raised.toLocaleString()} raised</span>
            <span>Goal: ${SITE.donation.goal.toLocaleString()}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: progress + '%' }} />
          </div>
          <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', color: '#c8972a', marginTop: '6px', textAlign: 'right' }}>{progress}% of goal reached</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          {(['once', 'monthly'] as const).map(f => (
            <button key={f} onClick={() => setFreq(f)} style={{ padding: '10px 28px', fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', background: freq === f ? 'rgba(200,151,42,0.12)' : 'transparent', color: freq === f ? '#c8972a' : 'rgba(168,170,180,0.5)', border: `1px solid ${freq === f ? '#c8972a' : 'rgba(200,151,42,0.25)'}`, transition: 'all 0.2s' }}>
              {f === 'once' ? 'One-Time' : 'Monthly'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
          {AMOUNTS.map(a => (
            <button key={a} onClick={() => { setSelected(a); setCustom('') }} style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', padding: '10px 20px', minWidth: '76px', cursor: 'pointer', background: selected === a && !custom ? '#c8972a' : 'transparent', color: selected === a && !custom ? '#050508' : '#f0eeea', border: `1px solid ${selected === a && !custom ? '#c8972a' : 'rgba(200,151,42,0.3)'}`, transition: 'all 0.2s' }}>
              ${a}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(200,151,42,0.25)', maxWidth: '260px', margin: '0 auto 32px' }}>
          <span style={{ padding: '12px 16px', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#c8972a', background: 'rgba(200,151,42,0.08)', borderRight: '1px solid rgba(200,151,42,0.2)' }}>$</span>
          <input type="number" min="1" placeholder="Custom amount" value={custom} onChange={e => { setCustom(e.target.value); setSelected(0) }} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#f0eeea', padding: '12px 16px', textAlign: 'center', width: '100%' }} />
        </div>
        <Link href="/donate" style={{ display: 'block', maxWidth: '320px', margin: '0 auto', background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', textDecoration: 'none', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)', textAlign: 'center' }}>
          Donate ${amt || '—'}{freq === 'monthly' ? '/mo' : ''}
        </Link>
        <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(168,170,180,0.3)', textTransform: 'uppercase', marginTop: '16px' }}>
          Secured by Stripe · Tax-deductible · 100% to the mission
        </p>
      </div>
    </section>
  )
}
