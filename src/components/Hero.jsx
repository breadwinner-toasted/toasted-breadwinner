import { motion } from 'framer-motion'
import config, { isTradingLive } from '../config.js'
import Button from './Button.jsx'
import Mascot from './Mascot.jsx'
import ContractAddress from './ContractAddress.jsx'
import { SocialIcons } from './Socials.jsx'
import { AlarmClock, CoffeeCup, Crumb, DollarBill, ToastSlice } from './Props.jsx'

// floating props around the mascot: [Component, position classes, size, duration, delay, rotate range]
const FLOATERS = [
  [ToastSlice, 'left-[2%] top-[6%]', 'w-16 sm:w-24', 5.5, 0, 14],
  [DollarBill, 'right-[0%] top-[4%]', 'w-20 sm:w-28', 6.5, 0.6, -16],
  [CoffeeCup, 'left-[-2%] bottom-[22%]', 'w-14 sm:w-20', 5, 1.1, 10],
  [AlarmClock, 'right-[-2%] bottom-[30%]', 'w-16 sm:w-24', 4.6, 0.3, -12],
  [DollarBill, 'left-[18%] bottom-[2%]', 'w-14 sm:w-20', 7, 1.6, 20],
  [ToastSlice, 'right-[14%] bottom-[4%]', 'w-12 sm:w-16', 6, 0.9, -20],
  [Crumb, 'left-[30%] top-[0%]', 'w-6 sm:w-8', 4, 0.2, 40],
  [Crumb, 'right-[30%] top-[14%]', 'w-5 sm:w-7', 3.6, 1.3, -40],
  [Crumb, 'left-[8%] top-[48%]', 'w-5 sm:w-6', 4.4, 0.7, 30],
]

const word = {
  hidden: { y: 80, opacity: 0, rotate: 6 },
  show: (i) => ({ y: 0, opacity: 1, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 16, delay: 0.15 + i * 0.09 } }),
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-lime pb-14 pt-28 sm:pt-32">
      <div className="dots-faint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.2fr_1fr] lg:gap-6">
        {/* Copy */}
        <div className="relative z-10 flex min-w-0 flex-col items-start">
          <motion.span
            className="sticker mb-5 bg-cream"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.1 }}
          >
            🦆 {config.token.tagline}
          </motion.span>

          <h1 className="font-display uppercase leading-[0.88] text-ink">
            <span className="block whitespace-nowrap text-[12vw] sm:text-[5.3rem] lg:text-[4.7rem] xl:text-[6rem]">
              {['Get', 'bread.'].map((w, i) => (
                <motion.span key={w} custom={i} variants={word} initial="hidden" animate="show" className="mr-[0.2em] inline-block">
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block whitespace-nowrap text-[12vw] sm:text-[5.3rem] lg:text-[4.7rem] xl:text-[6rem]">
              <motion.span custom={2} variants={word} initial="hidden" animate="show" className="mr-[0.2em] inline-block">
                Get
              </motion.span>
              <motion.span
                custom={3}
                variants={word}
                initial="hidden"
                animate="show"
                className="outline-text inline-block -rotate-2 rounded-2xl bg-corp px-3 text-cream shadow-brutal"
              >
                $TOASTED.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-6 max-w-lg text-xl font-bold sm:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Underpaid. Overworked. <span className="bg-toast px-1">Slightly burnt.</span>
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <Button
              href={isTradingLive ? config.token.tradingUrl : undefined}
              external
              disabled={!isTradingLive}
              disabledLabel="Trading link disabled until a verified contract address is published"
              color="bg-corp text-cream"
              className="text-xl"
            >
              Get {config.token.symbol}
              {!isTradingLive && <span className="rounded-full bg-cream px-2 text-xs text-ink">soon</span>}
            </Button>
            <Button href="#community" color="bg-cream" className="text-xl">
              Join Community
            </Button>
          </motion.div>

          <motion.div
            className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <ContractAddress />
            <SocialIcons />
          </motion.div>
        </div>

        {/* Mascot */}
        <div className="relative mx-auto aspect-square w-[88%] max-w-[560px] lg:w-full">
          <motion.div
            className="absolute inset-[6%] rounded-full border-[4px] border-ink bg-toast shadow-brutal-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ scale: { type: 'spring', stiffness: 160, damping: 14, delay: 0.2 }, rotate: { duration: 60, repeat: Infinity, ease: 'linear' } }}
            aria-hidden="true"
          >
            {/* sunburst */}
            <svg viewBox="0 0 200 200" className="h-full w-full opacity-30">
              {Array.from({ length: 16 }).map((_, i) => (
                <path key={i} d="M100 100 L96 0 L104 0 Z" fill="#101010" transform={`rotate(${i * 22.5} 100 100)`} />
              ))}
            </svg>
          </motion.div>

          <motion.div
            className="absolute inset-0"
            initial={{ y: 200, opacity: 0, rotate: 10 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 140, damping: 13, delay: 0.35 }}
          >
            <motion.div
              className="h-full w-full"
              animate={{ y: [0, -18, 0], rotate: [-1.5, 1.5, -1.5], scaleY: [1, 1.02, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.04, rotate: -3 }}
            >
              <Mascot className="h-full w-full drop-shadow-[8px_10px_0_rgba(16,16,16,0.9)]" eager />
            </motion.div>
          </motion.div>

          {FLOATERS.map(([C, pos, size, dur, delay, rot], i) => (
            <motion.div
              key={i}
              className={`absolute ${pos} ${size} z-10`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, y: [0, -22, 0], rotate: [0, rot, 0] }}
              transition={{
                opacity: { delay: 0.6 + i * 0.07 },
                scale: { delay: 0.6 + i * 0.07, type: 'spring', stiffness: 300, damping: 12 },
                y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
                rotate: { duration: dur * 1.2, repeat: Infinity, ease: 'easeInOut', delay },
              }}
              aria-hidden="true"
            >
              <C className="h-auto w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
