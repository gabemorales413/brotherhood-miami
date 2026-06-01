const fs = require('fs')
const path = require('path')

function write(filePath, content) {
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(filePath, content, 'utf8')
  console.log('✓ ' + filePath)
}

// ── next.config.js ───────────────────────────────────────────────────
write('next.config.js', `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}
module.exports = nextConfig
`)

// ── postcss.config.js ────────────────────────────────────────────────
write('postcss.config.js', `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`)

// ── tailwind.config.js ───────────────────────────────────────────────
write('tailwind.config.js', `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
`)

// ── tsconfig.json ────────────────────────────────────────────────────
write('tsconfig.json', JSON.stringify({
  compilerOptions: {
    lib: ['dom', 'dom.iterable', 'esnext'],
    allowJs: true,
    skipLibCheck: true,
    strict: false,
    noEmit: true,
    esModuleInterop: true,
    module: 'esnext',
    moduleResolution: 'bundler',
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: 'preserve',
    incremental: true,
    paths: { '@/*': ['./src/*'] }
  },
  include: ['next-env.d.ts', '**/*.ts', '**/*.tsx'],
  exclude: ['node_modules']
}, null, 2))

// ── .env.local ───────────────────────────────────────────────────────
write('.env.local', `NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
STRIPE_SECRET_KEY=sk_test_placeholder
`)

// ── globals.css ──────────────────────────────────────────────────────
write('src/styles/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Space+Mono:wght@400;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; overflow-x: hidden; }
body { background: #050508; color: #f0eeea; font-family: 'Cormorant Garamond', serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
::selection { background: rgba(200,151,42,0.25); color: #f0eeea; }
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #0a0a10; }
::-webkit-scrollbar-thumb { background: #c8972a; border-radius: 2px; }

.section-divider { width: 100%; height: 1px; background: linear-gradient(to right, transparent, rgba(200,151,42,0.3), transparent); }
.text-gold { background: linear-gradient(135deg, #c8972a 0%, #e8b84b 50%, #c8972a 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.eyebrow { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase; color: #00e5c8; }
.input-field { background: rgba(12,12,18,0.8); border: 1px solid rgba(200,151,42,0.2); color: #f0eeea; font-family: 'Cormorant Garamond', serif; font-size: 16px; padding: 14px 18px; width: 100%; outline: none; transition: border-color 0.2s; }
.input-field:focus { border-color: rgba(200,151,42,0.6); }
.input-field::placeholder { color: #6a6870; }
.progress-bar { height: 3px; background: rgba(200,151,42,0.15); position: relative; overflow: hidden; }
.progress-fill { position: absolute; inset: 0; background: linear-gradient(to right, #c8972a, #e8b84b); }

@keyframes heroReveal { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
@keyframes scrollPulse { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
@keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
`)

// ── layout.tsx ───────────────────────────────────────────────────────
write('src/app/layout.tsx', `import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Brotherhood Miami — Forged in Community',
  description: 'Brotherhood Miami is a nonprofit forging men of character, purpose, and community in Miami.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
`)

// ── page.tsx (homepage) ──────────────────────────────────────────────
write('src/app/page.tsx', `import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Mission from '@/components/Mission'
import Events from '@/components/Events'
import Donate from '@/components/Donate'
import Testimonials from '@/components/Testimonials'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Mission />
      <Events />
      <Donate />
      <Testimonials />
      <Footer />
    </main>
  )
}
`)

// ── Nav ──────────────────────────────────────────────────────────────
write('src/components/Nav.tsx', `'use client'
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
      <style>{\`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      \`}</style>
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
`)

// ── Hero ─────────────────────────────────────────────────────────────
write('src/components/Hero.tsx', `'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    let W = 0, H = 0
    let mouseX = 0.5, mouseY = 0.5
    const particles: Array<{x:number,y:number,vx:number,vy:number,r:number,alpha:number,color:string}> = []
    const buildings: Array<{x:number,w:number,h:number}> = []

    function setup() {
      W = canvas!.width = canvas!.offsetWidth
      H = canvas!.height = canvas!.offsetHeight
      buildings.length = 0
      particles.length = 0
      const bc = Math.floor(W / 55)
      for (let i = 0; i < bc; i++) {
        buildings.push({ x: (i/bc)*W + Math.random()*30, w: 18+Math.random()*40, h: 60+Math.random()*(H*0.45) })
      }
      const pc = Math.min(150, Math.floor(W/7))
      for (let i = 0; i < pc; i++) {
        particles.push({ x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-0.5)*0.25, vy:-0.08-Math.random()*0.35, r:0.4+Math.random()*1.5, alpha:0.2+Math.random()*0.6, color:Math.random()>0.7?'#00e5c8':Math.random()>0.5?'#c8972a':'#a8aab4' })
      }
    }

    function draw() {
      ctx!.clearRect(0,0,W,H)
      const bg = ctx!.createLinearGradient(0,0,0,H)
      bg.addColorStop(0,'#050508'); bg.addColorStop(0.65,'#080810'); bg.addColorStop(1,'#060408')
      ctx!.fillStyle = bg; ctx!.fillRect(0,0,W,H)
      buildings.forEach(b => {
        ctx!.fillStyle = 'rgba(20,18,28,0.18)'
        ctx!.fillRect(b.x, H-b.h, b.w, b.h)
        for (let wy=H-b.h+8; wy<H-8; wy+=13) {
          for (let wx=b.x+3; wx<b.x+b.w-3; wx+=9) {
            if (Math.random()>0.55) { ctx!.fillStyle='rgba(200,151,42,0.12)'; ctx!.fillRect(wx,wy,3,5) }
          }
        }
      })
      const hg = ctx!.createLinearGradient(0,H*0.58,0,H*0.78)
      hg.addColorStop(0,'transparent'); hg.addColorStop(0.5,'rgba(0,229,200,0.04)'); hg.addColorStop(1,'rgba(200,80,30,0.025)')
      ctx!.fillStyle=hg; ctx!.fillRect(0,H*0.58,W,H*0.42)
      const lg = ctx!.createRadialGradient(W*mouseX,H*mouseY,0,W*mouseX,H*mouseY,320)
      lg.addColorStop(0,'rgba(200,151,42,0.05)'); lg.addColorStop(1,'transparent')
      ctx!.fillStyle=lg; ctx!.fillRect(0,0,W,H)
      particles.forEach(p => {
        p.x+=p.vx+(mouseX-0.5)*0.08; p.y+=p.vy
        if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
        if(p.x<0)p.x=W; if(p.x>W)p.x=0
        ctx!.beginPath(); ctx!.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx!.fillStyle=p.color; ctx!.globalAlpha=p.alpha; ctx!.fill(); ctx!.globalAlpha=1
      })
      animId = requestAnimationFrame(draw)
    }

    const onMouse = (e: MouseEvent) => { mouseX=e.clientX/window.innerWidth; mouseY=e.clientY/window.innerHeight }
    const onResize = () => setup()
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('resize', onResize)
    setup(); draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('mousemove',onMouse); window.removeEventListener('resize',onResize) }
  }, [])

  return (
    <section style={{position:'relative',height:'100vh',minHeight:'600px',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
      <canvas ref={canvasRef} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 60%,rgba(200,151,42,0.07) 0%,transparent 60%),linear-gradient(to bottom,rgba(5,5,8,0.25) 0%,rgba(5,5,8,0.05) 40%,rgba(5,5,8,0.9) 100%)',pointerEvents:'none'}}/>
      <div style={{position:'relative',zIndex:10,textAlign:'center',padding:'0 24px',animation:'heroReveal 1.6s cubic-bezier(0.16,1,0.3,1) both'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'12px',marginBottom:'20px'}}>
          <span style={{width:'40px',height:'1px',background:'linear-gradient(to right,transparent,#00e5c8)',display:'block'}}/>
          <span style={{fontFamily:'"Space Mono",monospace',fontSize:'10px',letterSpacing:'0.3em',textTransform:'uppercase',color:'#00e5c8'}}>Miami · Est. 2020</span>
          <span style={{width:'40px',height:'1px',background:'linear-gradient(to left,transparent,#00e5c8)',display:'block'}}/>
        </div>
        <h1 style={{fontFamily:'"Bebas Neue",sans-serif',lineHeight:0.9,margin:0}}>
          <span style={{display:'block',fontSize:'clamp(72px,14vw,158px)',color:'#f0eeea',textShadow:'0 0 80px rgba(200,151,42,0.18)',letterSpacing:'0.04em'}}>BROTHER</span>
          <span style={{display:'block',fontSize:'clamp(72px,14vw,158px)',WebkitTextStroke:'1px rgba(200,151,42,0.55)',color:'transparent',letterSpacing:'0.04em'}}>HOOD</span>
        </h1>
        <p style={{fontFamily:'"Cormorant Garamond",serif',fontStyle:'italic',fontSize:'clamp(16px,2.5vw,22px)',color:'#a8aab4',margin:'24px 0 40px',letterSpacing:'0.04em'}}>Forged in the fire of community. Built to last.</p>
        <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
          <Link href="/donate" style={{background:'#c8972a',color:'#050508',fontFamily:'"Space Mono",monospace',fontSize:'12px',fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',padding:'14px 36px',textDecoration:'none',clipPath:'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)',display:'inline-block'}}>Join the Brotherhood</Link>
          <Link href="/mission" style={{border:'1px solid rgba(200,151,42,0.4)',color:'#f0eeea',fontFamily:'"Space Mono",monospace',fontSize:'12px',letterSpacing:'0.12em',textTransform:'uppercase',padding:'14px 36px',textDecoration:'none',display:'inline-block'}}>Our Mission</Link>
        </div>
      </div>
      <div style={{position:'absolute',bottom:'32px',left:'50%',transform:'translateX(-50%)',textAlign:'center',zIndex:10}}>
        <span style={{fontFamily:'"Space Mono",monospace',fontSize:'9px',letterSpacing:'0.3em',color:'#6a6870',textTransform:'uppercase'}}>Scroll</span>
        <div style={{width:'1px',height:'48px',background:'linear-gradient(to bottom,#c8972a,transparent)',margin:'8px auto 0',animation:'scrollPulse 2s ease-in-out infinite'}}/>
      </div>
    </section>
  )
}
`)

// ── Stats ────────────────────────────────────────────────────────────
write('src/components/Stats.tsx', `'use client'
import { useEffect, useRef, useState } from 'react'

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

const stats = [
  { value: 847, suffix: '+', label: 'Brothers Strong' },
  { value: 3200, suffix: '+', label: 'Lives Impacted' },
  { value: 124, suffix: '', label: 'Events Hosted' },
  { value: 12, suffix: '', label: 'Communities Served' },
]

export default function Stats() {
  return (
    <div style={{ background: '#0a0a10', borderTop: '1px solid rgba(200,151,42,0.15)', borderBottom: '1px solid rgba(200,151,42,0.15)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '40px 24px', borderRight: i < stats.length-1 ? '1px solid rgba(200,151,42,0.1)' : 'none' }}>
            <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '56px', color: '#c8972a', lineHeight: 1, textShadow: '0 0 30px rgba(200,151,42,0.25)' }}>
              <Counter target={s.value} suffix={s.suffix} />
            </div>
            <div style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', marginTop: '8px' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
`)

// ── Mission ──────────────────────────────────────────────────────────
write('src/components/Mission.tsx', `import Link from 'next/link'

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
`)

// ── Events ───────────────────────────────────────────────────────────
write('src/components/Events.tsx', `import Link from 'next/link'

const events = [
  { date:'14', month:'JUN', tag:'Leadership Summit', title:'BROTHERHOOD FORGE', desc:'An intensive day of brotherhood, workshops, and real talk about leading with purpose in Miami.', location:'Wynwood', time:'9AM–6PM', color:'#0a0a14' },
  { date:'22', month:'JUN', tag:'Community Service', title:'GIVE BACK DAY', desc:'Rolling through Overtown and Liberty City with food, supplies, and men who care.', location:'Liberty City', time:'8AM–2PM', color:'#080a08' },
  { date:'4',  month:'JUL', tag:'Annual Gala',       title:'BROTHERHOOD GALA', desc:'Our flagship celebration honoring the men who showed up, suited up, and never gave up.', location:'Brickell', time:'7PM–Midnight', color:'#0a0808' },
]

export default function Events() {
  return (
    <section style={{ padding: '80px 24px', background: '#0a0a10' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>What&apos;s Next</span>
          <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(36px,5vw,64px)', color: '#f0eeea' }}>UPCOMING EVENTS</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {events.map((e, i) => (
            <div key={i} style={{ background: 'rgba(12,12,18,0.85)', border: '1px solid rgba(200,151,42,0.12)', overflow: 'hidden', transition: 'all 0.3s', cursor: 'default' }}
              onMouseEnter={el => { el.currentTarget.style.borderColor='rgba(200,151,42,0.45)'; el.currentTarget.style.transform='translateY(-6px)' }}
              onMouseLeave={el => { el.currentTarget.style.borderColor='rgba(200,151,42,0.12)'; el.currentTarget.style.transform='translateY(0)' }}>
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
                <Link href="/events" style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#c8972a', textDecoration: 'none' }}>Register →</Link>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/events" style={{ border: '1px solid rgba(200,151,42,0.3)', color: '#a8aab4', fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '12px 32px', textDecoration: 'none', display: 'inline-block', transition: 'all 0.2s' }}>View All Events</Link>
        </div>
      </div>
    </section>
  )
}
`)

// ── Donate ───────────────────────────────────────────────────────────
write('src/components/Donate.tsx', `'use client'
import { useState } from 'react'
import Link from 'next/link'

const AMOUNTS = [25, 50, 100, 250, 500]

export default function Donate() {
  const [selected, setSelected] = useState(50)
  const [custom, setCustom] = useState('')
  const [freq, setFreq] = useState<'once'|'monthly'>('once')
  const amt = custom ? parseFloat(custom) : selected

  return (
    <section id="donate" style={{ padding: '100px 24px', background: '#050508', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '700px', background: 'radial-gradient(circle,rgba(200,151,42,0.07) 0%,transparent 70%)', pointerEvents: 'none' }}/>
      <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Fuel the Mission</span>
        <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(40px,6vw,84px)', color: '#f0eeea', lineHeight: 0.95, marginBottom: '16px' }}>
          INVEST IN <span className="text-gold">BROTHERHOOD</span>
        </h2>
        <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '18px', lineHeight: 1.75, marginBottom: '40px' }}>Your contribution changes trajectories, restores dignity, and builds the Miami our children deserve.</p>

        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.5)', marginBottom: '10px' }}>
            <span>$31,200 raised</span><span>Goal: $50,000</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '62%' }}/>
          </div>
          <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', color: '#c8972a', marginTop: '6px', textAlign: 'right' }}>62% of goal reached</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          {(['once','monthly'] as const).map(f => (
            <button key={f} onClick={() => setFreq(f)} style={{ padding: '10px 28px', fontFamily: '"Space Mono",monospace', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', background: freq===f ? 'rgba(200,151,42,0.12)' : 'transparent', color: freq===f ? '#c8972a' : 'rgba(168,170,180,0.5)', border: \`1px solid \${freq===f ? '#c8972a' : 'rgba(200,151,42,0.25)'}\`, transition: 'all 0.2s' }}>
              {f === 'once' ? 'One-Time' : 'Monthly'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
          {AMOUNTS.map(a => (
            <button key={a} onClick={() => { setSelected(a); setCustom('') }} style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', padding: '10px 20px', minWidth: '76px', cursor: 'pointer', background: selected===a && !custom ? '#c8972a' : 'transparent', color: selected===a && !custom ? '#050508' : '#f0eeea', border: \`1px solid \${selected===a && !custom ? '#c8972a' : 'rgba(200,151,42,0.3)'}\`, transition: 'all 0.2s' }}>\${a}</button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(200,151,42,0.25)', maxWidth: '260px', margin: '0 auto 32px' }}>
          <span style={{ padding: '12px 16px', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#c8972a', background: 'rgba(200,151,42,0.08)', borderRight: '1px solid rgba(200,151,42,0.2)' }}>$</span>
          <input type="number" min="1" placeholder="Custom amount" value={custom} onChange={e => { setCustom(e.target.value); setSelected(0) }} style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontFamily: '"Bebas Neue",sans-serif', fontSize: '22px', color: '#f0eeea', padding: '12px 16px', textAlign: 'center', width: '100%' }}/>
        </div>

        <Link href="/donate" style={{ display: 'block', maxWidth: '320px', margin: '0 auto', background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', textDecoration: 'none', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)', textAlign: 'center' }}>
          Donate \${amt || '—'}{freq === 'monthly' ? '/mo' : ''}
        </Link>
        <p style={{ fontFamily: '"Space Mono",monospace', fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(168,170,180,0.3)', textTransform: 'uppercase', marginTop: '16px' }}>🔒 Secured by Stripe · Tax-deductible · 100% to the mission</p>
      </div>
    </section>
  )
}
`)

// ── Testimonials ─────────────────────────────────────────────────────
write('src/components/Testimonials.tsx', `const testimonials = [
  { initials:'DM', name:'DAVID M.', role:'Member since 2021 · Coral Gables', quote:'Before Brotherhood Miami, I was drifting. These men didn\'t just give me a program — they gave me purpose. My son sees a different father now.' },
  { initials:'JR', name:'JAMES R.', role:'Volunteer Leader · Hialeah', quote:'I came to one event skeptical. I left changed. The accountability, the realness, the love these men have for each other — it\'s rare. It\'s real.' },
  { initials:'MT', name:'MARCO T.', role:'Youth Mentor · Overtown', quote:'This isn\'t a nonprofit — it\'s a family. They showed up for me when no one else did. That\'s Brotherhood Miami. That\'s what they do.' },
  { initials:'LC', name:'LAURA C.', role:'Family Supporter · Miami Lakes', quote:'Watching my husband transform through this brotherhood has been everything. Men need men. Brotherhood Miami is proof that it works.' },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Real Words</span>
          <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(36px,5vw,64px)', color: '#f0eeea' }}>BROTHERS SPEAK</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.1)', padding: '32px', position: 'relative', transition: 'border-color 0.3s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor='rgba(200,151,42,0.35)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor='rgba(200,151,42,0.1)')}>
              <span style={{ position: 'absolute', top: '12px', right: '20px', fontFamily: '"Cormorant Garamond",serif', fontSize: '80px', lineHeight: 1, color: 'rgba(200,151,42,0.1)', pointerEvents: 'none' }}>&ldquo;</span>
              <div style={{ color: '#c8972a', fontSize: '12px', letterSpacing: '2px', marginBottom: '16px' }}>★★★★★</div>
              <blockquote style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', fontSize: '16px', lineHeight: 1.75, color: '#a8aab4', marginBottom: '24px' }}>&ldquo;{t.quote}&rdquo;</blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(200,151,42,0.3)', background: 'rgba(200,151,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Bebas Neue",sans-serif', fontSize: '16px', color: '#c8972a', flexShrink: 0 }}>{t.initials}</div>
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

// ── Footer ───────────────────────────────────────────────────────────
write('src/components/Footer.tsx', `import Link from 'next/link'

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
`)

// ── Mission page ──────────────────────────────────────────────────────
write('src/app/mission/page.tsx', `import Nav from '@/components/Nav'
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
`)

// ── Volunteer page ────────────────────────────────────────────────────
write('src/app/volunteer/page.tsx', `'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function VolunteerPage() {
  const [status, setStatus] = useState<'idle'|'success'>('idle')
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setStatus('success') }
  return (
    <main>
      <Nav />
      <section style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <span className="eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Get Involved</span>
        <h1 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 'clamp(48px,8vw,96px)', color: '#f0eeea', marginBottom: '16px' }}>SERVE YOUR <span className="text-gold">CITY</span></h1>
        <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '20px', maxWidth: '500px', margin: '0 auto' }}>Volunteering with Brotherhood Miami isn&apos;t charity — it&apos;s covenant.</p>
      </section>
      <section style={{ padding: '0 24px 100px', maxWidth: '600px', margin: '0 auto' }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '60px' }}>
            <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '80px', color: '#c8972a', marginBottom: '16px' }}>✦</div>
            <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '48px', color: '#f0eeea', marginBottom: '12px' }}>APPLICATION RECEIVED</h2>
            <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: '#a8aab4', fontSize: '18px' }}>We&apos;ll be in touch within 48 hours. Welcome, brother.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: 'rgba(12,12,18,0.7)', border: '1px solid rgba(200,151,42,0.15)', padding: '48px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: '40px', color: '#f0eeea', marginBottom: '4px' }}>APPLY NOW</h2>
            <p style={{ fontFamily: '"Cormorant Garamond",serif', fontStyle: 'italic', color: 'rgba(168,170,180,0.7)', marginBottom: '8px' }}>We&apos;ll get back to you within 48 hours.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>First Name *</label><input required className="input-field" placeholder="Marcus" /></div>
              <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Last Name *</label><input required className="input-field" placeholder="Williams" /></div>
            </div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Email *</label><input type="email" required className="input-field" placeholder="you@email.com" /></div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Area of Interest</label>
              <select className="input-field" style={{ background: 'rgba(12,12,18,0.8)', color: '#f0eeea' }}>
                <option value="">Select a role...</option>
                <option>Mentorship</option><option>Event Operations</option><option>Media & Content</option><option>Community Outreach</option>
              </select>
            </div>
            <div><label style={{ fontFamily: '"Space Mono",monospace', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,170,180,0.6)', display: 'block', marginBottom: '8px' }}>Why do you want to volunteer?</label><textarea rows={4} className="input-field" placeholder="Tell us what drives you..." style={{ resize: 'none' }}/></div>
            <button type="submit" style={{ background: '#c8972a', color: '#050508', fontFamily: '"Space Mono",monospace', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '16px', border: 'none', cursor: 'pointer', clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)' }}>Submit Application</button>
          </form>
        )}
      </section>
      <Footer />
    </main>
  )
}
`)

// ── Contact page ──────────────────────────────────────────────────────
write('src/app/contact/page.tsx', `'use client'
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
`)

// ── Donate page ───────────────────────────────────────────────────────
write('src/app/donate/page.tsx', `import Nav from '@/components/Nav'
import Donate from '@/components/Donate'
import Footer from '@/components/Footer'

export default function DonatePage() {
  return (
    <main>
      <Nav />
      <div style={{ paddingTop: '80px' }}>
        <Donate />
      </div>
      <Footer />
    </main>
  )
}
`)

// ── Events page ───────────────────────────────────────────────────────
write('src/app/events/page.tsx', `import Nav from '@/components/Nav'
import Events from '@/components/Events'
import Footer from '@/components/Footer'

export default function EventsPage() {
  return (
    <main>
      <Nav />
      <div style={{ paddingTop: '80px' }}>
        <Events />
      </div>
      <Footer />
    </main>
  )
}
`)

console.log('\n✅ ALL FILES CREATED SUCCESSFULLY!')
console.log('Now run: npm run dev')
