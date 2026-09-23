import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import HeroCanvas from '../components/HeroCanvas'

type TypePreset = 'condensed' | 'architectural' | 'expanded' | 'sheared'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)
  const formRowRef = useRef<HTMLDivElement>(null)
  const shiftRowRef = useRef<HTMLDivElement>(null)
  const metaLeftRef = useRef<HTMLDivElement>(null)
  const metaRightRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)

  const [activePreset, setActivePreset] = useState<TypePreset>('architectural')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Presets mapping font-variation-settings and transform
  const presets = {
    condensed: { wdth: 62, wght: 900, letterSpacing: '-0.04em', skew: 0 },
    architectural: { wdth: 100, wght: 800, letterSpacing: '-0.03em', skew: -3 },
    expanded: { wdth: 125, wght: 900, letterSpacing: '-0.01em', skew: 0 },
    sheared: { wdth: 85, wght: 500, letterSpacing: '0.02em', skew: -12 },
  }

  // Pointer move subtle parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 2
      const y = (e.clientY / innerHeight - 0.5) * 2
      setMousePos({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Intro reveal + ScrollTrigger pinned sequence
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial arrival animation
      const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      introTl
        .fromTo(
          [formRowRef.current, shiftRowRef.current],
          {
            y: 120,
            opacity: 0,
            scaleY: 1.3,
          },
          {
            y: 0,
            opacity: 1,
            scaleY: 1,
            duration: 1.6,
            stagger: 0.18,
          }
        )
        .fromTo(
          [metaLeftRef.current, metaRightRef.current, controlsRef.current],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
          '-=0.8'
        )

      // Scroll-driven structural aperture transition
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      })

      scrollTl
        // Split FORM and SHIFT vertically and expand optical width
        .to(
          formRowRef.current,
          {
            yPercent: -45,
            xPercent: -8,
            letterSpacing: '0.08em',
            opacity: 0.85,
            ease: 'power2.inOut',
          },
          0
        )
        .to(
          shiftRowRef.current,
          {
            yPercent: 45,
            xPercent: 8,
            letterSpacing: '0.08em',
            opacity: 0.85,
            ease: 'power2.inOut',
          },
          0
        )
        // Meta information dissolves gracefully as type expands
        .to(
          [metaLeftRef.current, metaRightRef.current, controlsRef.current],
          {
            opacity: 0,
            y: -30,
            ease: 'power1.out',
          },
          0
        )
        // Central aperture scales out to unveil the manifesto cleanly
        .to(
          heroContentRef.current,
          {
            scale: 1.15,
            opacity: 0.15,
            ease: 'power3.in',
          },
          0.4
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const currentSettings = presets[activePreset]

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen min-h-[700px] flex flex-col justify-between overflow-hidden bg-carbon select-none"
    >
      {/* Real-time generative WebGL canvas */}
      <HeroCanvas />

      {/* Structural blueprint lines */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-carbon-border/40"></div>
        <div className="absolute right-6 md:right-12 top-0 bottom-0 w-[1px] bg-carbon-border/40"></div>
        <div className="absolute top-24 left-0 right-0 h-[1px] bg-carbon-border/30"></div>
        <div className="absolute bottom-20 left-0 right-0 h-[1px] bg-carbon-border/30"></div>
      </div>

      {/* Top Header metadata row */}
      <div 
        ref={metaLeftRef}
        className="relative z-10 w-full pt-24 px-6 md:px-12 flex justify-between items-start text-xs font-mono uppercase tracking-widest text-paper-dim"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-vermilion inline-block"></span>
            <span className="font-bold text-paper">BERLIN, DE</span>
          </div>
          <span className="text-paper-muted">17–19 SEPTEMBER 2027</span>
          <span className="text-paper-muted">KRAFTWERK MITTE</span>
        </div>

        <div className="text-right max-w-[280px] hidden sm:block">
          <p className="text-paper-muted leading-relaxed">
            Three days dedicated to the convergence of <span className="text-paper font-semibold">Motion</span>, <span className="text-paper font-semibold">Typography</span>, <span className="text-paper font-semibold">Spatial Design</span>, and <span className="text-paper font-semibold">Creative Code</span>.
          </p>
        </div>
      </div>

      {/* Central Hero Typographic Monument */}
      <div 
        ref={heroContentRef} 
        className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-4 overflow-hidden my-auto"
        style={{
          transform: `perspective(1000px) rotateX(${mousePos.y * -4}deg) rotateY(${mousePos.x * 5}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        {/* ROW 1: FORM */}
        <div 
          ref={formRowRef}
          className="w-full flex justify-center items-center leading-[0.8] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `skewX(${currentSettings.skew}deg)`,
          }}
        >
          <h1 
            className="text-[18vw] sm:text-[17vw] lg:text-[15.5vw] font-bold text-paper tracking-tighter text-center uppercase"
            style={{
              fontVariationSettings: `"wdth" ${currentSettings.wdth}, "wght" ${currentSettings.wght}`,
              letterSpacing: currentSettings.letterSpacing,
              textShadow: '0 20px 80px rgba(0,0,0,0.8)',
            }}
          >
            FORM
          </h1>
        </div>

        {/* Central Kinetic Aperture Line */}
        <div className="w-full max-w-4xl flex items-center justify-between px-6 py-1.5 pointer-events-none">
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-vermilion/80 to-transparent"></div>
          <div className="px-4 text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] text-vermilion font-bold">
            [ FORM IS NEVER FINISHED ]
          </div>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-vermilion/80 to-transparent"></div>
        </div>

        {/* ROW 2: SHIFT */}
        <div 
          ref={shiftRowRef}
          className="w-full flex justify-center items-center leading-[0.8] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `skewX(${currentSettings.skew}deg)`,
          }}
        >
          <h1 
            className="text-[18vw] sm:text-[17vw] lg:text-[15.5vw] font-bold tracking-tighter text-center uppercase transition-colors duration-500 hover:text-vermilion"
            style={{
              fontVariationSettings: `"wdth" ${currentSettings.wdth}, "wght" ${currentSettings.wght}`,
              letterSpacing: currentSettings.letterSpacing,
              color: activePreset === 'sheared' ? '#FF3815' : '#F3F1EC',
              textShadow: '0 20px 80px rgba(0,0,0,0.8)',
            }}
          >
            SHIFT
          </h1>
        </div>
      </div>

      {/* Bottom Interface: Type Axis Controller & Action Links */}
      <div 
        ref={controlsRef}
        className="relative z-10 w-full pb-6 px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono"
      >
        {/* Interactive typography axis preset buttons */}
        <div className="flex items-center gap-2 bg-carbon-surface/80 backdrop-blur-md border border-carbon-border p-1">
          <span className="text-[10px] uppercase tracking-wider text-paper-muted px-2.5 hidden lg:inline">
            Type State:
          </span>
          {(['architectural', 'condensed', 'expanded', 'sheared'] as TypePreset[]).map((preset) => (
            <button
              key={preset}
              onClick={() => setActivePreset(preset)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-wider transition-all duration-200 ${
                activePreset === preset
                  ? 'bg-vermilion text-paper font-bold shadow-sm'
                  : 'text-paper-dim hover:text-paper hover:bg-carbon'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Action cues */}
        <div 
          ref={metaRightRef}
          className="flex items-center gap-8 text-[11px] uppercase tracking-widest text-paper-dim"
        >
          <button 
            onClick={() => {
              const el = document.getElementById('manifesto')
              el?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group flex items-center gap-2 hover:text-vermilion transition-colors focus:outline-none"
          >
            <span>Scroll To Explore</span>
            <span className="text-vermilion group-hover:translate-y-1 transition-transform">↓</span>
          </button>

          <button 
            onClick={() => {
              const el = document.getElementById('tickets')
              el?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="font-bold text-paper hover:text-vermilion transition-colors hidden sm:block"
          >
            Register Pass ↗
          </button>
        </div>
      </div>
    </section>
  )
}
