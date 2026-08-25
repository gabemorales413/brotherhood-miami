'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [
    { href: '/mission', label: 'Mission' },
    { href: '/events', label: 'Events' },
    { href: '/volunteer', label: 'Volunteer' },
    { href: '/merch', label: 'Merch' },
    { href: '/contact', label: 'Contact' },
  ]
  return (
    <>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '0 40px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: scrolled ? 'rgba(5,5,8,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid rgba(200,151,42,0.1)' : 'none', transition: 'all 0.4s' }}>
        <Link href="/" style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: '22px', color: '#c8972a', textDecoration: 'none', letterSpacing: '0.12em', textShadow: '0 0 20px rgba(200,151,42,0.4)' }}>Brotherhood Miami</Link>
        <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{ fontFamily: '"Space Mono", monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a8aab4', textDecoration: 'none' }}>{l.label}</Link>
          ))}
          <Link href="/donate" style={{ fontFamily: '"Space Mono", monospace', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: '#c8972a', color: '#050508', padding: '8px 20px', textDecoration: 'none', clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)' }}>Donate</Link>
        </nav>
        <button onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', color: '#c8972a', fontSize: '24px', cursor: 'pointer' }} className="mobile-menu-btn">☰</button>
      </header>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'rgba(5,5,8,0.98)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
          <button onClick={() => setOpen(false)} style={{ position: 'absolute', top: '20px', right: '24px', background: 'none', border: 'none', color: '#c8972a', fontSize: '32px', cursor: 'pointer' }}>✕</button>
          {[...links, { href: '/donate', label: 'Donate' }].map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: '48px', color: '#f0eeea', textDecoration: 'none', letterSpacing: '0.05em' }}>{l.label}</Link>
          ))}
        </div>
      )}
    </>
  )
}
