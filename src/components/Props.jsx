// Hand-drawn style SVG props. Thick black outlines, flat fills, no gradients.
const S = { stroke: '#101010', strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' }

export const ToastSlice = ({ className = '', ...p }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true" {...p}>
    <path {...S} fill="#C9741A" d="M20 50c-14-6-12-34 12-38 14-3 22 4 28 4s14-7 28-4c24 4 26 32 12 38v52c0 6-4 10-10 10H30c-6 0-10-4-10-10z" />
    <path fill="#FFCB63" d="M30 54c-10-5-8-26 8-29 10-2 16 4 22 4s12-6 22-4c16 3 18 24 8 29v46H30z" />
    <ellipse cx="46" cy="44" rx="5" ry="3" fill="#D98A2B" />
    <ellipse cx="74" cy="64" rx="4" ry="3" fill="#D98A2B" />
    <ellipse cx="52" cy="84" rx="5" ry="3" fill="#D98A2B" />
  </svg>
)

export const DollarBill = ({ className = '', ...p }) => (
  <svg viewBox="0 0 140 80" className={className} aria-hidden="true" {...p}>
    <rect {...S} x="6" y="8" width="128" height="64" rx="8" fill="#9BE27A" />
    <rect x="18" y="19" width="104" height="42" rx="5" fill="none" stroke="#101010" strokeWidth="3" strokeDasharray="6 5" />
    <circle {...S} cx="70" cy="40" r="17" fill="#C9F5B0" />
    <text x="70" y="50" textAnchor="middle" fontFamily="Luckiest Guy, Impact" fontSize="28" fill="#101010">$</text>
  </svg>
)

export const CoffeeCup = ({ className = '', ...p }) => (
  <svg viewBox="0 0 110 130" className={className} aria-hidden="true" {...p}>
    <path {...S} fill="none" d="M40 24c-6-8 6-12 0-20M58 24c-6-8 6-12 0-20" />
    <path {...S} fill="#FFF8E7" d="M16 34h66l-8 84c0 4-3 6-7 6H31c-4 0-7-2-7-6z" />
    <path {...S} fill="#FF3030" d="M20 60h58l-3 30H23z" />
    <path {...S} fill="none" d="M80 50c18-2 22 26 0 28" />
    <rect {...S} x="10" y="28" width="78" height="12" rx="5" fill="#101010" />
  </svg>
)

export const AlarmClock = ({ className = '', ...p }) => (
  <svg viewBox="0 0 120 130" className={className} aria-hidden="true" {...p}>
    <path {...S} fill="#FF3030" d="M12 34a20 20 0 0 1 32-22zM108 34A20 20 0 0 0 76 12z" />
    <path {...S} d="M30 112l-10 12M90 112l10 12" />
    <circle {...S} cx="60" cy="70" r="44" fill="#FFF8E7" />
    <circle cx="60" cy="70" r="34" fill="none" stroke="#101010" strokeWidth="3" strokeDasharray="3 15" />
    <path {...S} d="M60 70V44M60 70l18 10" />
    <circle cx="60" cy="70" r="5" fill="#101010" />
  </svg>
)

export const Crumb = ({ className = '', ...p }) => (
  <svg viewBox="0 0 40 34" className={className} aria-hidden="true" {...p}>
    <path stroke="#101010" strokeWidth="4" strokeLinejoin="round" fill="#FFB637" d="M6 18c-4-8 4-14 10-12 4-5 12-4 15 1 6 1 8 9 3 14 0 7-8 10-13 7-6 3-14 0-15-10z" />
  </svg>
)

export const Zzz = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <g fontFamily="Luckiest Guy, Impact" fill="#FFF8E7" stroke="#101010" strokeWidth="3" paintOrder="stroke">
      <text x="8" y="90" fontSize="30">Z</text>
      <text x="38" y="62" fontSize="24">z</text>
      <text x="64" y="38" fontSize="18">z</text>
    </g>
  </svg>
)

export const Toaster = ({ className = '' }) => (
  <svg viewBox="0 0 200 140" className={className} aria-hidden="true">
    <rect {...S} x="16" y="20" width="168" height="110" rx="34" fill="#FFF8E7" />
    <rect {...S} x="52" y="12" width="40" height="16" rx="6" fill="#101010" />
    <rect {...S} x="108" y="12" width="40" height="16" rx="6" fill="#101010" />
    <rect {...S} x="184" y="56" width="14" height="30" rx="5" fill="#FF3030" />
    <path {...S} fill="none" d="M44 104h112" />
    <circle cx="60" cy="78" r="6" fill="#101010" />
    <circle cx="140" cy="78" r="6" fill="#101010" />
  </svg>
)

export const Computer = ({ className = '' }) => (
  <svg viewBox="0 0 220 180" className={className} aria-hidden="true">
    <rect {...S} x="16" y="8" width="188" height="126" rx="14" fill="#FFF8E7" />
    <rect {...S} x="30" y="22" width="160" height="96" rx="6" fill="#9EC8FF" />
    {/* spreadsheet from hell */}
    <g stroke="#101010" strokeWidth="2.5">
      <path d="M30 46h160M30 70h160M30 94h160M80 22v96M130 22v96" />
    </g>
    <text x="110" y="90" textAnchor="middle" fontFamily="Luckiest Guy, Impact" fontSize="26" fill="#FF3030" stroke="#101010" strokeWidth="2" paintOrder="stroke">#REF!</text>
    <path {...S} fill="#FFF8E7" d="M90 134h40l8 26H82z" />
    <rect {...S} x="60" y="158" width="100" height="14" rx="6" fill="#FFF8E7" />
  </svg>
)

export const Wallet = ({ className = '' }) => (
  <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
    <path {...S} fill="#C9741A" d="M14 40h160c8 0 14 6 14 14v76c0 8-6 14-14 14H28c-8 0-14-6-14-14z" />
    <path {...S} fill="#A85E12" d="M14 40l20-26c4-5 10-6 15-3l40 29" />
    <rect {...S} x="128" y="72" width="66" height="40" rx="12" fill="#FFB637" />
    <circle cx="150" cy="92" r="7" fill="#101010" />
    {/* moth */}
    <g transform="translate(64 0)">
      <path {...S} strokeWidth="4" fill="#FFF8E7" d="M20 30c-16-14-26 4-12 10 -14 6-4 22 12 8zM24 30c16-14 26 4 12 10 14 6 4 22-12 8z" />
      <path {...S} strokeWidth="5" d="M22 26v26" />
    </g>
  </svg>
)

export const Desk = ({ className = '' }) => (
  <svg viewBox="0 0 400 60" className={className} aria-hidden="true" preserveAspectRatio="none">
    <rect {...S} x="4" y="4" width="392" height="24" rx="8" fill="#C9741A" />
    <path {...S} d="M40 28v30M360 28v30" />
  </svg>
)

export const XIcon = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

export const TelegramIcon = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
  </svg>
)

export const CopyIcon = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
)
