import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const Ctx = createContext(() => {})
export const useCrumbConfetti = () => useContext(Ctx)

const COLORS = ['#FFB637', '#C9741A', '#FFCB63', '#E89A2E', '#FFF8E7']
const EMOJI = ['🍞', '🥖', '🦆', '💸']

// Breadcrumb confetti bursting from a screen point.
export function ConfettiProvider({ children }) {
  const [bursts, setBursts] = useState([])

  const fire = useCallback((x, y) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = Math.random().toString(36).slice(2)
    const pieces = Array.from({ length: 34 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2
      const dist = 90 + Math.random() * 190
      const isEmoji = i % 6 === 0
      return {
        i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 80,
        rot: (Math.random() - 0.5) * 540,
        size: isEmoji ? 22 + Math.random() * 10 : 8 + Math.random() * 12,
        color: COLORS[i % COLORS.length],
        emoji: isEmoji ? EMOJI[i % EMOJI.length] : null,
        radius: `${40 + Math.random() * 20}% ${50 + Math.random() * 20}% ${40 + Math.random() * 30}% ${50 + Math.random() * 20}%`,
      }
    })
    setBursts((b) => [...b, { id, x, y, pieces }])
    setTimeout(() => setBursts((b) => b.filter((z) => z.id !== id)), 1600)
  }, [])

  return (
    <Ctx.Provider value={fire}>
      {children}
      <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
        <AnimatePresence>
          {bursts.map((b) =>
            b.pieces.map((p) => (
              <motion.span
                key={b.id + p.i}
                className="absolute"
                style={{ left: b.x, top: b.y }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
                animate={{ x: p.dx, y: [0, p.dy, p.dy + 260], opacity: [1, 1, 0], rotate: p.rot, scale: 1 }}
                transition={{ duration: 1.4, ease: [0.2, 0.7, 0.4, 1], times: [0, 0.45, 1] }}
              >
                {p.emoji ? (
                  <span style={{ fontSize: p.size }}>{p.emoji}</span>
                ) : (
                  <span
                    className="block border-2 border-ink"
                    style={{ width: p.size, height: p.size * 0.8, background: p.color, borderRadius: p.radius }}
                  />
                )}
              </motion.span>
            )),
          )}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}
