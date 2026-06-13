import { useScroll } from 'framer-motion'

/** Thin wrapper around Framer Motion's useScroll — returns the scrollY MotionValue. */
export function useScrollProgress() {
  const { scrollY } = useScroll()
  return scrollY
}
