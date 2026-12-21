import { motion } from 'framer-motion'
import config, { tba } from '../config.js'
import Reveal from './Reveal.jsx'

const CARDS = [
  { key: 'totalSupply', label: 'Total Supply', emoji: '🍞', note: 'Loaves in the oven', bg: 'bg-toast' },
  { key: 'blockchain', label: 'Blockchain', emoji: '⛓️', note: 'Where the bread lives', bg: 'bg-cream' },
  { key: 'taxes', label: 'Token Taxes', emoji: '🧾', note: 'The HR deduction', bg: 'bg-lime' },
  { key: 'liquidity', label: 'Liquidity Status', emoji: '🔒', note: 'Bread in the vault', bg: 'bg-corp text-cream' },
]

export default function Tokenomics() {
  const allTba = CARDS.every((c) => !config.tokenomics[c.key])
  return (
    <section id="tokenomics" className="relative overflow-hidden border-y-[4px] border-ink bg-lime py-24 sm:py-32">
      <div className="dots-faint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <span className="sticker mb-5 rotate-2 bg-cream">Tokenomics</span>
          <h2 className="h-section">The bread breakdown</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg font-medium">
            No spreadsheets were harmed. Toasted refuses to open Excel after 5pm.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => {
            const value = tba(config.tokenomics[c.key])
            return (
              <Reveal key={c.key} delay={i * 0.08} rotate={i % 2 ? 1.5 : -1.5}>
                <motion.article
                  className={`card flex h-full flex-col justify-between p-6 ${c.bg}`}
                  whileHover={{ y: -10, rotate: i % 2 ? -2 : 2, boxShadow: '12px 12px 0 0 #101010' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl border-[3px] border-ink bg-cream text-3xl shadow-brutal-sm" aria-hidden="true">
                      {c.emoji}
                    </span>
                    <span className="font-display text-5xl opacity-20" aria-hidden="true">0{i + 1}</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-2xl uppercase">{c.label}</h3>
                    <p className={`mt-1 break-words font-display text-4xl uppercase ${value === 'TBA' ? 'opacity-70' : ''}`}>{value}</p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-wide opacity-80">{c.note}</p>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>

        {allTba && (
          <Reveal className="mx-auto mt-10 max-w-2xl">
            <p className="rounded-2xl border-[3px] border-dashed border-ink bg-cream px-5 py-4 text-center font-medium">
              📝 Token details will be published here once finalised. Until then, everything is <strong>TBA</strong> — if
              someone shows you numbers before this page does, be suspicious.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
