import Nav from '@/components/Nav'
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
