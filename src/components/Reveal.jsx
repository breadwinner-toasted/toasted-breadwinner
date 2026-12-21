import { motion } from 'framer-motion'

// Scroll-triggered pop-in
export default function Reveal({ children, delay = 0, className = '', y = 60, rotate = 0, as = 'div' }) {
  const C = motion[as]
  return (
    <C
      className={className}
      initial={{ opacity: 0, y, rotate: rotate * 2, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 180, damping: 16, delay }}
    >
      {children}
    </C>
  )
}
