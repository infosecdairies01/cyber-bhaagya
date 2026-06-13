import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import MatrixBackground from './MatrixBackground'
import MaskOverlay from './MaskOverlay'
import { useTypewriter } from '../hooks/useTypewriter'

// Drop your hero video at /public/hero.mp4 (or point this elsewhere)
const VIDEO_URL = '/hero.mp4'

export default function HeroSection() {
  const { displayed, done } = useTypewriter("you're being watched.", 45, 1000)
  const { scrollY } = useScroll()
  const videoScale = useTransform(scrollY, [0, 400], [1, 0.85])
  const indicatorOpacity = useTransform(scrollY, [0, 100], [0.6, 0])

  return (
    <section className="relative min-h-screen overflow-hidden bg-cb-bg">
      {/* z-0 — atmospheric matrix rain */}
      <MatrixBackground />

      {/* z-1 — background video, zooms out of her world on scroll */}
      <motion.div style={{ scale: videoScale }} className="absolute inset-0 z-[1]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          src={VIDEO_URL}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      {/* z-2 — gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.45) 50%, rgba(10,10,10,0.9) 100%)',
        }}
      />

      {/* z-3 — the mask, watching */}
      <div className="absolute inset-0 z-[3]">
        <MaskOverlay />
      </div>

      {/* z-10 — hero content */}
      <div className="absolute inset-0 z-10">
        {/* center text — outer div owns centering (plain CSS transform),
            inner motion.div owns animation. Framer writes inline transforms,
            so translate utilities must never share an element with it. */}
        <div className="absolute inset-x-0 top-[42%] -translate-y-1/2 px-6">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto w-full max-w-[900px] text-center"
          >
          <h1
            className="font-display font-bold text-cb-text"
            style={{
              fontSize: 'clamp(36px, 6vw, 76px)',
              letterSpacing: '-1.5px',
              lineHeight: 1.05,
              overflowWrap: 'break-word',
            }}
            aria-label="you're being watched."
          >
            {displayed}
            <span
              className="ml-1 inline-block w-[2px] animate-blink bg-cb-hover align-baseline"
              style={{ height: '1em' }}
              aria-hidden="true"
            />
          </h1>
          {done && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="mx-auto mt-4 max-w-[420px] font-sans text-lg text-cb-muted"
            >
              breaking systems. building awareness. staying anonymous.
            </motion.p>
          )}
          </motion.div>
        </div>

        {/* bottom-left CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="absolute bottom-4 left-4 md:bottom-10 md:left-10"
        >
          <p
            className="mb-2 font-sans text-[11px] font-medium text-cb-hover"
            style={{ letterSpacing: '3px' }}
          >
            &gt; CYBER BHAAGYA
          </p>
          <p className="mb-5 max-w-[240px] font-sans text-[13px] leading-[1.7] text-cb-muted">
            field notes from the underground.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/blog">
              <motion.span
                whileHover={{ scale: 1.02 }}
                className="inline-block rounded-full bg-cb-accent px-5 py-2.5 font-sans text-[13px] font-medium text-cb-text transition-colors duration-200 hover:bg-cb-hover"
              >
                Read the Field Notes →
              </motion.span>
            </Link>
            <a
              href="#about"
              className="font-sans text-[13px] font-medium text-cb-muted transition-colors duration-200 hover:text-cb-text sm:px-3"
            >
              About Me
            </a>
          </div>
        </motion.div>

        {/* bottom-right — what is cyber bhaagya? */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="absolute bottom-10 right-10 hidden flex-row items-center gap-2 md:flex"
        >
          <button
            type="button"
            aria-label="What is Cyber Bhaagya?"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] backdrop-blur"
          >
            <Play size={12} className="text-white" aria-hidden="true" />
          </button>
          <span className="font-sans text-[13px] text-cb-muted">
            what is cyber bhaagya?
          </span>
        </motion.div>

        {/* scroll indicator */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
          aria-hidden="true"
        >
          <span
            className="font-sans text-[10px] text-cb-muted"
            style={{ letterSpacing: '2px' }}
          >
            scroll
          </span>
          <motion.span
            className="w-px bg-cb-accent"
            animate={{ height: [0, 20, 0] }}
            transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  )
}
