import { motion } from 'framer-motion'
import { Toaster } from './Props.jsx'

// Toast popping out of a toaster.
export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-lime dots-faint"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-56 w-64">
        {/* the toast — duck face slice */}
        <motion.div
          className="absolute left-1/2 top-[38%] z-0 w-28 -translate-x-1/2"
          initial={{ y: 40 }}
          animate={{ y: [40, 40, -120, -100, -110], rotate: [0, 0, -12, 8, -4] }}
          transition={{ duration: 1.3, times: [0, 0.45, 0.7, 0.85, 1], repeat: Infinity, repeatDelay: 0.3 }}
        >
          <img src="mascot.webp" alt="" className="w-full" width="900" height="900" />
        </motion.div>
        <motion.div
          className="absolute bottom-0 left-0 z-10 w-full"
          animate={{ x: [0, -3, 3, -2, 0, 0], y: [0, 0, 0, 0, 4, 0] }}
          transition={{ duration: 1.3, times: [0, 0.1, 0.2, 0.3, 0.6, 0.7], repeat: Infinity, repeatDelay: 0.3 }}
        >
          <Toaster className="w-full" />
        </motion.div>
      </div>
      <p className="mt-8 font-display text-3xl uppercase text-ink">Clocking in<span className="animate-pulse">...</span></p>
      <p className="mt-1 font-body text-sm font-medium">Toasting your bread. Please hold.</p>
    </motion.div>
  )
}
