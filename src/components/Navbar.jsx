import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config, { isTradingLive } from '../config.js'
import Button from './Button.jsx'

const LINKS = [
  ['About', '#about'],
  ['Tokenomics', '#tokenomics'],
  ['Roadmap', '#roadmap'],
  ['Memes', '#memes'],
  ['Community', '#community'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border-[3px] border-ink bg-cream py-2 pl-2 pr-2 transition-shadow duration-200 sm:pr-3 ${
          scrolled ? 'shadow-brutal' : 'shadow-brutal-sm'
        }`}
      >
        <a href="#top" className="group flex items-center gap-2" aria-label="Breadwinner home">
          <motion.span
            className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-lime"
            whileHover={{ rotate: [-8, 8, -4, 0] }}
            transition={{ duration: 0.4 }}
          >
            <img src="mascot.webp" alt="" className="h-[115%] w-[115%] max-w-none translate-y-[6%] object-contain" width="900" height="900" />
          </motion.span>
          <span className="font-display text-xl uppercase leading-none sm:text-2xl">
            Breadwinner <span className="block text-sm text-corp sm:inline sm:text-2xl">{config.token.symbol}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="rounded-full px-4 py-2 font-display text-lg uppercase transition-colors hover:bg-lime"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            href={isTradingLive ? config.token.tradingUrl : undefined}
            external
            disabled={!isTradingLive}
            disabledLabel="Trading link disabled until a verified contract address is published"
            className="hidden !px-5 !py-2 sm:inline-flex"
            color="bg-corp text-cream"
          >
            Get {config.token.symbol}
          </Button>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-lime lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-4 w-5">
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-ink transition-all ${open ? 'top-[7px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[7px] h-[3px] w-5 rounded bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-ink transition-all ${open ? 'top-[7px] -rotate-45' : 'top-[14px]'}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="card mx-auto mt-3 max-w-7xl p-4 lg:hidden"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
          >
            <ul className="flex flex-col gap-2">
              {LINKS.map(([label, href], i) => (
                <motion.li key={href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl border-[3px] border-ink bg-lime px-4 py-3 font-display text-2xl uppercase shadow-brutal-sm"
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <Button
                  href={isTradingLive ? config.token.tradingUrl : undefined}
                  external
                  disabled={!isTradingLive}
                  disabledLabel="Trading link disabled until a verified contract address is published"
                  className="w-full"
                  color="bg-corp text-cream"
                >
                  Get {config.token.symbol} {!isTradingLive && '· soon'}
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
