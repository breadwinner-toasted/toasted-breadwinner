import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Tokenomics from './components/Tokenomics.jsx'
import Roadmap from './components/Roadmap.jsx'
import MemeFactory from './components/MemeFactory.jsx'
import Community from './components/Community.jsx'
import Footer from './components/Footer.jsx'
import { ConfettiProvider } from './components/Confetti.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const img = new Image()
    img.src = 'mascot.webp'
    const minTime = new Promise((r) => setTimeout(r, reduce ? 200 : 1700))
    const imgReady = img.decode ? img.decode().catch(() => {}) : Promise.resolve()
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
    // never block longer than 3.5s
    const cap = new Promise((r) => setTimeout(r, 3500))
    Promise.race([Promise.all([minTime, imgReady, fontsReady]), cap]).then(() => setLoading(false))
  }, [])

  return (
    <ConfettiProvider>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn bg-cream">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Tokenomics />
        <Roadmap />
        <MemeFactory />
        <Community />
      </main>
      <Footer />
    </ConfettiProvider>
  )
}
