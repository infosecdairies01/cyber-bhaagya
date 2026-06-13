import { useEffect, useRef } from 'react'
import type { MutableRefObject } from 'react'

export interface Point {
  x: number
  y: number
}

/**
 * Lerps a {x, y} point toward a target each animation frame:
 *   current += (target - current) * factor
 *
 * `targetRef` is read every frame, the returned ref holds the smoothed
 * value. Pass `onFrame` to apply the value imperatively (no re-renders).
 * Used for eye tracking + cursor trailing.
 */
export function useLerpRef(
  targetRef: MutableRefObject<Point>,
  factor = 0.08,
  onFrame?: (current: Point) => void,
) {
  const current = useRef<Point>({ ...targetRef.current })
  const cb = useRef(onFrame)
  cb.current = onFrame

  useEffect(() => {
    let raf = 0
    const loop = () => {
      const t = targetRef.current
      const c = current.current
      c.x += (t.x - c.x) * factor
      c.y += (t.y - c.y) * factor
      cb.current?.(c)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [targetRef, factor])

  return current
}
