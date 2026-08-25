import Nav from "@/components/Nav"
import Footer from "@/components/Footer"

const products = [
  { name: "BHM Crown Tee", price: "$45", description: "Premium heavyweight tee featuring the Brotherhood Miami crown emblem.", tag: "Best Seller" },
  { name: "Brotherhood Hoodie", price: "$85", description: "Ultra-soft fleece hoodie with embroidered BHM logo.", tag: "New" },
  { name: "BHM Snapback", price: "$40", description: "Structured snapback with gold embroidered crown.", tag: "" },
  { name: "Gold Crown Crewneck", price: "$75", description: "Heavyweight crewneck with full chest BHM graphic. Limited run.", tag: "Limited" },
]

export default function MerchPage() {
  return (
    <main>
      <Nav />
      <section style={{ paddingTop:"100px", paddingBottom:"40px", textAlign:"center" }}>
        <span style={{ fontFamily:"Space Mono,monospace", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:"#00e5c8", display:"block", marginBottom:"16px" }}>Rep the Brotherhood</span>
        <h1 style={{ fontFamily:"Bebas Neue,sans-serif", fontSize:"clamp(48px,8vw,96px)", color:"#f0eeea", marginBottom:"16px" }}>BHM MERCH</h1>
        <p style={{ fontFamily:"Cormorant Garamond,serif", fontStyle:"italic", color:"#a8aab4", fontSize:"18px", maxWidth:"500px", margin:"0 auto 60px" }}>Wear the movement. Every piece carries the weight of Brotherhood Miami.</p>
      </section>
      <section style={{ padding:"0 24px 100px", maxWidth:"1200px", margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"24px" }}>
          {products.map((p,i) => (
            <div key={i} style={{ background:"rgba(12,12,18,0.85)", border:"1px solid rgba(200,151,42,0.15)", overflow:"hidden" }}>
              <div style={{ height:"200px", background:"#0a0a14", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ fontFamily:"Bebas Neue,sans-serif", fontSize:"80px", color:"rgba(200,151,42,0.2)" }}>BHM</div>
              </div>
              <div style={{ padding:"24px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"10px" }}>
                  <h3 style={{ fontFamily:"Bebas Neue,sans-serif", fontSize:"24px", color:"#f0eeea" }}>{p.name}</h3>
                  <span style={{ fontFamily:"Bebas Neue,sans-serif", fontSize:"24px", color:"#c8972a" }}>{p.price}</span>
                </div>
                <p style={{ fontFamily:"Cormorant Garamond,serif", fontSize:"14px", color:"rgba(168,170,180,0.7)", lineHeight:"1.65", marginBottom:"20px" }}>{p.description}</p>
                <a href="/donate" style={{ display:"block", textAlign:"center", background:"#c8972a", color:"#050508", fontFamily:"Space Mono,monospace", fontSize:"11px", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", padding:"12px", textDecoration:"none" }}>Shop Now</a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:"60px", border:"1px solid rgba(200,151,42,0.2)", padding:"40px", textAlign:"center" }}>
          <h2 style={{ fontFamily:"Bebas Neue,sans-serif", fontSize:"48px", color:"#f0eeea", marginBottom:"12px" }}>FULL STORE COMING SOON</h2>
          <p style={{ fontFamily:"Cormorant Garamond,serif", fontStyle:"italic", color:"#a8aab4", fontSize:"16px", marginBottom:"24px" }}>More designs dropping soon. Follow us on Instagram for first access.</p>
          <a href="https://instagram.com/brotherhoodmiamii" style={{ border:"1px solid rgba(200,151,42,0.4)", color:"#c8972a", fontFamily:"Space Mono,monospace", fontSize:"11px", letterSpacing:"0.15em", textTransform:"uppercase", padding:"12px 32px", textDecoration:"none", display:"inline-block" }}>Follow @brotherhoodmiamii</a>
        </div>
      </section>
      <Footer />
    </main>
  )
}