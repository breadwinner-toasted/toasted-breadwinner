import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import config from '../config.js'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'

const PRESETS = [
  'My salary came in. My salary went out.',
  'Mentally unemployed.',
  'This meeting could have been an email.',
  'Financially toasted.',
  "POV: It's Monday again.",
]

const BACKGROUNDS = [
  { name: 'Lime', value: '#C1FF00' },
  { name: 'Toast', value: '#FFB637' },
  { name: 'Cream', value: '#FFF8E7' },
  { name: 'Corporate red', value: '#FF3030' },
  { name: 'Office blue', value: '#9EC8FF' },
  { name: 'Void', value: '#101010' },
]

const SIZE = 1080
const SRC = 1254 // original artwork coordinate space
const LIDS = [
  { fill: 'M296 456 L556 456 L556 488 Q426 514 296 488 Z', line: 'M300 488 Q426 514 552 488' },
  { fill: 'M686 462 L950 472 L950 500 Q818 526 686 494 Z', line: 'M690 494 Q818 526 946 500' },
]

function wrap(ctx, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function drawCaption(ctx, text, pos) {
  if (!text.trim()) return
  const t = text.toUpperCase()
  const maxW = SIZE - 90
  let size = 104
  let lines
  do {
    ctx.font = `${size}px "Luckiest Guy", Impact, sans-serif`
    lines = wrap(ctx, t, maxW)
    size -= 4
  } while ((lines.length > 3 || lines.some((l) => ctx.measureText(l).width > maxW)) && size > 34)
  size += 4
  const lh = size * 1.02
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  ctx.textBaseline = pos === 'top' ? 'top' : 'bottom'
  lines.forEach((l, i) => {
    const y = pos === 'top' ? 36 + i * lh : SIZE - 40 - (lines.length - 1 - i) * lh
    ctx.lineWidth = Math.max(10, size * 0.16)
    ctx.strokeStyle = '#101010'
    ctx.strokeText(l, SIZE / 2, y)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(l, SIZE / 2, y)
  })
}

export default function MemeFactory() {
  const canvasRef = useRef(null)
  const imgRef = useRef(null)
  const [top, setTop] = useState('When the boss says')
  const [bottom, setBottom] = useState('"we\'re like a family here"')
  const [bg, setBg] = useState(BACKGROUNDS[0].value)
  const [sleepy, setSleepy] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.src = 'mascot.webp'
    const fontP = document.fonts ? document.fonts.load('80px "Luckiest Guy"').catch(() => {}) : Promise.resolve()
    Promise.all([img.decode().catch(() => new Promise((r) => (img.onload = r))), fontP]).then(() => {
      imgRef.current = img
      setReady(true)
    })
  }, [])

  const draw = useCallback(() => {
    const c = canvasRef.current
    const img = imgRef.current
    if (!c || !img) return
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, SIZE, SIZE)
    // halftone dots
    ctx.fillStyle = bg === '#101010' ? 'rgba(255,255,255,0.08)' : 'rgba(16,16,16,0.1)'
    for (let y = 12; y < SIZE; y += 28) for (let x = 12; x < SIZE; x += 28) {
      ctx.beginPath()
      ctx.arc(x, y, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
    // mascot
    const m = 840
    const mx = (SIZE - m) / 2
    const my = 150
    ctx.drawImage(img, mx, my, m, m)
    if (sleepy) {
      ctx.save()
      ctx.translate(mx, my)
      ctx.scale(m / SRC, m / SRC)
      LIDS.forEach((l) => {
        ctx.fillStyle = '#FCFCFA'
        ctx.fill(new Path2D(l.fill))
        ctx.strokeStyle = '#101010'
        ctx.lineWidth = 13
        ctx.lineCap = 'round'
        ctx.stroke(new Path2D(l.line))
      })
      ctx.restore()
    }
    drawCaption(ctx, top, 'top')
    drawCaption(ctx, bottom, 'bottom')
    // watermark
    ctx.font = '30px "Luckiest Guy", Impact, sans-serif'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'alphabetic'
    ctx.lineWidth = 6
    ctx.strokeStyle = '#101010'
    ctx.fillStyle = '#FFB637'
    ctx.save()
    ctx.translate(SIZE - 24, SIZE / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.textAlign = 'center'
    ctx.strokeText(config.token.symbol, 0, 0)
    ctx.fillText(config.token.symbol, 0, 0)
    ctx.restore()
  }, [bg, top, bottom, sleepy])

  useEffect(() => {
    if (ready) draw()
  }, [ready, draw])

  const download = () => {
    const c = canvasRef.current
    if (!c) return
    c.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `toasted-meme-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }, 'image/png')
  }

  const randomize = () => {
    const pick = (arr, not) => {
      let v
      do v = arr[Math.floor(Math.random() * arr.length)]
      while (arr.length > 1 && v === not)
      return v
    }
    setTop('')
    setBottom(pick(PRESETS, bottom))
    setBg(pick(BACKGROUNDS, null).value)
    setSleepy(Math.random() > 0.6)
  }

  const inputCls =
    'w-full rounded-2xl border-[3px] border-ink bg-cream px-4 py-3 text-lg font-bold shadow-brutal-sm placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-corp'

  return (
    <section id="memes" className="relative overflow-hidden border-y-[4px] border-ink bg-toast py-24 sm:py-32">
      <div className="dots pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <span className="sticker mb-5 rotate-2 bg-lime">Meme Factory</span>
          <h2 className="h-section">Make the duck say it</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg font-medium">
            Type your workplace trauma. Download it. Post it. Therapy is expensive, memes are free.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          {/* Preview */}
          <Reveal rotate={-1.5} className="card relative overflow-hidden !bg-ink p-2 sm:p-3">
            <canvas
              ref={canvasRef}
              width={SIZE}
              height={SIZE}
              className="block aspect-square w-full rounded-[18px] bg-lime"
              role="img"
              aria-label={`Meme preview: ${top} ${bottom}`}
            />
            {!ready && (
              <div className="absolute inset-0 grid place-items-center font-display text-2xl uppercase text-lime">Warming up the toaster…</div>
            )}
          </Reveal>

          {/* Controls */}
          <Reveal delay={0.1} className="card bg-cream p-6 sm:p-8">
            <form onSubmit={(e) => { e.preventDefault(); download() }} className="space-y-6">
              <div>
                <label htmlFor="meme-top" className="mb-2 block font-display text-xl uppercase">Top text</label>
                <input id="meme-top" className={inputCls} value={top} maxLength={90} onChange={(e) => setTop(e.target.value)} placeholder="Top text" />
              </div>
              <div>
                <label htmlFor="meme-bottom" className="mb-2 block font-display text-xl uppercase">Bottom text</label>
                <input id="meme-bottom" className={inputCls} value={bottom} maxLength={90} onChange={(e) => setBottom(e.target.value)} placeholder="Bottom text" />
              </div>

              <fieldset>
                <legend className="mb-2 font-display text-xl uppercase">Preset captions</legend>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((p) => (
                    <motion.button
                      key={p}
                      type="button"
                      onClick={() => { setTop(''); setBottom(p) }}
                      aria-pressed={bottom === p && !top}
                      className={`rounded-full border-[3px] border-ink px-3 py-1.5 text-left text-sm font-bold shadow-brutal-sm ${
                        bottom === p && !top ? 'bg-ink text-lime' : 'bg-lime'
                      }`}
                      whileHover={{ y: -3, rotate: -1 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    >
                      {p}
                    </motion.button>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-wrap items-end gap-6">
                <fieldset>
                  <legend className="mb-2 font-display text-xl uppercase">Background</legend>
                  <div className="flex flex-wrap gap-2">
                    {BACKGROUNDS.map((b) => (
                      <button
                        key={b.value}
                        type="button"
                        onClick={() => setBg(b.value)}
                        aria-label={`${b.name} background`}
                        aria-pressed={bg === b.value}
                        className={`h-10 w-10 rounded-full border-[3px] border-ink transition-transform hover:scale-110 ${
                          bg === b.value ? 'scale-110 ring-4 ring-ink ring-offset-2 ring-offset-cream' : ''
                        }`}
                        style={{ background: b.value }}
                      />
                    ))}
                  </div>
                </fieldset>
                <label className="flex cursor-pointer select-none items-center gap-3 font-display text-xl uppercase">
                  <input type="checkbox" className="peer sr-only" checked={sleepy} onChange={(e) => setSleepy(e.target.checked)} />
                  <span className="relative h-9 w-16 rounded-full border-[3px] border-ink bg-cream transition-colors peer-checked:bg-corp peer-focus-visible:ring-4 peer-focus-visible:ring-corp">
                    <span className={`absolute top-[3px] h-6 w-6 rounded-full border-[3px] border-ink bg-toast transition-all ${sleepy ? 'left-[29px]' : 'left-[3px]'}`} />
                  </span>
                  Sleepy eyes
                </label>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button onClick={download} color="bg-corp text-cream" className="text-xl" disabled={!ready} disabledLabel="Loading…">
                  ⬇ Download PNG
                </Button>
                <Button onClick={randomize} color="bg-lime" className="text-xl">
                  🎲 Random
                </Button>
                <Button onClick={() => { setTop(''); setBottom('') }} color="bg-cream" className="text-xl">
                  Clear
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
