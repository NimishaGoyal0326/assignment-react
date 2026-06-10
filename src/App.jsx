import Header from './components/Header'
import Hero from './components/Hero'
import TeamSection from './components/TeamSection'
import OfferSection from './components/OfferSection'
import CollaborationSection from './components/CollaborationSection'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TeamSection />
      <OfferSection />
      <CollaborationSection />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
