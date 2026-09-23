import { useState } from 'react'

export default function Venue() {
  const [activeLevel, setActiveLevel] = useState<'nave' | 'mezzanine' | 'void'>('nave')

  const levels = {
    nave: {
      name: 'Main Turbine Nave',
      area: '3,800 m²',
      height: '22 meters',
      features: ['Main Keynote Amphitheater (1,200 capacity)', 'Monolith // Fluid Void Installation', 'Stage A Primary LED Monolith', 'Acoustic decay: 4.8 seconds'],
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200'
    },
    mezzanine: {
      name: 'The Steel Mezzanine & Labs',
      area: '2,200 m²',
      height: '8 meters',
      features: ['Creative Code Shader Labs', 'Type Design Critiques & Specimen Archive', 'Workshop Workbenches', 'Curated Press & Speaker Salon'],
      image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1200'
    },
    void: {
      name: 'Sub-Turbine Sump & Basements',
      area: '2,000 m²',
      height: '6.5 meters',
      features: ['48-Channel Spatial Audio Vault', 'Dark Room Audiovisual Screenings', 'Experimental Sound Diffusion Chamber', 'Sub-bass Concrete Resonator'],
      image: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=1200'
    }
  }

  const currentLevel = levels[activeLevel]

  return (
    <section id="venue" className="relative w-full min-h-screen py-32 px-6 md:px-12 bg-carbon border-b border-carbon-border">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-16 pb-8 border-b border-carbon-border">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-2">
              <span className="w-2 h-2 bg-vermilion"></span>
              <span>05 // The Location</span>
            </div>
            <h2 
              className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-paper"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 850' }}
            >
              Kraftwerk Berlin
            </h2>
          </div>

          <div className="text-xs font-mono uppercase tracking-widest text-paper-muted flex items-center gap-4">
            <span>Köpenicker Str. 70, 10179 Berlin-Mitte</span>
            <span>•</span>
            <a 
              href="https://maps.google.com/?q=Kraftwerk+Berlin" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-vermilion hover:underline underline-offset-4"
            >
              Open in Maps ↗
            </a>
          </div>
        </div>

        {/* Two-Column Venue Architecture & Spatial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
          
          {/* LEFT: Architectural Context & History (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="p-8 bg-carbon-surface/60 border border-carbon-border flex flex-col gap-6">
              <div className="text-xs font-mono uppercase tracking-widest text-paper-muted flex justify-between border-b border-carbon-border pb-3">
                <span>Site Topology</span>
                <span className="text-paper">Mitte, Berlin</span>
              </div>

              <h3 
                className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-paper"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
              >
                A Monolith of Concrete & Thermal Memory
              </h3>

              <p className="text-sm text-paper-dim leading-relaxed font-sans">
                Constructed between 1960 and 1964 as the central thermal power plant for Berlin-Mitte, Kraftwerk stands as an uncompromising cathedral of raw brutalist concrete. Decommissioned in 1997, its gargantuan interior nave now serves as an unmatched stage for monumental spatial art and acoustics.
              </p>

              {/* Architectural Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-carbon-border text-center">
                <div>
                  <div className="text-2xl font-bold font-mono text-paper">8,000<span className="text-xs text-vermilion">m²</span></div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-paper-muted">Total Space</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-paper">22<span className="text-xs text-vermilion">m</span></div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-paper-muted">Ceiling Height</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-paper">4.8<span className="text-xs text-vermilion">s</span></div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-paper-muted">Reverb Time</div>
                </div>
              </div>
            </div>

            {/* Transit and Access Information */}
            <div className="p-8 bg-carbon-surface/40 border border-carbon-border flex flex-col gap-4 text-xs font-mono">
              <div className="text-xs uppercase tracking-widest text-vermilion font-bold mb-1">
                Public Transit & Access
              </div>

              <div className="flex justify-between items-center py-2 border-b border-carbon-border/50">
                <span className="text-paper-muted">U-BAHN</span>
                <span className="text-paper font-semibold">U8 Heinrich-Heine-Straße (4 min walk)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-carbon-border/50">
                <span className="text-paper-muted">S-BAHN</span>
                <span className="text-paper font-semibold">S3, S5, S7, S9 Jannowitzbrücke (6 min walk)</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-carbon-border/50">
                <span className="text-paper-muted">AIRPORT (BER)</span>
                <span className="text-paper font-semibold">S9 direct to Jannowitzbrücke (38 min)</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-paper-muted">ACCESSIBILITY</span>
                <span className="text-paper font-semibold">Step-free elevator access to all levels</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Spatial Level Navigator (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Level Selector Tabs */}
            <div className="flex items-center gap-2 bg-carbon-surface border border-carbon-border p-1.5">
              {[
                { id: 'nave', label: 'Level 01: Main Nave' },
                { id: 'mezzanine', label: 'Level 02: Mezzanine Labs' },
                { id: 'void', label: 'Level 00: Sub-Turbine Sump' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setActiveLevel(lvl.id as 'nave' | 'mezzanine' | 'void')}
                  className={`flex-1 py-2.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                    activeLevel === lvl.id
                      ? 'bg-vermilion text-paper font-bold shadow-sm'
                      : 'text-paper-dim hover:text-paper hover:bg-carbon'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            {/* Level Visual Viewport */}
            <div className="relative aspect-[16/10] w-full bg-carbon-surface border border-carbon-border overflow-hidden group">
              <img
                key={activeLevel}
                src={currentLevel.image}
                alt={currentLevel.name}
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 transition-all duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Atmospheric overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent"></div>
              
              {/* Architectural isometric grid lines */}
              <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

              {/* Level metadata card overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-bold">
                      Spatial Sector:
                    </span>
                    <h4 
                      className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-paper"
                      style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
                    >
                      {currentLevel.name}
                    </h4>
                  </div>
                  <div className="text-right text-xs font-mono text-paper-dim hidden sm:block">
                    <div>{currentLevel.area}</div>
                    <div className="text-paper-muted">Clearance: {currentLevel.height}</div>
                  </div>
                </div>

                {/* Key Sector Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-carbon-border/60">
                  {currentLevel.features.map((feat, fIdx) => (
                    <div key={fIdx} className="text-xs font-mono text-paper-dim flex items-center gap-2">
                      <span className="text-vermilion font-bold">■</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
