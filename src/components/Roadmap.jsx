import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal.jsx'
import { AlarmClock, CoffeeCup, DollarBill, ToastSlice } from './Props.jsx'

const PHASES = [
  {
    n: 1,
    title: 'Clock In',
    time: '09:00',
    Icon: AlarmClock,
    bg: 'bg-cream',
    items: ['Token launch', 'Social media launch', 'Community building'],
    quip: 'Badge scanned. Soul not found.',
  },
  {
    n: 2,
    title: 'Lunch Break',
    time: '12:30',
    Icon: ToastSlice,
    bg: 'bg-toast',
    items: ['Community meme competitions', 'Sticker packs', 'Original animated content'],
    quip: 'Ate toast. Felt weird about it.',
  },
  {
    n: 3,
    title: 'Quiet Quitting',
    time: '15:00',
    Icon: CoffeeCup,
    bg: 'bg-lime',
    items: ['Community collaborations', 'Merchandise concepts', 'More duck adventures'],
    quip: 'Camera off. Mic off. Brain off.',
  },
  {
    n: 4,
    title: 'Resignation Letter',
    time: '17:01',
    Icon: DollarBill,
    bg: 'bg-corp text-cream',
    items: ['Community-led initiatives', 'Expand the Toasted universe', 'Finally take a nap'],
    quip: '"Per my last email: bye."',
  },
]

export default function Roadmap() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section id="roadmap" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <span className="sticker mb-5 -rotate-2 bg-toast">Roadmap · proposed</span>
          <h2 className="h-section">
            The escape from <span className="whitespace-nowrap text-corp">9–5</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg font-medium">
            A plan, not a promise. Toasted is a duck, not a financial advisor.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          {/* timeline rail */}
          <div className="absolute bottom-0 left-6 top-0 w-3 rounded-full border-[3px] border-ink bg-cream md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
            <motion.div className="h-full w-full origin-top rounded-full bg-corp" style={{ scaleY: progress }} />
          </div>

          <ol className="space-y-12">
            {PHASES.map((p, i) => {
              const left = i % 2 === 0
              return (
                <li key={p.n} className="relative grid md:grid-cols-2 md:gap-16">
                  {/* node */}
                  <motion.div
                    className="absolute left-6 top-6 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-[4px] border-ink bg-lime font-display text-2xl shadow-brutal-sm md:left-1/2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                    aria-hidden="true"
                  >
                    {p.n}
                  </motion.div>

                  <Reveal
                    rotate={left ? -1 : 1}
                    className={`ml-14 md:ml-0 ${left ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'}`}
                  >
                    <motion.article
                      className={`card relative p-6 sm:p-8 ${p.bg}`}
                      whileHover={{ rotate: left ? 1 : -1, y: -6 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                    >
                      <motion.div
                        className="absolute -right-4 -top-8 w-20 sm:w-24"
                        animate={{ rotate: [-8, 8, -8], y: [0, -6, 0] }}
                        transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                        aria-hidden="true"
                      >
                        <p.Icon className="w-full" />
                      </motion.div>
                      <p className="font-display text-sm uppercase tracking-widest opacity-80">
                        Phase {p.n} · {p.time}
                      </p>
                      <h3 className="mt-1 pr-16 font-display text-3xl uppercase sm:text-4xl">{p.title}</h3>
                      <ul className="mt-4 space-y-2">
                        {p.items.map((it) => (
                          <li key={it} className="flex items-start gap-3 text-lg font-bold">
                            <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-md border-[3px] border-ink bg-cream text-xs text-ink" aria-hidden="true" />
                            {it}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5 border-t-[3px] border-dashed border-current pt-3 font-medium italic opacity-90">{p.quip}</p>
                    </motion.article>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
