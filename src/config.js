/**
 * ============================================================
 *  BREADWINNER ($TOASTED) — SITE CONFIGURATION
 *  Edit everything about the token, links and SEO here.
 *  Nothing else in the codebase needs to change.
 * ============================================================
 *
 *  SAFETY SWITCH
 *  Purchase / trading buttons stay DISABLED until ALL of these are true:
 *    1. contractAddress is filled in
 *    2. tradingUrl is filled in
 *    3. contractVerified is set to true (only after you have checked the
 *       address on a block explorer yourself)
 */

const config = {
  token: {
    name: 'Breadwinner',
    symbol: '$TOASTED',
    tagline: 'Born to chill. Forced to get bread.',

    // Paste the real, verified contract address here. Leave '' until launch.
    contractAddress: '',
    // Flip to true only after the address above has been verified.
    contractVerified: false,
    // Where people buy (DEX / launchpad URL). Leave '' until launch.
    tradingUrl: '',
    // Optional: chart / explorer links. Leave '' to hide.
    chartUrl: '',
    explorerUrl: '',
  },

  // Tokenomics cards. Anything left as '' renders as "TBA".
  // Only fill these in with confirmed, final details.
  tokenomics: {
    totalSupply: '', // e.g. '1,000,000,000'
    blockchain: '', // e.g. 'Solana'
    taxes: '', // e.g. '0% buy / 0% sell'
    liquidity: '', // e.g. 'Burned' or 'Locked until 2027'
  },

  // Social links. Leave '' to show a "soon" state instead of a dead link.
  socials: {
    x: '', // e.g. 'https://x.com/yourhandle'
    telegram: '', // e.g. 'https://t.me/yourgroup'
  },

  // SEO + social sharing preview
  seo: {
    siteUrl: 'https://breadwinner-toasted.github.io/toasted-breadwinner-', // your live domain, no trailing slash
    title: 'Breadwinner ($TOASTED) — Born to chill. Forced to get bread.',
    description:
      'Meet Toasted: an exhausted corporate duck with toast on his head. $TOASTED is a community meme token for everyone who is underpaid, overworked and slightly burnt.',
    ogImage: '/og-image.png',
    twitterHandle: '', // e.g. '@yourhandle'
  },
}

export default config

// ---- derived helpers (no need to edit) ----
export const isTradingLive = Boolean(
  config.token.contractAddress && config.token.tradingUrl && config.token.contractVerified,
)
export const tba = (v) => (v && String(v).trim() ? v : 'TBA')
