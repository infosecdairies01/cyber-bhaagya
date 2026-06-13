import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * WALL OF EYES — full-hero cross pattern.
 *
 * Eyes fill the entire hero section in a non-symmetric cross layout:
 *   TOP BAND   (top 38%)  — dense rectangular grid, always shown
 *   CROSS H    (42-60%)   — horizontal arm spanning full width, medium density
 *   CROSS V    (full h)   — vertical spine through center, medium density
 *   QUADRANTS  (elsewhere)— sparse scatter, breaks symmetry
 *
 * The cross center sits right behind the hero text — eyes surround every
 * direction of the headline. Eyes fade-in from center outward, then
 * scroll away row-by-row.
 */

type EyeType = 'stare' | 'slit' | 'hollow' | 'bleed' | 'squint' | 'weep' | 'wild'

interface Vein { x1: number; y1: number; x2: number; y2: number }

interface Eye {
  x: number; y: number
  iris: number; pupil: number; travel: number
  baseOpacity: number; biasX: number; biasY: number
  delay: number; rowNorm: number
  socket: string; eyeType: EyeType
  socketStroke: string; socketFill: string
  irisStroke: string; pupilFill: string
  glow: string
  veins?: Vein[]
  lidPath?: string
  tearPath?: string
}

function makeLcg(seed: number) {
  let s = (seed | 1) >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 0x100000000
  }
}

const f = (n: number) => n.toFixed(1)

function almond(x: number, y: number, r: number): string {
  const w = r * 2.4, h = r * 1.5
  return `M ${f(x-w)} ${f(y)} Q ${f(x-w/2)} ${f(y-h)} ${f(x)} ${f(y-h*.95)} Q ${f(x+w/2)} ${f(y-h)} ${f(x+w)} ${f(y)} Q ${f(x+w/2)} ${f(y+h)} ${f(x)} ${f(y+h*.95)} Q ${f(x-w/2)} ${f(y+h)} ${f(x-w)} ${f(y)} Z`
}

function staringSocket(x: number, y: number, r: number): string {
  const w = r * 2.05, h = r * 2.1
  return `M ${f(x-w)} ${f(y)} Q ${f(x-w/2)} ${f(y-h)} ${f(x)} ${f(y-h*.86)} Q ${f(x+w/2)} ${f(y-h)} ${f(x+w)} ${f(y)} Q ${f(x+w/2)} ${f(y+h)} ${f(x)} ${f(y+h*.86)} Q ${f(x-w/2)} ${f(y+h)} ${f(x-w)} ${f(y)} Z`
}

function slitSocket(x: number, y: number, r: number): string {
  const w = r * 2.6, h = r * .95
  return `M ${f(x-w)} ${f(y)} Q ${f(x-w/2)} ${f(y-h)} ${f(x)} ${f(y-h*.97)} Q ${f(x+w/2)} ${f(y-h)} ${f(x+w)} ${f(y)} Q ${f(x+w/2)} ${f(y+h)} ${f(x)} ${f(y+h*.97)} Q ${f(x-w/2)} ${f(y+h)} ${f(x-w)} ${f(y)} Z`
}

function wildSocket(x: number, y: number, r: number, seed: number): string {
  const rng = makeLcg(seed + 77)
  const w = r * 2.4, h = r * 1.5
  const d1 = (rng() - .5) * r * 1.3, d2 = (rng() - .5) * r * 1.3
  const dt = (rng() - .5) * r * .8,  db = (rng() - .5) * r * .6
  return `M ${f(x-w)} ${f(y+d1)} Q ${f(x-w/2)} ${f(y-h+dt)} ${f(x)} ${f(y-h*.95)} Q ${f(x+w/2)} ${f(y-h-dt*.4)} ${f(x+w)} ${f(y+d2)} Q ${f(x+w/2)} ${f(y+h+db)} ${f(x)} ${f(y+h*.95)} Q ${f(x-w/2)} ${f(y+h-db*.3)} ${f(x-w)} ${f(y+d1)} Z`
}

function buildLid(x: number, y: number, r: number): string {
  const w = r * 2.4, h = r * 1.5, lidY = y - h * .32
  return `M ${f(x-w)} ${f(y)} Q ${f(x-w/2)} ${f(y-h)} ${f(x)} ${f(y-h*.95)} Q ${f(x+w/2)} ${f(y-h)} ${f(x+w)} ${f(y)} Q ${f(x+w/2)} ${f(lidY)} ${f(x)} ${f(lidY)} Q ${f(x-w/2)} ${f(lidY)} ${f(x-w)} ${f(y)} Z`
}

function buildTear(x: number, y: number, r: number): string {
  const tx = x - r * 1.5, ty = y + r * 1.05, len = r * 2.4
  return `M ${f(tx-1.5)} ${f(ty)} C ${f(tx-3.5)} ${f(ty+len*.35)} ${f(tx-2)} ${f(ty+len*.72)} ${f(tx)} ${f(ty+len)} C ${f(tx+2)} ${f(ty+len*.72)} ${f(tx+3.5)} ${f(ty+len*.35)} ${f(tx+1.5)} ${f(ty)} Z`
}

function buildVeins(x: number, y: number, r: number, count: number, seed: number): Vein[] {
  const rng = makeLcg(seed + 200)
  return Array.from({ length: count }, () => {
    const a = rng() * Math.PI * 2
    const ea = a + (rng() - .5) * .55
    return { x1: x + Math.cos(a)*r*1.85, y1: y + Math.sin(a)*r*1.3, x2: x + Math.cos(ea)*r*1.08, y2: y + Math.sin(ea)*r*1.08 }
  })
}

const COLORS: Record<EyeType, { socketStroke: string; socketFill: string; irisStroke: string; pupilFill: string; glow: string }> = {
  stare:  { socketStroke: 'rgba(45,158,95,0.16)',   socketFill: 'rgba(26,107,60,0.05)',  irisStroke: 'rgba(45,158,95,0.55)',  pupilFill: 'rgba(26,107,60,0.88)', glow: 'drop-shadow(0 0 9px rgb(45,158,95))' },
  slit:   { socketStroke: 'rgba(240,239,200,0.11)', socketFill: 'none',                  irisStroke: 'rgba(26,107,60,0.32)',  pupilFill: 'rgba(16,72,32,0.92)',  glow: 'drop-shadow(0 0 4px rgb(26,107,60))' },
  hollow: { socketStroke: 'rgba(240,239,200,0.06)', socketFill: 'rgba(3,3,3,0.92)',      irisStroke: 'none',                 pupilFill: 'none',                 glow: 'none' },
  bleed:  { socketStroke: 'rgba(180,38,38,0.16)',   socketFill: 'none',                  irisStroke: 'rgba(155,42,42,0.34)', pupilFill: 'rgba(65,6,6,0.92)',    glow: 'drop-shadow(0 0 7px rgba(165,28,28,0.60))' },
  squint: { socketStroke: 'rgba(240,239,200,0.10)', socketFill: 'none',                  irisStroke: 'rgba(26,107,60,0.36)', pupilFill: 'rgba(26,107,60,0.68)', glow: 'drop-shadow(0 0 4px rgb(26,107,60))' },
  weep:   { socketStroke: 'rgba(170,195,240,0.12)', socketFill: 'none',                  irisStroke: 'rgba(26,107,60,0.28)', pupilFill: 'rgba(26,107,60,0.58)', glow: 'drop-shadow(0 0 5px rgba(100,128,210,0.40))' },
  wild:   { socketStroke: 'rgba(240,239,200,0.09)', socketFill: 'none',                  irisStroke: 'rgba(26,107,60,0.30)', pupilFill: 'rgba(26,107,60,0.56)', glow: 'drop-shadow(0 0 3px rgb(26,107,60))' },
}

function assignType(d: number, rng: () => number): EyeType {
  const r = rng()
  if (d < 0.28) return r < .52 ? 'stare' : 'bleed'
  if (d < 0.50) return r < .28 ? 'stare' : r < .58 ? 'slit' : 'squint'
  if (d < 0.72) return r < .24 ? 'squint' : r < .48 ? 'slit' : r < .74 ? 'weep' : 'wild'
  return r < .44 ? 'hollow' : r < .72 ? 'wild' : 'weep'
}

/**
 * Cross-pattern zone check.
 * Returns inclusion probability [0..1] for a grid cell.
 *   1.0 — always include (top band)
 *   0.6 — likely include (cross arms)
 *   0.18 — sparse (quadrants / off-cross)
 * Caller draws from LCG to decide inclusion.
 */
function crossWeight(colNorm: number, rowNorm: number): number {
  const inTopBand  = rowNorm < 0.38
  const inCrossH   = rowNorm >= 0.42 && rowNorm <= 0.62  // horizontal arm around text
  const inCrossV   = Math.abs(colNorm - 0.5) < 0.14      // vertical spine
  if (inTopBand)               return 1.0
  if (inCrossH && inCrossV)    return 1.0   // cross intersection
  if (inCrossH)                return 0.55  // horizontal arm
  if (inCrossV)                return 0.50  // vertical spine
  return 0.14                               // quadrant scatter
}

function buildEyes(W: number, H: number, mobile: boolean): Eye[] {
  const cellW = mobile ? 60 : 90
  const cellH = mobile ? 35 : 50
  const gapX = 8, gapY = 12
  const cols = Math.max(1, Math.floor((W + gapX) / (cellW + gapX)))
  const rows = Math.max(1, Math.floor((H + gapY) / (cellH + gapY)))
  const gridW = cols * cellW + (cols - 1) * gapX
  const gridH = rows * cellH + (rows - 1) * gapY
  const ox = (W - gridW) / 2, oy = (H - gridH) / 2
  const centerX = W / 2, centerY = oy + gridH / 2

  const eyes: Eye[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const px = ox + col * (cellW + gapX) + cellW / 2
      const py = oy + row * (cellH + gapY) + cellH / 2
      const colNorm = cols > 1 ? col / (cols - 1) : 0.5
      const rowNorm = rows > 1 ? row / (rows - 1) : 0.5
      const nx = cols > 1 ? (col - (cols-1)/2) / ((cols-1)/2) : 0
      const ny = rows > 1 ? (row - (rows-1)/2) / ((rows-1)/2) : 0
      const d = Math.min(1, Math.hypot(nx, ny) / Math.SQRT2)

      // inclusion gate for cross pattern
      const seed0 = (row * 2000 + col * 20) | 0
      const gate  = makeLcg(seed0)
      const prob  = crossWeight(colNorm, rowNorm)
      if (gate() > prob) continue   // skip this cell

      const iris   = (mobile ? 8 : 11) - 4 * d
      const pupil  = (mobile ? 4.5 : 6) - 2 * d
      const travel = 6 - 3 * d
      const baseOpacity = 0.22 - 0.14 * d

      const bdx = centerX - px, bdy = centerY - py
      const blen = Math.hypot(bdx, bdy) || 1
      const bmag = Math.min(travel * 0.6, 0.5 + 2.5 * d)
      const biasX = (bdx / blen) * bmag, biasY = (bdy / blen) * bmag

      const delay   = d * 1500
      const rowNormVal = rows > 1 ? row / (rows - 1) : 0
      const sep     = (mobile ? 13 : 19) * (1 - 0.25 * d)

      for (const side of [-1, 1]) {
        const x    = px + side * sep
        const seed = (row * 1000 + col * 10 + (side === 1 ? 1 : 0)) | 0
        const rng  = makeLcg(seed)
        const eyeType = assignType(d, rng)
        const c = COLORS[eyeType]

        let socket: string
        switch (eyeType) {
          case 'stare': socket = staringSocket(x, py, iris); break
          case 'slit':  socket = slitSocket(x, py, iris);   break
          case 'wild':  socket = wildSocket(x, py, iris, seed); break
          default:      socket = almond(x, py, iris)
        }

        const veins    = (eyeType === 'bleed' || eyeType === 'stare') ? buildVeins(x, py, iris, eyeType === 'bleed' ? 6 : 3, seed) : undefined
        const lidPath  = eyeType === 'squint' ? buildLid(x, py, iris)  : undefined
        const tearPath = eyeType === 'weep'   ? buildTear(x, py, iris) : undefined

        eyes.push({ x, y: py, iris, pupil, travel, baseOpacity, biasX, biasY, delay, rowNorm: rowNormVal, socket, eyeType, socketStroke: c.socketStroke, socketFill: c.socketFill, irisStroke: c.irisStroke, pupilFill: c.pupilFill, glow: c.glow, veins, lidPath, tearPath })
      }
    }
  }
  return eyes
}

const smoothstep = (t: number) => t * t * (3 - 2 * t)
const clamp01    = (v: number) => Math.min(1, Math.max(0, v))
// fade out only at very bottom so eyes extend all the way to hero text area
const BOTTOM_FADE = 'linear-gradient(to bottom, black 55%, rgba(0,0,0,0.65) 80%, transparent 100%)'

export default function MaskOverlay() {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef       = useRef<SVGSVGElement>(null)
  const groupRefs    = useRef<Array<SVGGElement | null>>([])
  const pupilRefs    = useRef<Array<SVGElement | null>>([])
  const irisRefs     = useRef<Array<SVGElement | null>>([])

  const [dims, setDims] = useState({ w: 0, h: 0 })
  const { scrollY } = useScroll()
  const wallScale   = useTransform(scrollY, [0, 300], [1, 0.55])

  useEffect(() => {
    const measure = () => {
      const el = containerRef.current
      if (el) setDims({ w: el.clientWidth, h: el.clientHeight })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const eyes = useMemo(() => (dims.w > 0 ? buildEyes(dims.w, dims.h, dims.w < 768) : []), [dims])

  useEffect(() => {
    if (eyes.length === 0) return
    const canHover = window.matchMedia('(hover: hover)').matches
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    if (canHover) window.addEventListener('mousemove', onMove, { passive: true })

    const current = eyes.map((e) => ({ x: e.x + e.biasX, y: e.y + e.biasY }))
    const start = performance.now()
    let raf = 0

    const loop = (now: number) => {
      const rect    = svgRef.current?.getBoundingClientRect()
      const scrollP = clamp01(window.scrollY / 300)
      let svgMouseX = 0, svgMouseY = 0
      const track = canHover && rect !== undefined && rect.width > 0
      if (track && rect) {
        svgMouseX = (mouse.x - rect.left) * (dims.w / rect.width)
        svgMouseY = (mouse.y - rect.top)  * (dims.h / rect.height)
      }

      for (let i = 0; i < eyes.length; i++) {
        const e = eyes[i]
        const appear  = smoothstep(clamp01((now - start - e.delay) / 1500))
        const curtain = clamp01(scrollP * 1.4 - e.rowNorm * 0.4)
        const g = groupRefs.current[i]
        if (g) g.style.opacity = (e.baseOpacity * appear * (1 - curtain)).toFixed(3)

        if (e.eyeType === 'hollow') continue

        let tx = e.x + e.biasX, ty = e.y + e.biasY
        if (track) {
          const dx = svgMouseX - e.x, dy = svgMouseY - e.y
          const angle = Math.atan2(dy, dx)
          const dist  = Math.min(e.travel, Math.hypot(dx, dy) * 0.05)
          const bs = 1 - dist / (e.travel || 1)
          tx = e.x + Math.cos(angle) * dist + e.biasX * bs
          ty = e.y + Math.sin(angle) * dist + e.biasY * bs
        }

        current[i].x += (tx - current[i].x) * 0.05
        current[i].y += (ty - current[i].y) * 0.05
        const cx = current[i].x.toFixed(2), cy = current[i].y.toFixed(2)
        pupilRefs.current[i]?.setAttribute('cx', cx)
        pupilRefs.current[i]?.setAttribute('cy', cy)
        irisRefs.current[i]?.setAttribute('cx', cx)
        irisRefs.current[i]?.setAttribute('cy', cy)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); if (canHover) window.removeEventListener('mousemove', onMove) }
  }, [eyes, dims])

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      style={{ scale: wallScale, WebkitMaskImage: BOTTOM_FADE, maskImage: BOTTOM_FADE }}
      className="pointer-events-none absolute inset-0 z-[3]"
    >
      {eyes.length > 0 && (
        <svg ref={svgRef} viewBox={`0 0 ${dims.w} ${dims.h}`} width="100%" height="100%" fill="none">
          {eyes.map((e, i) => (
            <g key={`${dims.w}x${dims.h}-${i}`} ref={(el) => { groupRefs.current[i] = el }} style={{ opacity: 0, filter: e.glow }}>
              <path d={e.socket} stroke={e.socketStroke} strokeWidth="0.8" fill={e.socketFill} />
              {e.eyeType === 'stare' && <path d={e.socket} fill="rgba(240,239,200,0.025)" stroke="none" />}
              {e.veins?.map((v, vi) => (
                <line key={vi} x1={v.x1} y1={v.y1} x2={v.x2} y2={v.y2} stroke={e.eyeType === 'bleed' ? 'rgba(158,36,36,0.32)' : 'rgba(26,107,60,0.22)'} strokeWidth="0.65" strokeLinecap="round" />
              ))}
              <circle ref={(el) => { irisRefs.current[i] = el as SVGElement | null }} cx={e.x + e.biasX} cy={e.y + e.biasY} r={e.iris} stroke={e.irisStroke} strokeWidth="1" fill="none" />
              {e.eyeType === 'slit' ? (
                <ellipse ref={(el) => { pupilRefs.current[i] = el as SVGElement | null }} cx={e.x + e.biasX} cy={e.y + e.biasY} rx={1.8} ry={e.pupil} fill={e.pupilFill} />
              ) : (
                <circle ref={(el) => { pupilRefs.current[i] = el as SVGElement | null }} cx={e.x + e.biasX} cy={e.y + e.biasY} r={e.pupil} fill={e.pupilFill} />
              )}
              {e.lidPath  && <path d={e.lidPath}  fill="rgba(8,8,8,0.90)" />}
              {e.tearPath && <path d={e.tearPath} fill="rgba(130,165,225,0.20)" stroke="rgba(130,165,225,0.10)" strokeWidth="0.4" />}
            </g>
          ))}
        </svg>
      )}
    </motion.div>
  )
}
