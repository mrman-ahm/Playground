import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)
  const statementRef = useRef<HTMLDivElement>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)
  const [activePillar, setActivePillar] = useState<number>(0)

  const pillars = [
    {
      id: 'motion',
      title: 'Motion',
      tagline: 'Kinetics with physical mass',
      description: 'Beyond decorative tweening. We study temporal choreography, spring dynamics, and spatial inertia that orient human cognition in virtual space.',
      topics: ['Procedural Physics', 'Shared-Element Transitions', 'Fluid Choreography', 'Cognitive Micro-States'],
      accent: 'hover:border-vermilion',
      glyph: (
        <svg viewBox="0 0 40 40" className="w-8 h-8 stroke-current fill-none stroke-[1.5]">
          <circle cx="20" cy="20" r="16" strokeDasharray="3 3" />
          <path d="M12 20 C 14 12, 26 12, 28 20 C 26 28, 14 28, 12 20 Z" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </svg>
      )
    },
    {
      id: 'typography',
      title: 'Typography',
      tagline: 'Type as responsive architecture',
      description: 'Letters that behave as living geometry. Variable font axes, optical weight redistribution, and algorithmic typesetting that respond to viewing distance and user input.',
      topics: ['Parametric Glyphs', 'Extreme Optical Axes', 'Algorithmic Kerning', 'Dimensional Textures'],
      accent: 'hover:border-vermilion',
      glyph: (
        <svg viewBox="0 0 40 40" className="w-8 h-8 stroke-current fill-none stroke-[1.5]">
          <path d="M8 10 H32 M20 10 V32 M13 32 H27" />
          <path d="M14 16 L26 16" strokeDasharray="2 2" />
        </svg>
      )
    },
    {
      id: 'spatial',
      title: 'Spatial Design',
      tagline: 'Depth beyond flat viewports',
      description: 'Merging physical industrial architecture with real-time digital space. Designing experiences where viewpoint, lighting, and acoustic resonance define the encounter.',
      topics: ['Caustic Shading', 'Volumetric Lighting', 'Spatial Sound Design', 'Architectural Staging'],
      accent: 'hover:border-vermilion',
      glyph: (
        <svg viewBox="0 0 40 40" className="w-8 h-8 stroke-current fill-none stroke-[1.5]">
          <polygon points="20,6 34,14 34,30 20,38 6,30 6,14" />
          <line x1="20" y1="6" x2="20" y2="38" />
          <line x1="6" y1="14" x2="34" y2="30" />
          <line x1="6" y1="30" x2="34" y2="14" />
        </svg>
      )
    },
    {
      id: 'code',
      title: 'Creative Code',
      tagline: 'Mathematics as visual craft',
      description: 'The raw substrate of contemporary expression. Custom WebGL/WebGPU shaders, mathematical tessellation, and procedural systems built without safety nets.',
      topics: ['Fragment Shaders', 'Compute Pipelines', 'Real-time Particle Systems', 'Autonomous Agents'],
      accent: 'hover:border-vermilion',
      glyph: (
        <svg viewBox="0 0 40 40" className="w-8 h-8 stroke-current fill-none stroke-[1.5]">
          <path d="M14 14 L8 20 L14 26" />
          <path d="M26 14 L32 20 L26 26" />
          <line x1="22" y1="12" x2="18" y2="28" />
        </svg>
      )
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal the manifesto sentences cleanly with scrub
      const words = statementRef.current?.querySelectorAll('.statement-word')
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          {
            opacity: 0.15,
            y: 15,
            fontVariationSettings: '"wdth" 75, "wght" 300',
          },
          {
            opacity: 1,
            y: 0,
            fontVariationSettings: '"wdth" 120, "wght" 850',
            stagger: 0.04,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 75%',
              end: 'bottom 50%',
              scrub: 0.8,
            }
          }
        )
      }

      // Pillars fade up
      const cards = pillarsRef.current?.querySelectorAll('.pillar-card')
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 80%',
            }
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const thesisText = "Three days for people shaping how digital experiences move, read, and occupy spatial depth. In an interactive medium freed from physical gravity, every boundary is a design decision."

  return (
    <section 
      id="manifesto" 
      ref={sectionRef} 
      className="relative w-full min-h-screen py-32 px-6 md:px-12 bg-carbon border-b border-carbon-border"
    >
      {/* Background blueprint guide */}
      <div className="absolute top-0 left-6 md:left-12 right-6 md:right-12 h-[1px] bg-carbon-border"></div>

      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-20">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold">
            <span className="w-2 h-2 bg-vermilion"></span>
            <span>01 // The Thesis</span>
          </div>
          <div className="text-xs font-mono uppercase tracking-widest text-paper-muted">
            Berlin Mitte — Kraftwerk — September 2027
          </div>
        </div>

        {/* Large Editorial Statement with Variable Typography Scrub */}
        <div ref={statementRef} className="max-w-6xl mb-32">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans tracking-tight text-paper leading-[1.08] uppercase">
            {thesisText.split(' ').map((word, i) => (
              <span 
                key={i} 
                className="statement-word inline-block mr-[0.22em] mb-[0.08em] transition-all duration-300"
              >
                {word === 'move,' || word === 'read,' || word === 'occupy' ? (
                  <span className="text-vermilion">{word}</span>
                ) : (
                  word
                )}
              </span>
            ))}
          </h2>
        </div>

        {/* The 4 Disciplines Matrix */}
        <div>
          <div className="flex justify-between items-end pb-4 border-b border-carbon-border text-xs font-mono uppercase tracking-widest text-paper-muted mb-8">
            <span>Core Disciplines</span>
            <span>4 Distinct Tracks</span>
          </div>

          <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                onMouseEnter={() => setActivePillar(idx)}
                className={`pillar-card group relative p-8 bg-carbon-surface/60 border border-carbon-border transition-all duration-500 hover:border-vermilion hover:bg-carbon-surface flex flex-col justify-between min-h-[380px] ${
                  activePillar === idx ? 'border-carbon-border/80' : ''
                }`}
              >
                {/* Top: Glyph + Number */}
                <div>
                  <div className="flex justify-between items-start text-paper-dim group-hover:text-vermilion transition-colors mb-8">
                    <div className="p-2 border border-carbon-border group-hover:border-vermilion transition-colors">
                      {pillar.glyph}
                    </div>
                    <span className="text-xs font-mono font-bold text-paper-muted group-hover:text-paper transition-colors">
                      [ 0{idx + 1} ]
                    </span>
                  </div>

                  <h3 
                    className="text-2xl lg:text-3xl font-bold uppercase tracking-tight text-paper mb-2 transition-colors group-hover:text-vermilion"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
                  >
                    {pillar.title}
                  </h3>
                  
                  <div className="text-xs font-mono uppercase tracking-wider text-vermilion mb-4">
                    {pillar.tagline}
                  </div>

                  <p className="text-xs sm:text-sm text-paper-dim leading-relaxed mb-6 font-sans">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom: Focus topics */}
                <div className="pt-4 border-t border-carbon-border/60">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-paper-muted mb-2">
                    Key Explorations:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.topics.map((topic, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="text-[10px] font-mono px-2 py-0.5 bg-carbon border border-carbon-border/70 text-paper-dim group-hover:border-carbon-border group-hover:text-paper transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
