'use client'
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
