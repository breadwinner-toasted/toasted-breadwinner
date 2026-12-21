import { motion } from 'framer-motion'
import config from '../config.js'
import { TelegramIcon, XIcon } from './Props.jsx'

export const SOCIALS = [
  { key: 'x', label: 'X (Twitter)', Icon: XIcon, url: () => config.socials.x },
  { key: 'telegram', label: 'Telegram', Icon: TelegramIcon, url: () => config.socials.telegram },
]

// Small round social icons
export function SocialIcons({ className = '', dark = false }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {SOCIALS.map(({ key, label, Icon, url }) => {
        const href = url()
        const cls = `grid h-14 w-14 place-items-center rounded-full border-[3px] ${dark ? 'border-cream bg-lime text-ink' : 'border-ink bg-ink text-lime'} shadow-brutal-sm`
        return href ? (
          <motion.a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Breadwinner on ${label}`}
            className={cls}
            whileHover={{ y: -5, rotate: 8, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}
          >
            <Icon className="h-6 w-6" />
          </motion.a>
        ) : (
          <span key={key} className={`${cls} cursor-not-allowed opacity-50`} aria-disabled="true" role="link" aria-label={`${label} link coming soon`} title={`${label} link coming soon`}>
            <Icon className="h-6 w-6" />
          </span>
        )
      })}
    </div>
  )
}
