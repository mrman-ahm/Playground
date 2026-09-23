import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [wordmarkHovered, setWordmarkHovered] = useState(false)

  const handleScrollTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, opts?: { duration?: number }) => void } }).__lenis
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
    }
  }

  const scrollTo = (id: string) => {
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
    <footer className="relative w-full bg-carbon text-paper pt-28 pb-12 px-6 md:px-12 border-t border-carbon-border overflow-hidden select-none">
      
      {/* Background blueprint grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none"></div>

      <div className="max-w-[1720px] mx-auto relative z-10 flex flex-col justify-between">
        
        {/* Top Tier: Directory, Newsletter, and Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-24 border-b border-carbon-border">
          
          {/* Col 1: Festival Summary (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-carbon-surface border border-carbon-border flex items-center justify-center">
                <div className="w-3 h-3 bg-vermilion"></div>
              </div>
              <span className="font-bold text-xl uppercase tracking-tight" style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}>
                FORM SHIFT
              </span>
            </div>

            <p className="text-xs sm:text-sm text-paper-dim leading-relaxed max-w-sm font-sans">
              An international gathering for practitioners shaping how digital experiences move, read, and command spatial depth. Held annually at Kraftwerk Berlin.
            </p>

            <div className="text-xs font-mono text-paper-muted">
              <div>Kraftwerk Berlin — Mitte</div>
              <div>Köpenicker Straße 70, 10179 Berlin</div>
              <div className="text-paper hover:text-vermilion transition-colors mt-1">
                contact@formshift.berlin
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Index (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4 text-xs font-mono uppercase tracking-widest">
            <span className="text-vermilion font-bold mb-1">Index Navigation</span>
            {[
              { label: 'Keynote Lineup', id: 'lineup' },
              { label: 'Curated Program', id: 'program' },
              { label: 'Featured Installation', id: 'installation' },
              { label: 'Kraftwerk Venue', id: 'venue' },
              { label: 'Admissions & Passes', id: 'tickets' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-paper-dim hover:text-paper hover:translate-x-1 transition-all focus:outline-none"
              >
                {link.label} ↗
              </button>
            ))}
          </div>

          {/* Col 3: Updates Dispatch & Social (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-bold block mb-2">
                Program Dispatch
              </span>
              <p className="text-xs text-paper-dim font-sans leading-relaxed">
                Receive unannounced speaker additions, workshop registration dates, and technical publications.
              </p>
            </div>

            {subscribed ? (
              <div className="p-4 bg-carbon-surface border border-vermilion/50 text-xs font-mono text-paper flex items-center gap-2">
                <span className="text-vermilion">✓</span>
                <span>You are subscribed to the FORM SHIFT dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                  className="flex-1 bg-carbon-surface border border-carbon-border px-4 py-3 text-xs font-mono text-paper placeholder:text-paper-muted focus:border-vermilion focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-paper text-carbon font-mono text-xs uppercase tracking-wider font-bold hover:bg-vermilion hover:text-paper transition-colors"
                >
                  Join
                </button>
              </form>
            )}

            <div className="flex items-center gap-6 text-xs font-mono text-paper-muted pt-4 border-t border-carbon-border/50">
              <span className="text-paper">ARCHIVE:</span>
              <a href="#hero" className="hover:text-paper transition-colors">2026</a>
              <a href="#hero" className="hover:text-paper transition-colors">2025</a>
              <a href="#hero" className="hover:text-paper transition-colors">2024</a>
            </div>
          </div>

        </div>

        {/* Middle Status Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-8 border-b border-carbon-border text-xs font-mono text-paper-muted">
          <div className="flex items-center gap-4">
            <span>© 2027 FORM SHIFT FESTIVAL</span>
            <span>//</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="group flex items-center gap-2 text-paper hover:text-vermilion transition-colors focus:outline-none font-bold uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <span className="group-hover:-translate-y-1 transition-transform">↑</span>
          </button>
        </div>

        {/* Colossal Typographic Resolution: FORM SHIFT */}
        <div 
          onClick={handleScrollTop}
          onMouseEnter={() => setWordmarkHovered(true)}
          onMouseLeave={() => setWordmarkHovered(false)}
          className="pt-12 cursor-pointer group flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-700"
        >
          <div className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.4em] text-paper-muted mb-4 group-hover:text-vermilion transition-colors">
            [ BERLIN — 17–19 SEPTEMBER 2027 — KRAFTWERK ]
          </div>

          <h2
            className="text-[18vw] leading-[0.78] font-bold uppercase tracking-tighter w-full transition-all duration-700 select-none group-hover:text-vermilion"
            style={{
              fontVariationSettings: wordmarkHovered ? '"wdth" 125, "wght" 900' : '"wdth" 95, "wght" 800',
              textShadow: wordmarkHovered ? '0 0 60px rgba(255, 56, 21, 0.4)' : 'none',
            }}
          >
            FORM SHIFT
          </h2>
        </div>

      </div>
    </footer>
  )
}
