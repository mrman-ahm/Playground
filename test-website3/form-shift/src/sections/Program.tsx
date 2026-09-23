import { useState, useRef } from 'react'

export interface Session {
  time: string
  title: string
  speaker: string
  studio: string
  stage: 'Turbine Nave' | 'The Void' | 'Mezzanine Lab' | 'Sub-Turbine Sump'
  track: 'Motion' | 'Typography' | 'Spatial' | 'Creative Code' | 'Plenary'
  description: string
}

const PROGRAM_DATA: Record<number, { date: string; theme: string; sessions: Session[] }> = {
  1: {
    date: 'Friday, 17 September 2027',
    theme: 'Origins & Syntax — Foundational Mechanics',
    sessions: [
      {
        time: '09:00 – 10:00',
        title: 'Registration & Spatial Acoustic Orientation',
        speaker: 'Festival Curators',
        studio: 'FORM SHIFT',
        stage: 'Turbine Nave',
        track: 'Plenary',
        description: 'Check-in and opening coffee accompanied by a live 4.8-second acoustic tuning of Kraftwerk Berlin’s 22-meter concrete shaft.'
      },
      {
        time: '10:00 – 11:15',
        title: 'The Limits of Legibility: Extreme Variable Type Axes',
        speaker: 'Studio Feixen',
        studio: 'Studio Feixen (Lucerne)',
        stage: 'Turbine Nave',
        track: 'Typography',
        description: 'How to build typography that stretches between ultra-condensed architectural frames and kinetic fluid forms without losing syntactic coherence.'
      },
      {
        time: '11:45 – 13:00',
        title: 'Harmonic Physics: Moving Beyond Default Ease Curves',
        speaker: 'Kudo Ryo',
        studio: 'Studio Ryo Kudo (Tokyo)',
        stage: 'The Void',
        track: 'Motion',
        description: 'Replacing standard cubic-beziers with damped harmonic spring equations to give web interactions physical mass, momentum, and tactile drag.'
      },
      {
        time: '14:30 – 15:45',
        title: 'Generative Shaders & WebGL Systems Without Safety Nets',
        speaker: 'Matt DesLauriers',
        studio: 'Independent (London)',
        stage: 'Mezzanine Lab',
        track: 'Creative Code',
        description: 'Writing fragment shaders from scratch: domain warping, raymarching signed distance fields, and optimizing WebGL pipelines for 120Hz displays.'
      },
      {
        time: '16:15 – 17:30',
        title: 'Architecture of the Ephemeral: Brutalism in Virtual Space',
        speaker: 'Elena Velez',
        studio: 'Velez Spatial Lab (Berlin)',
        stage: 'Turbine Nave',
        track: 'Spatial',
        description: 'A structural exploration of monolithic concrete architecture, volumetric lighting, and spatial containment in contemporary digital installations.'
      },
      {
        time: '18:30 – 21:00',
        title: 'Opening Installation Vernissage: The Monolith Void',
        speaker: 'Collaborative Premiere',
        studio: 'Kraftwerk Main Hall',
        stage: 'Turbine Nave',
        track: 'Plenary',
        description: 'Live performance premiere of the 22-meter spatial centerpiece with synchronized multi-channel sound and real-time GPU caustics.'
      }
    ]
  },
  2: {
    date: 'Saturday, 18 September 2027',
    theme: 'Dimensions & Force — Cross-Disciplinary Tension',
    sessions: [
      {
        time: '09:30 – 10:45',
        title: 'Subversive Editorial Direction: Tension Over Comfort',
        speaker: 'Hassan Rahim',
        studio: '12:01 (Los Angeles)',
        stage: 'Turbine Nave',
        track: 'Typography',
        description: 'Rejecting sterile aesthetic homogeny in favor of abrasive contrast, intentional visual friction, and editorial authenticity.'
      },
      {
        time: '11:15 – 12:30',
        title: 'Ragdoll Kinetics & Uncanny Dynamic Simulation',
        speaker: 'Nikita Diakur',
        studio: 'Ugly Animation (Berlin)',
        stage: 'The Void',
        track: 'Motion',
        description: 'Embracing procedural simulation bugs, gravity mishaps, and ragdoll constraints to discover a new visual humor in 3D physics.'
      },
      {
        time: '14:00 – 15:30',
        title: 'Kinesthetic Robotics & Multi-Agent Mark Making',
        speaker: 'Sougwen Chung',
        studio: 'SC Studio (London / NY)',
        stage: 'Turbine Nave',
        track: 'Spatial',
        description: 'Live demonstration of human-robotic arm synchronization, sensor telemetry, and spatial brushwork in real-time.'
      },
      {
        time: '16:00 – 17:30',
        title: 'Autonomous Neural Ecosystems & Real-Time Simulation',
        speaker: 'Memo Akten',
        studio: 'Akten Works (Istanbul / London)',
        stage: 'Mezzanine Lab',
        track: 'Creative Code',
        description: 'Designing algorithmic feedback loops and complex adaptive systems that behave like organic ecosystems inside web viewports.'
      },
      {
        time: '18:00 – 20:00',
        title: 'Spatial Audio Laboratory: 48-Channel Concrete Dispersion',
        speaker: 'Guest Sound Designers',
        studio: 'Berlin Atonal Audio Unit',
        stage: 'Sub-Turbine Sump',
        track: 'Spatial',
        description: 'An acoustic experiment utilizing the sub-levels of Kraftwerk to test spatial sound wave reflections and sub-bass resonance.'
      }
    ]
  },
  3: {
    date: 'Sunday, 19 September 2027',
    theme: 'Systems & Resolution — Tomorrow’s Interfaces',
    sessions: [
      {
        time: '10:00 – 11:30',
        title: 'WebGPU & Next-Generation Spatial Compute',
        speaker: 'Technical Panel',
        studio: 'W3C & Independent Engineers',
        stage: 'Mezzanine Lab',
        track: 'Creative Code',
        description: 'Comparing WebGL 2.0 with WebGPU compute shaders: compute passes, texture streaming, and running machine learning models client-side.'
      },
      {
        time: '12:00 – 13:15',
        title: 'The Continuous Page: Scroll as Spatial Travel',
        speaker: 'Creative Directors Roundtable',
        studio: 'Studio Freight, Locomotive & Friends',
        stage: 'Turbine Nave',
        track: 'Motion',
        description: 'How to choreograph full-page journeys without breaking browser ergonomics or turning websites into sluggish video loops.'
      },
      {
        time: '14:30 – 16:00',
        title: 'Parametric Vernacular: Type in Dynamic Environments',
        speaker: 'Panel & Open Specimen Critique',
        studio: 'International Typographic Union',
        stage: 'The Void',
        track: 'Typography',
        description: 'Open critique session reviewing attendee-submitted variable font files and live generative layout engines.'
      },
      {
        time: '16:30 – 18:00',
        title: 'Closing Keynote: Form is Never Finished',
        speaker: 'Festival Curators & Keynote Guests',
        studio: 'FORM SHIFT Assembly',
        stage: 'Turbine Nave',
        track: 'Plenary',
        description: 'Synthesizing the three days: manifesto commitments for 2028 and the announcement of the open-source spatial design framework.'
      }
    ]
  }
}

export default function Program() {
  const [activeDay, setActiveDay] = useState<number>(1)
  const [activeTrack, setActiveTrack] = useState<string>('All')
  const [expandedSession, setExpandedSession] = useState<string | null>(null)
  const containerRef = useRef<HTMLElement>(null)

  const currentDayData = PROGRAM_DATA[activeDay]
  const filteredSessions = activeTrack === 'All'
    ? currentDayData.sessions
    : currentDayData.sessions.filter(s => s.track.toLowerCase() === activeTrack.toLowerCase())

  const trackBadgeColors: Record<string, string> = {
    Motion: 'border-amber-500/40 text-amber-400 bg-amber-500/5',
    Typography: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5',
    Spatial: 'border-cyan-500/40 text-cyan-400 bg-cyan-500/5',
    'Creative Code': 'border-vermilion/50 text-vermilion bg-vermilion/5',
    Plenary: 'border-paper-dim text-paper bg-paper/5',
  }

  return (
    <section id="program" ref={containerRef} className="relative w-full min-h-screen py-32 px-6 md:px-12 bg-carbon border-b border-carbon-border">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-16 pb-8 border-b border-carbon-border">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-2">
              <span className="w-2 h-2 bg-vermilion"></span>
              <span>03 // The Schedule</span>
            </div>
            <h2 
              className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-paper"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 850' }}
            >
              Curated Program
            </h2>
          </div>

          <div className="text-xs font-mono uppercase tracking-widest text-paper-muted flex items-center gap-4">
            <span>Location: Kraftwerk Berlin</span>
            <span>•</span>
            <span>All Times in CET</span>
          </div>
        </div>

        {/* Days Switcher & Track Selector Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 bg-carbon-surface/40 p-4 border border-carbon-border">
          
          {/* Day Tabs */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((day) => (
              <button
                key={day}
                onClick={() => {
                  setActiveDay(day)
                  setExpandedSession(null)
                }}
                className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                  activeDay === day
                    ? 'border-vermilion bg-vermilion text-paper font-bold'
                    : 'border-carbon-border bg-carbon text-paper-dim hover:text-paper hover:border-paper-dim'
                }`}
              >
                Day 0{day} <span className="opacity-75 hidden sm:inline">// Sep {16 + day}</span>
              </button>
            ))}
          </div>

          {/* Track Filter */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            <span className="text-[11px] uppercase tracking-wider text-paper-muted mr-2">Filter:</span>
            {['All', 'Motion', 'Typography', 'Spatial', 'Creative Code'].map((track) => (
              <button
                key={track}
                onClick={() => setActiveTrack(track)}
                className={`px-3 py-1 text-[11px] uppercase tracking-wider transition-all border ${
                  activeTrack.toLowerCase() === track.toLowerCase()
                    ? 'border-paper text-paper bg-carbon font-semibold'
                    : 'border-carbon-border text-paper-muted hover:text-paper hover:border-carbon-border/80'
                }`}
              >
                {track}
              </button>
            ))}
          </div>

        </div>

        {/* Active Day Theme Indicator */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-paper-muted pb-4 border-b border-carbon-border/60">
          <div>
            <span className="text-paper font-bold uppercase tracking-wider">{currentDayData.date}</span>
            <span className="mx-2 text-carbon-border">|</span>
            <span className="text-vermilion font-medium">{currentDayData.theme}</span>
          </div>
          <div>
            Showing {filteredSessions.length} Sessions
          </div>
        </div>

        {/* Timetable Schedule Grid */}
        <div className="flex flex-col border border-carbon-border bg-carbon-surface/30">
          
          {/* Table Header */}
          <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3.5 bg-carbon border-b border-carbon-border text-[11px] font-mono uppercase tracking-widest text-paper-muted font-bold">
            <div className="col-span-2">Time (CET)</div>
            <div className="col-span-5">Keynote / Session</div>
            <div className="col-span-3">Speaker / Studio</div>
            <div className="col-span-2 text-right">Stage & Track</div>
          </div>

          {/* Sessions List */}
          {filteredSessions.map((session, idx) => {
            const isExpanded = expandedSession === `${activeDay}-${idx}`
            const badgeClass = trackBadgeColors[session.track] || 'border-carbon-border text-paper-muted'

            return (
              <div
                key={idx}
                className={`border-b border-carbon-border/60 transition-colors ${
                  isExpanded ? 'bg-carbon-surface' : 'hover:bg-carbon-surface/50'
                }`}
              >
                <div 
                  onClick={() => setExpandedSession(isExpanded ? null : `${activeDay}-${idx}`)}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 py-5 items-center cursor-pointer select-none"
                >
                  {/* Time column */}
                  <div className="col-span-2 font-mono text-sm md:text-base font-semibold text-paper flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion/80"></span>
                    <span>{session.time}</span>
                  </div>

                  {/* Title column */}
                  <div className="col-span-5">
                    <h3 
                      className="text-lg md:text-xl font-bold uppercase tracking-tight text-paper transition-colors group-hover:text-vermilion"
                      style={{ fontVariationSettings: '"wdth" 110, "wght" 750' }}
                    >
                      {session.title}
                    </h3>
                  </div>

                  {/* Speaker column */}
                  <div className="col-span-3 text-xs md:text-sm font-sans text-paper-dim">
                    <span className="font-semibold text-paper">{session.speaker}</span>
                    <span className="block text-xs font-mono text-paper-muted">{session.studio}</span>
                  </div>

                  {/* Stage & Track */}
                  <div className="col-span-2 flex items-center justify-between lg:justify-end gap-3 text-xs font-mono">
                    <span className="text-paper-muted text-[11px] uppercase tracking-wider hidden sm:inline">
                      {session.stage}
                    </span>
                    <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider border rounded-sm ${badgeClass}`}>
                      {session.track}
                    </span>
                    <span className="text-vermilion text-xs font-mono">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </div>
                </div>

                {/* Expandable Overview Drawer */}
                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 bg-carbon/60 border-t border-carbon-border/40 text-xs font-sans text-paper-dim leading-relaxed animate-fadeIn">
                    <div className="max-w-4xl flex flex-col gap-3">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-vermilion uppercase tracking-widest">
                        <span>Session Architecture</span>
                        <span>//</span>
                        <span>Kraftwerk {session.stage}</span>
                      </div>
                      <p className="text-sm text-paper-dim">
                        {session.description}
                      </p>
                      <div className="flex items-center gap-4 pt-2 text-[11px] font-mono">
                        <span className="text-paper-muted">Format: 60min Keynote + 15min Q&A</span>
                        <span className="text-carbon-border">|</span>
                        <span className="text-paper hover:text-vermilion cursor-pointer underline underline-offset-4">
                          Add to Calendar (.ics)
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}

        </div>

      </div>
    </section>
  )
}
