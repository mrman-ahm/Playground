import { useState, useRef } from 'react'

export interface Speaker {
  id: string
  name: string
  discipline: 'Motion' | 'Typography' | 'Spatial' | 'Creative Code'
  studio: string
  city: string
  session: string
  image: string
  bio: string
}

const SPEAKERS: Speaker[] = [
  {
    id: 'kudo-ryo',
    name: 'Kudo Ryo',
    discipline: 'Motion',
    studio: 'Studio Ryo Kudo',
    city: 'Tokyo',
    session: 'Procedural Mass & Spring Dynamics in Web Interfaces',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    bio: 'Pioneering physical mass simulations that replace arbitrary ease curves with true harmonic oscillator mechanics in real-time browsers.'
  },
  {
    id: 'elena-velez',
    name: 'Elena Velez',
    discipline: 'Spatial',
    studio: 'Velez Spatial Lab',
    city: 'Berlin',
    session: 'Architecture of the Ephemeral: Brutalism in Virtual Space',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1200',
    bio: 'Translating industrial post-war concrete monuments into volumetric lighting chambers and real-time spatial installations.'
  },
  {
    id: 'studio-feixen',
    name: 'Studio Feixen',
    discipline: 'Typography',
    studio: 'Studio Feixen',
    city: 'Lucerne',
    session: 'The Limits of Legibility: Extreme Variable Type Axes',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1200',
    bio: 'Deconstructing typography into kinetic play, treating every glyph as an elastic vector system that morphs across optical constraints.'
  },
  {
    id: 'matt-deslauriers',
    name: 'Matt DesLauriers',
    discipline: 'Creative Code',
    studio: 'Independent',
    city: 'London',
    session: 'Generative Shaders & WebGL Systems Without Safety Nets',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1200',
    bio: 'Creative coder exploring high-performance GPU mathematics, generative print algorithms, and bespoke WebGL pipelines.'
  },
  {
    id: 'sougwen-chung',
    name: 'Sougwen Chung',
    discipline: 'Spatial',
    studio: 'SC Studio',
    city: 'London / NY',
    session: 'Kinesthetic Robotics & Multi-Agent Brushwork',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
    bio: 'Exploring human-robotic mark making and spatial synchronization through sensor arrays and real-time physical-digital gestures.'
  },
  {
    id: 'hassan-rahim',
    name: 'Hassan Rahim',
    discipline: 'Typography',
    studio: '12:01',
    city: 'Los Angeles',
    session: 'Subversive Editorial Direction: Tension over Comfort',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=1200',
    bio: 'Art director subverting corporate design polish with abrasive contrast, stark typographic hierarchies, and cultural honesty.'
  },
  {
    id: 'memo-akten',
    name: 'Memo Akten',
    discipline: 'Creative Code',
    studio: 'Akten Works',
    city: 'Istanbul / London',
    session: 'Complex Adaptive Ecosystems & Autonomous Neural Fields',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200',
    bio: 'Investigating deep learning algorithms as collaborators for real-time generative simulations and multi-agent spatial physics.'
  },
  {
    id: 'nikita-diakur',
    name: 'Nikita Diakur',
    discipline: 'Motion',
    studio: 'Ugly Animation',
    city: 'Berlin',
    session: 'Ragdoll Kinetics & Uncanny Dynamic Simulation',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1200',
    bio: 'Pioneering dynamic ragdoll physics animation that embraces algorithmic clumsiness and spontaneous physics over sterile keyframing.'
  }
]

export default function Lineup() {
  const [activeIdx, setActiveIdx] = useState<number>(0)
  const [filter, setFilter] = useState<string>('All')
  const listRef = useRef<HTMLDivElement>(null)

  const activeSpeaker = SPEAKERS[activeIdx]

  const filteredSpeakers = filter === 'All'
    ? SPEAKERS
    : SPEAKERS.filter(s => s.discipline.toLowerCase() === filter.toLowerCase())

  return (
    <section id="lineup" className="relative w-full min-h-screen py-32 px-6 md:px-12 bg-carbon border-b border-carbon-border">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header with Discipline Filter */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-16 pb-8 border-b border-carbon-border">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-2">
              <span className="w-2 h-2 bg-vermilion"></span>
              <span>02 // The Lineup</span>
            </div>
            <h2 
              className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-paper"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 850' }}
            >
              Keynote Visionaries
            </h2>
          </div>

          {/* Discipline Filters */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {['All', 'Motion', 'Typography', 'Spatial', 'Creative Code'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat)
                  // Reset active index if not in filtered list
                  const nextFiltered = cat === 'All' ? SPEAKERS : SPEAKERS.filter(s => s.discipline.toLowerCase() === cat.toLowerCase())
                  if (nextFiltered.length > 0 && !nextFiltered.includes(SPEAKERS[activeIdx])) {
                    setActiveIdx(SPEAKERS.indexOf(nextFiltered[0]))
                  }
                }}
                className={`px-3 py-1.5 uppercase tracking-wider transition-all duration-200 border ${
                  filter.toLowerCase() === cat.toLowerCase()
                    ? 'border-vermilion bg-vermilion text-paper font-bold'
                    : 'border-carbon-border text-paper-dim hover:text-paper hover:border-paper-dim'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Master Asymmetric Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Synchronized Dominant Visual Stage (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            <div className="relative aspect-[4/5] w-full bg-carbon-surface border border-carbon-border overflow-hidden group">
              
              {/* Speaker Portrait with smooth transition */}
              <img
                key={activeSpeaker.id}
                src={activeSpeaker.image}
                alt={activeSpeaker.name}
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 transition-all duration-700 ease-out animate-fadeIn scale-100 group-hover:scale-105"
              />

              {/* Graphic scanlines and duotone gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent opacity-90"></div>
              <div className="absolute inset-0 bg-vermilion/10 mix-blend-color"></div>

              {/* Top overlay metadata */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-xs font-mono">
                <span className="px-2.5 py-1 bg-carbon/90 border border-carbon-border uppercase tracking-widest text-paper font-bold">
                  {activeSpeaker.discipline}
                </span>
                <span className="text-paper-muted uppercase tracking-widest text-[11px] bg-carbon/80 px-2 py-0.5 border border-carbon-border/50">
                  {activeSpeaker.city}
                </span>
              </div>

              {/* Bottom portrait content overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                <div className="text-xs font-mono uppercase tracking-widest text-vermilion font-bold">
                  Keynote Session:
                </div>
                <h4 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-paper font-sans leading-tight">
                  {activeSpeaker.session}
                </h4>
              </div>
            </div>

            {/* Curated Bio Box */}
            <div className="p-6 bg-carbon-surface/60 border border-carbon-border">
              <div className="text-[11px] font-mono uppercase tracking-wider text-paper-muted mb-2 flex justify-between">
                <span>Practitioner Profile</span>
                <span className="text-vermilion font-bold">{activeSpeaker.studio}</span>
              </div>
              <p className="text-sm text-paper-dim leading-relaxed font-sans">
                {activeSpeaker.bio}
              </p>
            </div>
          </div>

          {/* RIGHT: Typography-Driven Interactive Speaker Roster (7 cols) */}
          <div ref={listRef} className="lg:col-span-7 flex flex-col border-t border-carbon-border">
            {filteredSpeakers.map((speaker) => {
              const originalIndex = SPEAKERS.findIndex(s => s.id === speaker.id)
              const isActive = originalIndex === activeIdx

              return (
                <div
                  key={speaker.id}
                  onClick={() => setActiveIdx(originalIndex)}
                  onMouseEnter={() => setActiveIdx(originalIndex)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveIdx(originalIndex)
                    }
                  }}
                  className={`group relative py-7 px-4 border-b border-carbon-border cursor-pointer transition-all duration-300 focus:outline-none ${
                    isActive 
                      ? 'bg-carbon-surface border-l-4 border-l-vermilion pl-6' 
                      : 'hover:bg-carbon-surface/40 hover:pl-6'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    
                    {/* Speaker Name with Variable Width Shift */}
                    <div className="flex items-baseline gap-4">
                      <span className={`text-xs font-mono transition-colors ${isActive ? 'text-vermilion font-bold' : 'text-paper-muted'}`}>
                        [ 0{originalIndex + 1} ]
                      </span>
                      <h3
                        className={`text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight transition-all duration-300 ${
                          isActive 
                            ? 'text-paper translate-x-1' 
                            : 'text-paper-dim group-hover:text-paper'
                        }`}
                        style={{
                          fontVariationSettings: isActive ? '"wdth" 120, "wght" 900' : '"wdth" 95, "wght" 600'
                        }}
                      >
                        {speaker.name}
                      </h3>
                    </div>

                    {/* Meta info & discipline */}
                    <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-right sm:self-center">
                      <span className={`hidden sm:inline transition-colors ${isActive ? 'text-paper' : 'text-paper-muted'}`}>
                        {speaker.city}
                      </span>
                      <span className={`px-2 py-1 text-[11px] border transition-all ${
                        isActive 
                          ? 'border-vermilion bg-vermilion/10 text-vermilion font-bold' 
                          : 'border-carbon-border text-paper-dim group-hover:border-paper-dim'
                      }`}>
                        {speaker.discipline}
                      </span>
                    </div>

                  </div>

                  {/* Active sub-line with presentation title */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isActive ? 'max-h-16 pt-3 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <p className="text-xs font-mono text-paper-muted flex items-center gap-2">
                      <span className="text-vermilion">→</span>
                      <span>{speaker.session}</span>
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
