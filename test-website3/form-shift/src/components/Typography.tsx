import { useEffect, useRef } from 'react'
import { twMerge } from 'tailwind-merge'
import gsap from 'gsap'

interface Props {
  text: string
  className?: string
  weight?: number
  stretch?: number
  animate?: boolean
}

export function SplitText({ text, className, weight = 900, stretch = 125, animate = false }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate || !containerRef.current) return
    
    const chars = containerRef.current.querySelectorAll('.char')
    gsap.fromTo(chars, 
      { 
        fontVariationSettings: '"wght" 100, "wdth" 62',
        opacity: 0,
        y: 50
      },
      { 
        fontVariationSettings: `"wght" ${weight}, "wdth" ${stretch}`,
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.05,
        ease: 'expo.out'
      }
    )
  }, [animate, weight, stretch])

  return (
    <div ref={containerRef} className={twMerge('flex', className)} style={{ fontVariationSettings: `"wght" ${weight}, "wdth" ${stretch}` }}>
      {text.split('').map((char, i) => (
        <span key={i} className="char inline-block whitespace-pre">
          {char}
        </span>
      ))}
    </div>
  )
}
