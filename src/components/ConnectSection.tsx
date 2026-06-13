import { motion } from 'framer-motion'

/** Simplified anonymous hoodie-girl mark — 48px, stroke only. */
function HoodieGirl() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      {/* hood */}
      <path
        d="M24 6 C13 6 8 15 8 24 L8 40 C8 41 9 42 10 42 L14 42 C13 34 13 28 16 23 C18 19 21 17 24 17 C27 17 30 19 32 23 C35 28 35 34 34 42 L38 42 C39 42 40 41 40 40 L40 24 C40 15 35 6 24 6 Z"
        stroke="#1a6b3c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* face shadow */}
      <ellipse cx="24" cy="27" rx="7" ry="8.5" stroke="#1a6b3c" strokeWidth="1" opacity="0.5" />
      {/* eyes */}
      <circle cx="21.5" cy="26" r="1" fill="#2d9e5f" />
      <circle cx="26.5" cy="26" r="1" fill="#2d9e5f" />
    </svg>
  )
}

export default function ConnectSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mt-16 border-t border-cb-border pt-12 text-center"
    >
      <HoodieGirl />
      <h2 className="mt-4 font-display text-[32px] font-bold text-cb-text">
        found this useful?
      </h2>
      <p className="mb-8 mt-2 font-sans text-base text-cb-muted">
        let&apos;s connect.
      </p>
      <motion.a
        href="https://instagram.com/CyberBhaagya"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        className="inline-block rounded-full bg-cb-accent px-8 py-3.5 font-sans text-[15px] font-medium text-cb-text transition-colors duration-200 hover:bg-cb-hover"
      >
        Follow @CyberBhaagya on Instagram ↗
      </motion.a>
      <p className="mt-4 font-sans text-[13px] text-cb-muted">
        DM me &lsquo;PROTECT&rsquo; for a free security checklist
      </p>
    </motion.section>
  )
}
