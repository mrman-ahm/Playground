import { useState } from 'react'

export interface TicketTier {
  id: string
  name: string
  priceEUR: number
  priceUSD: number
  priceGBP: number
  badge: string
  description: string
  inclusions: string[]
  recommended?: boolean
}

const TIERS: TicketTier[] = [
  {
    id: 'festival',
    name: 'Full Festival Pass',
    priceEUR: 240,
    priceUSD: 260,
    priceGBP: 205,
    badge: 'Standard Pass',
    description: 'Complete 3-day access to all keynote sessions, stages, and evening installations at Kraftwerk Berlin.',
    inclusions: [
      'Access to all 4 Stages & 16 Keynotes',
      'Entry to The Monolith Void evening premiere',
      'Official printed FORM SHIFT publication',
      'Opening reception & artist mixer',
      'Digital video archive access post-festival'
    ],
    recommended: true,
  },
  {
    id: 'studio',
    name: 'Studio Delegation',
    priceEUR: 780,
    priceUSD: 840,
    priceGBP: 665,
    badge: 'Bundle of 4 Passes',
    description: 'Designed for design studios and agency teams looking to immerse together with priority perks.',
    inclusions: [
      '4× Full Festival 3-Day Passes included',
      'Priority seating in Main Turbine Nave',
      'Private Studio Lounge & Co-Working Access',
      'Backstage technical shader & stage tours',
      'Invoice billing & company tax receipt'
    ],
  },
  {
    id: 'student',
    name: 'Next-Gen / Student',
    priceEUR: 120,
    priceUSD: 130,
    priceGBP: 102,
    badge: 'Under 26 / Student ID',
    description: 'Subsidized admission for accredited students and emerging creative practitioners under 26.',
    inclusions: [
      'Complete 3-day access to all stages',
      'Access to Creative Code Lab workshops',
      'Mentorship review session with speakers',
      'Access to festival Discord & project exchange'
    ],
  }
]

type Currency = 'EUR' | 'USD' | 'GBP'

export default function Tickets() {
  const [selectedTierId, setSelectedTierId] = useState<string>('festival')
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [quantity, setQuantity] = useState<number>(1)
  const [attendeeName, setAttendeeName] = useState<string>('Alex Mercer')
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false)
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false)

  const selectedTier = TIERS.find(t => t.id === selectedTierId) || TIERS[0]

  const getPrice = (tier: TicketTier) => {
    switch (currency) {
      case 'USD': return { symbol: '$', amount: tier.priceUSD }
      case 'GBP': return { symbol: '£', amount: tier.priceGBP }
      default: return { symbol: '€', amount: tier.priceEUR }
    }
  }

  const currentPrice = getPrice(selectedTier)
  const totalPrice = currentPrice.amount * quantity

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      setIsCheckingOut(false)
      setCheckoutComplete(true)
    }, 800)
  }

  return (
    <section id="tickets" className="relative w-full min-h-screen py-32 px-6 md:px-12 bg-carbon border-b border-carbon-border">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Header with Currency Toggle */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-16 pb-8 border-b border-carbon-border">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-2">
              <span className="w-2 h-2 bg-vermilion"></span>
              <span>06 // Admissions</span>
            </div>
            <h2 
              className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-paper"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 850' }}
            >
              Secure Your Pass
            </h2>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-2 bg-carbon-surface border border-carbon-border p-1 text-xs font-mono">
            <span className="text-paper-muted px-2 uppercase tracking-wider text-[11px]">Currency:</span>
            {(['EUR', 'USD', 'GBP'] as Currency[]).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`px-2.5 py-1 uppercase tracking-wider transition-colors ${
                  currency === c
                    ? 'bg-vermilion text-paper font-bold'
                    : 'text-paper-dim hover:text-paper'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Master Pass Configurator & Live Pass Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Ticket Tiers & Selector (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {TIERS.map((tier) => {
              const isSelected = tier.id === selectedTierId
              const priceInfo = getPrice(tier)

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`relative p-8 border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-carbon-surface border-vermilion shadow-lg shadow-vermilion/5'
                      : 'bg-carbon-surface/40 border-carbon-border hover:border-paper-dim hover:bg-carbon-surface/60'
                  }`}
                >
                  {/* Recommended badge */}
                  {tier.recommended && (
                    <div className="absolute -top-3 right-8 px-2.5 py-0.5 bg-vermilion text-paper text-[10px] font-mono uppercase tracking-widest font-bold">
                      Most Selected
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-vermilion font-semibold mb-1">
                        {tier.badge}
                      </div>
                      <h3 
                        className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-paper"
                        style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
                      >
                        {tier.name}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-3xl sm:text-4xl font-mono font-bold text-paper">
                        {priceInfo.symbol}{priceInfo.amount}
                      </div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-paper-muted">
                        Incl. 19% German VAT
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-paper-dim leading-relaxed mb-6 font-sans">
                    {tier.description}
                  </p>

                  {/* Inclusions checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-carbon-border/60 text-xs font-mono">
                    {tier.inclusions.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-paper-dim">
                        <span className="text-vermilion font-bold text-xs">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Quantity Selector & Attendee Name Input */}
            <div className="p-8 bg-carbon-surface/60 border border-carbon-border flex flex-col sm:flex-row gap-6 justify-between items-stretch sm:items-center">
              {/* Attendee Name */}
              <div className="flex-1 flex flex-col gap-1.5">
                <label htmlFor="badge-name" className="text-[11px] font-mono uppercase tracking-wider text-paper-muted">
                  Badge Attendee Name:
                </label>
                <input
                  id="badge-name"
                  type="text"
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  placeholder="Enter name for physical badge"
                  className="bg-carbon border border-carbon-border px-4 py-2.5 text-sm font-sans text-paper focus:border-vermilion focus:outline-none transition-colors"
                  maxLength={32}
                />
              </div>

              {/* Quantity Counter */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-paper-muted">
                  Passes:
                </label>
                <div className="flex items-center border border-carbon-border bg-carbon">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2.5 text-paper hover:bg-carbon-surface transition-colors font-mono text-base focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-5 font-mono text-sm font-bold text-paper">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="px-4 py-2.5 text-paper hover:bg-carbon-surface transition-colors font-mono text-base focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Live Interactive Festival Pass Preview & Checkout (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            
            {/* The Physical Holographic Badge Card */}
            <div className="relative aspect-[1/1.4] max-w-sm mx-auto w-full bg-gradient-to-b from-[#18181a] to-[#0d0d0f] border border-carbon-border p-6 rounded-md shadow-2xl flex flex-col justify-between overflow-hidden group">
              
              {/* Top Lanyard Punch hole */}
              <div className="w-12 h-2.5 bg-carbon rounded-full mx-auto border border-carbon-border mb-4"></div>

              {/* Shimmer holographic film layer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

              {/* Top Badge Header */}
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="block font-bold text-lg tracking-tighter uppercase font-sans text-paper" style={{ fontVariationSettings: '"wdth" 120, "wght" 900' }}>
                      FORM SHIFT
                    </span>
                    <span className="block text-[9px] tracking-widest uppercase font-mono text-vermilion font-bold">
                      Berlin // 17–19 SEP 2027
                    </span>
                  </div>
                  <div className="px-2 py-1 bg-vermilion text-paper text-[10px] font-mono font-bold uppercase tracking-wider">
                    {selectedTier.badge}
                  </div>
                </div>

                {/* Attendee Name dynamically rendered */}
                <div className="pt-4 border-t border-carbon-border/70">
                  <div className="text-[9px] font-mono uppercase tracking-wider text-paper-muted mb-1">
                    Accredited Attendee
                  </div>
                  <h4 
                    className="text-2xl font-bold uppercase tracking-tight text-paper truncate font-sans"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
                  >
                    {attendeeName || 'Alex Mercer'}
                  </h4>
                  <div className="text-[11px] font-mono text-paper-muted uppercase tracking-wider mt-0.5">
                    Kraftwerk All-Access Pass
                  </div>
                </div>
              </div>

              {/* Center Discipline Icons */}
              <div className="flex justify-between py-4 border-y border-carbon-border/50 text-[10px] font-mono uppercase tracking-widest text-paper-dim">
                <span>Motion</span>
                <span>•</span>
                <span>Type</span>
                <span>•</span>
                <span>Space</span>
                <span>•</span>
                <span>Code</span>
              </div>

              {/* Bottom Badge Barcode & Security Hologram */}
              <div className="flex justify-between items-end">
                <div className="flex flex-col gap-1">
                  {/* Procedural barcode stripes */}
                  <div className="flex items-end gap-[2.5px] h-9">
                    {[16, 24, 12, 32, 28, 14, 20, 36, 18, 30, 22, 26, 14, 34, 20, 28, 16, 24].map((h, bIdx) => (
                      <div 
                        key={bIdx} 
                        className="w-[3px] bg-paper-dim" 
                        style={{ height: `${h}px` }}
                      ></div>
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-paper-muted tracking-wider">
                    FS27-KW-{Math.abs(attendeeName.split('').reduce((acc, c) => acc + c.charCodeAt(0), 1024))}
                  </span>
                </div>

                <div className="w-12 h-12 border border-carbon-border bg-carbon flex items-center justify-center p-1">
                  <div className="w-full h-full bg-vermilion/20 flex items-center justify-center text-[10px] font-mono text-vermilion font-bold">
                    VALID
                  </div>
                </div>
              </div>

            </div>

            {/* Order Summary & Final Registration Trigger */}
            <div className="p-6 bg-carbon-surface/80 border border-carbon-border flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-paper-muted">{selectedTier.name} × {quantity}</span>
                <span className="text-paper font-bold">{currentPrice.symbol}{totalPrice}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-carbon-border/60">
                <span className="text-paper-muted">Estimated Tax (19% VAT included)</span>
                <span className="text-paper-dim">{currentPrice.symbol}{(totalPrice * 0.19 / 1.19).toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-xs font-mono uppercase tracking-widest text-paper-muted font-bold">Total Due:</span>
                <span className="text-2xl sm:text-3xl font-mono font-bold text-vermilion">
                  {currentPrice.symbol}{totalPrice}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 text-xs font-mono uppercase tracking-widest font-bold bg-paper text-carbon hover:bg-vermilion hover:text-paper transition-colors duration-300 flex items-center justify-center gap-2 mt-2 focus:outline-none"
              >
                {isCheckingOut ? (
                  <span>Processing Registration...</span>
                ) : (
                  <>
                    <span>Complete Registration</span>
                    <span>→</span>
                  </>
                )}
              </button>

              <div className="text-[10px] font-mono text-paper-muted text-center leading-relaxed">
                Free refund cancellation up to 30 days prior to event. Tickets are transferable.
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal */}
      {checkoutComplete && (
        <div className="fixed inset-0 z-50 bg-carbon/95 backdrop-blur-xl flex items-center justify-center p-6 animate-fadeIn">
          <div className="max-w-lg w-full bg-carbon-surface border border-vermilion p-8 relative flex flex-col gap-6 text-center">
            
            <div className="w-14 h-14 bg-vermilion text-paper mx-auto flex items-center justify-center text-2xl font-bold font-mono">
              ✓
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-vermilion font-bold mb-1">
                Pass Confirmed // Order #FS-2027-{Math.floor(100000 + Math.random() * 900000)}
              </div>
              <h3 
                className="text-3xl font-bold uppercase tracking-tight text-paper mb-2 font-sans"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
              >
                Welcome to FORM SHIFT
              </h3>
              <p className="text-xs text-paper-dim font-sans leading-relaxed">
                Your accreditation for <span className="text-paper font-semibold">{attendeeName}</span> ({selectedTier.name}) has been reserved. Check your inbox for the digital wallet pass and venue access credentials.
              </p>
            </div>

            <div className="p-4 bg-carbon border border-carbon-border text-xs font-mono text-paper-muted text-left flex flex-col gap-2">
              <div className="flex justify-between">
                <span>VENUE:</span>
                <span className="text-paper">Kraftwerk Berlin</span>
              </div>
              <div className="flex justify-between">
                <span>DATES:</span>
                <span className="text-paper">17–19 September 2027</span>
              </div>
              <div className="flex justify-between">
                <span>STATUS:</span>
                <span className="text-vermilion font-bold">PAID & VERIFIED</span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutComplete(false)}
              className="w-full py-3.5 bg-paper text-carbon font-mono text-xs uppercase tracking-widest font-bold hover:bg-vermilion hover:text-paper transition-colors"
            >
              Close Window
            </button>

          </div>
        </div>
      )}
    </section>
  )
}
