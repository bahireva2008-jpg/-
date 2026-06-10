import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Services from './components/Services'
import Advantages from './components/Advantages'
import VideoEvidence from './components/VideoEvidence'
import Calculator from './components/Calculator'
import Cases from './components/Cases'
import Marketplaces from './components/Marketplaces'
import Cooperation from './components/Cooperation'
import FAQ from './components/FAQ'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <Advantages />
        <VideoEvidence />
        <Calculator />
        <Cases />
        <Marketplaces />
        <Cooperation />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}

export default App