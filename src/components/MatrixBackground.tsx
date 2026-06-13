import { useEffect, useRef } from 'react'

const KATAKANA = Array.from({ length: 86 }, (_, i) =>
  String.fromCharCode(0x30a1 + i),
).join('')
const CHARS = KATAKANA + '0123456789'
const COL_WIDTH = 20
const FONT_SIZE = 12

/**
 * Atmospheric katakana rain. Capped at opacity 0.025 (0.015 on mobile)
 * — felt, not seen.
 */
export default function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let drops: number[] = []
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drops = Array.from(
        { length: Math.ceil(canvas.width / COL_WIDTH) },
        () => Math.random() * -canvas.height,
      )
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let frame = 0
    const draw = () => {
      frame += 1
      // ~30fps is plenty for atmosphere
      if (frame % 2 === 0) {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = '#1a6b3c'
        ctx.font = `${FONT_SIZE}px monospace`
        for (let i = 0; i < drops.length; i += 1) {
          const ch = CHARS[Math.floor(Math.random() * CHARS.length)]
          ctx.fillText(ch, i * COL_WIDTH, drops[i])
          if (drops[i] > canvas.height && Math.random() > 0.975) {
            drops[i] = 0
          } else {
            drops[i] += FONT_SIZE
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-[0.015] md:opacity-[0.025]"
    />
  )
}
