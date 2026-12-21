# Breadwinner ($TOASTED) — website

React + Vite + Tailwind CSS + Framer Motion.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # serve the build
```

## Edit everything in one file: `src/config.js`

- **Token**: `contractAddress`, `contractVerified`, `tradingUrl`, `chartUrl`, `explorerUrl`
- **Tokenomics**: `totalSupply`, `blockchain`, `taxes`, `liquidity` (blank = shows "TBA")
- **Socials**: `x`, `telegram` (blank = "soon" state, no dead links)
- **SEO**: `siteUrl`, `title`, `description`, `ogImage`, `twitterHandle` (injected into `index.html` at build time)

### Purchase-link safety switch
Every "Get $TOASTED" button stays disabled until **all three** are set:
`contractAddress`, `tradingUrl`, and `contractVerified: true`.
The copy button turns on once a `contractAddress` exists.

## Assets (`public/`)
- `mascot.webp` / `mascot.png` — the original artwork with its background removed (the image itself is unchanged).
  Blinking and sleeping eyes come from an SVG eyelid overlay drawn to match the artwork, in `src/components/Mascot.jsx`.
- `og-image.png` — 1200×630 social sharing preview
- `favicon.png`, `apple-touch-icon.png`

## Structure
```
src/
  config.js                 <- all editable token/social/SEO data
  App.jsx                   <- page layout + loader
  components/
    Loader.jsx              toaster pops toast (loading screen)
    Navbar.jsx              sticky nav + mobile menu
    Hero.jsx                headline, CTAs, CA copy, floating props
    Marquee.jsx             scrolling ticker
    About.jsx               "Meet Toasted" comic panels
    Tokenomics.jsx          4 cards, from config
    Roadmap.jsx             4 phases, scroll-progress timeline
    MemeFactory.jsx         canvas meme generator + PNG download
    Community.jsx           X / Telegram
    Footer.jsx              links + disclaimer
    Confetti.jsx            breadcrumb confetti on copy
    Mascot.jsx, Props.jsx, Button.jsx, Reveal.jsx, Socials.jsx, ContractAddress.jsx
```

Animations follow the visitor's "reduce motion" setting.

## Deployment (GitHub Pages)
Live at https://breadwinner.lol (custom domain, set by `public/CNAME`)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to the
`gh-pages` branch. GitHub Pages serves that branch (Settings → Pages → Deploy from a branch → `gh-pages` / root).
To update the site: edit `src/config.js` (or anything else), commit, push to `main`.
