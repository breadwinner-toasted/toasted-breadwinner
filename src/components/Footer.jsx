import config from '../config.js'
import { SocialIcons } from './Socials.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t-[4px] border-ink bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-full border-[3px] border-cream bg-lime">
              <img src="mascot.webp" alt="" className="h-[115%] w-[115%] max-w-none translate-y-[6%]" width="900" height="900" loading="lazy" />
            </span>
            <div>
              <p className="font-display text-4xl uppercase leading-none text-lime">Breadwinner</p>
              <p className="mt-1 font-display text-xl uppercase text-toast">{config.token.symbol}</p>
              <p className="mt-1 text-sm font-medium opacity-80">{config.token.tagline}</p>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 font-display text-lg uppercase">
            {['About', 'Tokenomics', 'Roadmap', 'Memes', 'Community'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-lime">{l}</a>
            ))}
            <a href="#top" className="text-toast hover:text-lime">Back to top ↑</a>
          </nav>
          <SocialIcons dark />
        </div>

        <div className="mt-12 rounded-2xl border-[3px] border-dashed border-cream/40 p-5 text-sm leading-relaxed text-cream/80">
          <p className="font-display text-base uppercase tracking-wide text-corp">Disclaimer — please read</p>
          <p className="mt-2">
            {config.token.symbol} is a speculative meme token created for entertainment and community purposes only. It has no
            intrinsic value, no expectation of financial return, and comes with no guarantee of any kind. It is not an investment
            product, security or financial instrument, and nothing on this website is financial, investment, legal or tax advice.
            Crypto assets are highly volatile and you could lose everything you put in. Always verify the official contract
            address, do your own research, and never spend more than you can afford to lose. Toasted is a cartoon duck and cannot
            give you a raise.
          </p>
        </div>

        <p className="mt-8 text-center text-sm font-medium text-cream/60">
          © {year} Breadwinner. Made with burnt toast and zero PTO. 🦆🍞
        </p>
      </div>
    </footer>
  )
}
