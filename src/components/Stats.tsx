'use client'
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
