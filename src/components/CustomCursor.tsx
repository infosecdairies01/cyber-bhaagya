import { useEffect, useRef, useState } from 'react'

const HOVERABLE = 'a, button, [data-cursor-hover]'

/**
 * JS-driven cursor: an exact 8px green dot + a lerp-lagged 32px ring.
 * System cursor is hidden via `body { cursor: none }`.
 * Hidden entirely on touch devices via the `.cb-cursor` media query.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`
      }
    }
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null
      setHovering(Boolean(target?.closest?.(HOVERABLE)))
    }

    let raf = 0
    const loop = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x - 16}px, ${ring.current.y - 16}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* dot — exact mouse position, no lag */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="cb-cursor pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <div
          className="h-2 w-2 rounded-full bg-cb-hover transition-transform duration-200 ease-out"
          style={{ transform: hovering ? 'scale(0)' : 'scale(1)' }}
        />
      </div>
      {/* ring — lerp-lagged behind the mouse */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="cb-cursor pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <div
          className="h-8 w-8 rounded-full border border-cb-hover transition-[transform,opacity] duration-200 ease-out"
          style={{
            transform: hovering ? 'scale(1.5)' : 'scale(1)',
            opacity: hovering ? 0.6 : 0.4,
          }}
        />
      </div>
    </>
  )
}
