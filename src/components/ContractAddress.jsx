import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { useCrumbConfetti } from './Confetti.jsx'
import { CopyIcon } from './Props.jsx'

export default function ContractAddress({ className = '' }) {
  const fire = useCrumbConfetti()
  const [copied, setCopied] = useState(false)
  const ca = config.token.contractAddress
  const hasCA = Boolean(ca)

  const copy = async (e) => {
    if (!hasCA) return
    const rect = e.currentTarget.getBoundingClientRect()
    try {
      await navigator.clipboard.writeText(ca)
    } catch {
      // fallback for older browsers / non-secure contexts
      const ta = document.createElement('textarea')
      ta.value = ca
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    fire(rect.left + rect.width / 2, rect.top + rect.height / 2)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className={`flex w-full max-w-xl items-stretch overflow-hidden rounded-2xl border-[3px] border-ink bg-cream shadow-brutal ${className}`}>
      <span className="flex items-center border-r-[3px] border-ink bg-ink px-3 font-display text-lg text-lime">CA</span>
      <code className="flex min-w-0 flex-1 items-center truncate px-3 py-3 font-body text-sm font-bold sm:text-base" title={hasCA ? ca : undefined}>
        {hasCA ? ca : 'TBA — revealed at launch'}
      </code>
      <motion.button
        type="button"
        onClick={copy}
        disabled={!hasCA}
        aria-label={hasCA ? 'Copy contract address' : 'Contract address not available yet'}
        className="relative flex min-w-[96px] items-center justify-center gap-1 border-l-[3px] border-ink bg-toast px-3 font-display uppercase disabled:cursor-not-allowed disabled:bg-[#e5dcc6] disabled:text-ink/60"
        whileTap={hasCA ? { scale: 0.92 } : undefined}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'y' : 'n'}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            className="flex items-center gap-1"
          >
            {copied ? 'Copied!' : (<><CopyIcon className="h-4 w-4" /> {hasCA ? 'Copy' : 'Soon'}</>)}
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <span className="sr-only" aria-live="polite">{copied ? 'Contract address copied' : ''}</span>
    </div>
  )
}
