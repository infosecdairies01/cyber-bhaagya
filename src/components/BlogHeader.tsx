import { motion } from 'framer-motion'

interface Props {
  onViewAll: () => void
}

export default function BlogHeader({ onViewAll }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-16 pt-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="mb-4 inline-block rounded-full border border-cb-accent bg-[#0f1f15] px-3 py-1 font-sans text-[11px] font-medium text-cb-hover">
            Field Notes
          </span>
          <h1
            className="font-display text-4xl font-bold text-cb-text md:text-[56px]"
            style={{ letterSpacing: '-2px', lineHeight: 1.0 }}
          >
            <span className="crt-slashes" aria-hidden="true">
              //
            </span>{' '}
            dispatches from the underground
          </h1>
          <p className="mt-4 max-w-[440px] font-sans text-base leading-[1.7] text-cb-muted">
            thoughts, breakdowns, and awareness drops. read before they read
            you.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          type="button"
          onClick={onViewAll}
          className="hidden self-end whitespace-nowrap rounded-full border border-cb-accent px-5 py-2.5 font-sans text-sm font-medium text-cb-hover transition-colors duration-[250ms] hover:bg-cb-accent hover:text-cb-text md:inline-block"
        >
          View all posts
        </motion.button>
      </div>
    </div>
  )
}
