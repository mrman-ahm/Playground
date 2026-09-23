import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navigation from './components/Navigation'
import Hero from './sections/Hero'
import Manifesto from './sections/Manifesto'
import Lineup from './sections/Lineup'
import Program from './sections/Program'
import Installation from './sections/Installation'
import Venue from './sections/Venue'
import Tickets from './sections/Tickets'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // High-performance smooth scroll with Lenis
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      touchMultiplier: 1.8,
    })

    // Connect Lenis scroll to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)
    ;(window as unknown as { __lenis: Lenis }).__lenis = lenis

    const ticker = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
    }
  }, [])

  return (
    <div className="relative w-full bg-carbon text-paper font-sans selection:bg-vermilion selection:text-paper">
      {/* Persistent Navigation */}
      <Navigation />

      {/* Main Content Landmark */}
      <main>
        <Hero />
        <Manifesto />
        <Lineup />
        <Program />
        <Installation />
        <Venue />
        <Tickets />
      </main>

      {/* Footer Landmark */}
      <Footer />
    </div>
  )
}
