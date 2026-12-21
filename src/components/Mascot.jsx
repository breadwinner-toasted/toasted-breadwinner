import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Eyelid shapes drawn in the coordinate space of the original 1254x1254 artwork,
// so they line up exactly with Toasted's eyes at any size.
const LIDS = [
  { fill: 'M296 456 L556 456 L556 488 Q426 514 296 488 Z', line: 'M300 488 Q426 514 552 488' },
  { fill: 'M686 462 L950 472 L950 500 Q818 526 686 494 Z', line: 'M690 494 Q818 526 946 500' },
]

/**
 * Toasted the duck (original artwork) with an SVG eyelid overlay.
 * - blink: blinks at random intervals
 * - asleep: eyes permanently closed
 */
export default function Mascot({ className = '', blink = true, asleep = false, alt = 'Toasted, a tired white duck wearing toast and a red tie', eager = false }) {
  const reduce = useReducedMotion()
  const [closed, setClosed] = useState(asleep)

  useEffect(() => {
    if (asleep || !blink || reduce) return
    let t1, t2
    const loop = () => {
      t1 = setTimeout(() => {
        setClosed(true)
        t2 = setTimeout(() => {
          setClosed(false)
          loop()
        }, 160)
      }, 1800 + Math.random() * 3200)
    }
    loop()
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [asleep, blink, reduce])

  const shut = asleep || closed

  return (
    <div className={`relative ${className}`}>
      <img
        src="mascot.webp"
        alt={alt}
        width="900"
        height="900"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        className="block h-full w-full select-none object-contain"
      />
      <svg viewBox="0 0 1254 1254" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        {LIDS.map((l, i) => (
          <motion.g
            key={i}
            initial={false}
            animate={{ scaleY: shut ? 1 : 0, opacity: shut ? 1 : 0 }}
            transition={{ duration: 0.07 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'top' }}
          >
            <path d={l.fill} fill="#FCFCFA" />
            <path d={l.line} fill="none" stroke="#101010" strokeWidth="13" strokeLinecap="round" />
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
