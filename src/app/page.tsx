import Hero from '@/components/Hero'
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
