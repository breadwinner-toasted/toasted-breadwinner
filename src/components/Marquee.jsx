const TEXT = ['GET BREAD 🍞', 'STAY TOASTED 🦆', 'I HATE MONDAYS', 'NO MORE 9–5']

function Row({ reverse = false, className = '' }) {
  const items = [...TEXT, ...TEXT, ...TEXT]
  return (
    <div className={`flex overflow-hidden border-y-[4px] border-ink py-3 ${className}`}>
      <div className={`marquee-track flex shrink-0 whitespace-nowrap ${reverse ? 'reverse' : ''}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
            {items.map((t, i) => (
              <span key={i} className="px-4 font-display text-2xl uppercase sm:text-4xl">
                {t} <span className="pl-4">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative z-10 -my-4 overflow-hidden py-6" role="marquee" aria-label="Get bread, stay toasted, I hate Mondays, no more 9 to 5">
      <Row className="-rotate-2 scale-[1.03] bg-ink text-lime" />
      <Row reverse className="-mt-2 rotate-1 scale-[1.03] bg-corp text-cream" />
    </div>
  )
}
