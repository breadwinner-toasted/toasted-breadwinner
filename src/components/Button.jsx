import { motion } from 'framer-motion'

const spring = { type: 'spring', stiffness: 500, damping: 14 }

/**
 * Spring-loaded neo-brutalist button. Renders <a> when href is given.
 * When `disabled`, renders a non-interactive element with an explanatory label.
 */
export default function Button({ href, onClick, children, className = '', color = 'bg-toast', disabled = false, disabledLabel, external, ...rest }) {
  if (disabled) {
    return (
      <span
        role={external ? 'link' : 'button'}
        aria-disabled="true"
        title={disabledLabel}
        className={`btn btn-disabled ${color} ${className}`}
        {...rest}
      >
        {children}
      </span>
    )
  }
  const Comp = href ? motion.a : motion.button
  const linkProps = href
    ? { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
    : { type: 'button', onClick }
  return (
    <Comp
      {...linkProps}
      {...rest}
      className={`btn ${color} ${className}`}
      whileHover={{ y: -4, rotate: -2, scale: 1.04, boxShadow: '10px 10px 0 0 #101010' }}
      whileTap={{ y: 3, scale: 0.97, boxShadow: '1px 1px 0 0 #101010' }}
      transition={spring}
    >
      {children}
    </Comp>
  )
}
