import { motion } from 'framer-motion'
import config from '../config.js'
import Mascot from './Mascot.jsx'
import Reveal from './Reveal.jsx'
import { SOCIALS } from './Socials.jsx'
import { Crumb, ToastSlice } from './Props.jsx'

const BLURB = {
  x: 'Memes, updates and duck noises. Mostly duck noises.',
  telegram: 'The break room. Bring snacks. Complain about Mondays.',
}

export default function Community() {
  return (
    <section id="community" className="relative overflow-hidden bg-lime py-24 sm:py-32">
      <div className="dots-faint pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* raining toast */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute top-0"
          style={{ left: `${6 + i * 12}%`, width: i % 3 === 0 ? 46 : 28 }}
          initial={{ y: -120 }}
          animate={{ y: ['-10vh', '110vh'], rotate: [0, i % 2 ? 360 : -360] }}
          transition={{ duration: 9 + (i % 4) * 2, repeat: Infinity, delay: i * 1.3, ease: 'linear' }}
          aria-hidden="true"
        >
          {i % 3 === 0 ? <ToastSlice className="w-full opacity-60" /> : <Crumb className="w-full opacity-60" />}
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <span className="sticker mb-5 -rotate-3 bg-cream">Community</span>
              <h2 className="font-display text-[15vw] uppercase leading-[0.88] sm:text-8xl lg:text-[7.5rem]">
                Join the <span className="outline-text block -rotate-2 text-corp">unemployed.</span>
              </h2>
              <p className="mt-6 max-w-lg text-xl font-bold">
                No standups. No performance reviews. No &quot;quick sync&quot;. Just ducks, bread and memes.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {SOCIALS.map(({ key, label, Icon, url }, i) => {
                const href = url()
                const inner = (
                  <>
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-[3px] border-ink bg-ink text-lime">
                      <Icon className="h-8 w-8" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-3xl uppercase leading-none">
                        {label.split(' ')[0]} {!href && <span className="align-middle text-sm">· soon</span>}
                      </span>
                      <span className="mt-1 block text-sm font-bold leading-snug">{BLURB[key]}</span>
                    </span>
                  </>
                )
                const cls = `card flex items-center gap-4 p-5 ${i === 0 ? 'bg-cream' : 'bg-toast'}`
                return (
                  <Reveal key={key} delay={0.1 + i * 0.1} rotate={i ? 1.5 : -1.5}>
                    {href ? (
                      <motion.a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Join Breadwinner on ${label}`}
                        className={cls}
                        whileHover={{ y: -8, rotate: i ? -2 : 2, boxShadow: '12px 12px 0 0 #101010' }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                      >
                        {inner}
                      </motion.a>
                    ) : (
                      <div className={`${cls} cursor-not-allowed opacity-80`} aria-disabled="true" role="link" aria-label={`${label} link coming soon`}>
                        {inner}
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </div>
          </div>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <motion.div
              className="absolute -left-4 top-6 z-10 rotate-[-8deg] rounded-2xl border-[3px] border-ink bg-cream px-4 py-2 font-display text-xl uppercase shadow-brutal"
              animate={{ rotate: [-8, -3, -8] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Out of office 🌴
            </motion.div>
            <motion.div
              animate={{ y: [0, -16, 0], rotate: [2, -2, 2] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="absolute inset-[8%] rounded-full border-[4px] border-ink bg-cream shadow-brutal-lg" aria-hidden="true" />
              <Mascot className="relative w-full" alt="Toasted, finally free" />
            </motion.div>
            <p className="sr-only">{config.token.tagline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
