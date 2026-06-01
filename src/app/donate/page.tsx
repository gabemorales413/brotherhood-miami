import Nav from '@/components/Nav'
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
