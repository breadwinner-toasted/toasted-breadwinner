import { motion } from 'framer-motion'
import Mascot from './Mascot.jsx'
import Reveal from './Reveal.jsx'
import { CoffeeCup, Computer, Desk, Wallet, Zzz } from './Props.jsx'

function Bubble({ children, className = '' }) {
  return (
    <div className={`absolute z-20 rounded-2xl border-[3px] border-ink bg-cream px-3 py-1.5 font-display text-sm uppercase leading-tight shadow-brutal-sm sm:text-base ${className}`}>
      {children}
    </div>
  )
}

function Panel({ caption, bg, children, delay, rotate }) {
  return (
    <Reveal delay={delay} rotate={rotate} className="card overflow-hidden !bg-ink p-[4px]">
      <div className="rounded-t-[22px] border-b-[4px] border-ink bg-toast px-4 py-2 font-display text-lg uppercase">{caption}</div>
      <div className={`relative h-72 overflow-hidden rounded-b-[22px] ${bg} sm:h-80`}>{children}</div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="dots-faint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <span className="sticker mb-5 -rotate-3 bg-lime">Meet Toasted</span>
            <h2 className="h-section">
              Just a duck trying to make some <span className="text-corp">bread.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="card bg-cream p-6 sm:p-8">
            <p className="text-lg font-medium leading-relaxed sm:text-xl">
              Meet <strong>Toasted</strong>. A corporate duck who spent his entire life working a 9–5, only to realise he
              couldn&apos;t afford the bread around his own head. Now he&apos;s officially <span className="bg-toast px-1 font-bold">burnt out</span> and
              bringing the entire internet with him.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {/* Panel 1 — asleep at work */}
          <Panel caption="Exhibit A: 9:47 AM" bg="bg-[#9EC8FF]" delay={0} rotate={-1.5}>
            <div className="absolute inset-0 dots-faint" />
            <Bubble className="left-3 top-3 -rotate-3">&quot;Just resting my eyes&quot;</Bubble>
            <motion.div
              className="absolute bottom-10 left-1/2 w-52 -translate-x-1/2"
              animate={{ rotate: [12, 16, 12], y: [0, 4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Mascot asleep className="w-full" alt="Toasted asleep at his desk" />
            </motion.div>
            <motion.div
              className="absolute right-6 top-14 w-16"
              animate={{ y: [0, -14, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              <Zzz className="w-full" />
            </motion.div>
            <CoffeeCup className="absolute bottom-9 left-4 z-10 w-12 -rotate-[70deg]" />
            <Desk className="absolute bottom-0 left-0 z-10 h-12 w-full" />
          </Panel>

          {/* Panel 2 — empty wallet */}
          <Panel caption="Exhibit B: Payday +1 hr" bg="bg-lime" delay={0.12} rotate={1}>
            <Bubble className="right-3 top-3 rotate-2">&quot;Where did it go??&quot;</Bubble>
            <div className="absolute bottom-0 left-0 w-44 sm:w-48">
              <Mascot className="w-full" alt="Toasted checking his empty wallet" />
            </div>
            <motion.div
              className="absolute bottom-10 right-3 w-36"
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Wallet className="w-full" />
            </motion.div>
            <motion.span
              className="absolute bottom-3 right-6 font-display text-3xl text-corp"
              style={{ WebkitTextStroke: '1.5px #101010' }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              $0.00
            </motion.span>
          </Panel>

          {/* Panel 3 — staring at computer */}
          <Panel caption="Exhibit C: Q4 spreadsheet" bg="bg-toast" delay={0.24} rotate={-1}>
            <div className="absolute inset-0 dots-faint" />
            <Bubble className="left-3 top-3 -rotate-2">&quot;I am the spreadsheet now&quot;</Bubble>
            <div className="absolute bottom-8 right-0 w-52">
              <Computer className="w-full" />
            </div>
            <motion.div
              className="absolute bottom-0 left-[-12px] w-40"
              animate={{ x: [0, 3, 0, -3, 0] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 2.5 }}
            >
              <Mascot blink={false} className="w-full" alt="Toasted staring blankly at his computer" />
            </motion.div>
            <Desk className="absolute bottom-0 left-0 h-10 w-full" />
          </Panel>
        </div>
      </div>
    </section>
  )
}
