import { useState, useEffect } from 'react'
import { audioEngine } from '../utils/audio'

export default function Navigation() {
  const [time, setTime] = useState('')
  const [soundActive, setSoundActive] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Live Berlin local time ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      // Berlin is UTC+1 (or UTC+2 DST)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }
      setTime(new Intl.DateTimeFormat('de-DE', options).format(now))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Header background state on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleSound = () => {
    const active = audioEngine.toggle()
    setSoundActive(active)
  }

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement, opts?: { offset?: number; duration?: number }) => void } }).__lenis
      if (lenis) {
        lenis.scrollTo(el, { offset: -40, duration: 1.2 })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-carbon/90 backdrop-blur-md border-b border-carbon-border/60 py-3.5' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1720px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand mark & Festival info */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-3 text-left focus:outline-none"
              aria-label="FORM SHIFT Home"
            >
              {/* Interlocking kinetic glyph */}
              <div className="relative w-7 h-7 flex-shrink-0 bg-carbon-surface border border-carbon-border flex items-center justify-center overflow-hidden transition-colors duration-300 group-hover:border-vermilion">
                <div className="w-3.5 h-3.5 bg-vermilion transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:scale-110"></div>
                <div className="absolute inset-0 bg-paper/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div>
                <span className="block font-bold text-base tracking-tighter uppercase font-sans text-paper transition-colors group-hover:text-vermilion" style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}>
                  FORM SHIFT
                </span>
                <span className="block text-[10px] tracking-widest uppercase font-mono text-paper-muted">
                  Berlin 2027
                </span>
              </div>
            </button>

            {/* Berlin live ticker & coordinates */}
            <div className="hidden xl:flex items-center gap-2 pl-6 border-l border-carbon-border/50 text-[11px] font-mono text-paper-dim">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-vermilion animate-pulse"></span>
              <span>BERLIN</span>
              <span className="text-paper">{time || '17:00:00'} CET</span>
              <span className="text-paper-muted pl-2">KRAFTWERK // 17–19 SEP</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-mono font-medium">
            {[
              { label: 'Lineup', id: 'lineup' },
              { label: 'Program', id: 'program' },
              { label: 'Installation', id: 'installation' },
              { label: 'Venue', id: 'venue' },
              { label: 'Tickets', id: 'tickets' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="group relative text-paper-dim hover:text-paper transition-colors py-1 focus:outline-none"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-vermilion transition-all duration-300 ease-out group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Controls: Audio Toggle & Primary CTA */}
          <div className="flex items-center gap-4">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className={`hidden sm:flex items-center gap-2.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-all duration-300 ${
                soundActive
                  ? 'border-vermilion bg-vermilion/10 text-vermilion'
                  : 'border-carbon-border text-paper-muted hover:border-paper-dim hover:text-paper'
              }`}
              title="Toggle spatial generative audio engine"
              aria-label={soundActive ? 'Mute ambient sound' : 'Unmute ambient sound'}
            >
              <div className="flex items-end gap-[2px] h-3 w-3">
                <span className={`w-[2px] bg-current transition-all duration-300 ${soundActive ? 'h-full animate-bounce' : 'h-1'}`}></span>
                <span className={`w-[2px] bg-current transition-all duration-300 ${soundActive ? 'h-2 animate-pulse' : 'h-2'}`}></span>
                <span className={`w-[2px] bg-current transition-all duration-300 ${soundActive ? 'h-3 animate-bounce delay-150' : 'h-1'}`}></span>
              </div>
              <span>{soundActive ? 'AUDIO ON' : 'AUDIO OFF'}</span>
            </button>

            {/* Direct Ticket CTA */}
            <button
              onClick={() => scrollTo('tickets')}
              className="relative group overflow-hidden px-4 md:px-5 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-paper text-carbon transition-colors duration-300 hover:text-paper hover:bg-vermilion"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Passes <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-paper hover:text-vermilion transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`h-0.5 w-full bg-current transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`fixed inset-0 z-40 bg-carbon/98 backdrop-blur-xl md:hidden flex flex-col justify-between p-8 pt-28 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-paper-muted border-b border-carbon-border pb-3">
            Navigation Index
          </div>
          {[
            { label: 'Lineup', id: 'lineup' },
            { label: 'Program', id: 'program' },
            { label: 'Installation', id: 'installation' },
            { label: 'Venue', id: 'venue' },
            { label: 'Tickets', id: 'tickets' },
          ].map((item, idx) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-left text-3xl font-bold uppercase tracking-tight text-paper hover:text-vermilion transition-colors flex items-center justify-between"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
            >
              <span>{item.label}</span>
              <span className="text-xs font-mono text-paper-muted">0{idx + 1} ↗</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-carbon-border pt-6 text-xs font-mono">
          <div className="flex justify-between items-center text-paper-muted">
            <span>LOCATION</span>
            <span className="text-paper">Kraftwerk Berlin</span>
          </div>
          <div className="flex justify-between items-center text-paper-muted">
            <span>DATES</span>
            <span className="text-paper">17–19 SEP 2027</span>
          </div>
          <div className="flex justify-between items-center text-paper-muted pt-2">
            <span>SOUNDSCAPE</span>
            <button 
              onClick={toggleSound}
              className="text-vermilion underline underline-offset-4"
            >
              {soundActive ? 'DISABLE AUDIO' : 'ENABLE AUDIO'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
