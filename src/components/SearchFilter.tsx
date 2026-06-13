import { useState } from 'react'
import { motion } from 'framer-motion'

export const CATEGORIES = [
  'All',
  'OSINT',
  'Phishing',
  'Forensics',
  'Malware',
  'Awareness',
]

interface Props {
  query: string
  onQuery: (q: string) => void
  category: string
  onCategory: (c: string) => void
}

export default function SearchFilter({
  query,
  onQuery,
  category,
  onCategory,
}: Props) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="mx-auto mb-12 mt-10 max-w-6xl px-6">
      {/* search bar */}
      <div
        className="flex flex-row items-center gap-3 rounded-lg border border-cb-border bg-[#0d0d0d] px-4 py-3 transition-shadow duration-300"
        style={{ boxShadow: focused ? '0 0 0 1px #1a6b3c' : 'none' }}
      >
        <span className="font-mono text-sm text-cb-hover" aria-hidden="true">
          $_
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="search the archives_"
          aria-label="Search articles"
          className="flex-1 border-none bg-transparent font-sans text-sm text-cb-text outline-none placeholder:text-cb-muted"
        />
        {focused && (
          <span
            className="h-4 w-[2px] animate-blink bg-cb-hover"
            aria-hidden="true"
          />
        )}
      </div>

      {/* filter pills */}
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORIES.map((c) => {
          const selected = c === category
          return (
            <motion.button
              key={c}
              layout
              type="button"
              onClick={() => onCategory(c)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-1.5 font-sans text-[13px] font-medium transition-colors duration-200 ${
                selected
                  ? 'border-cb-accent bg-cb-accent text-cb-text'
                  : 'border-cb-accent bg-transparent text-cb-hover hover:bg-[#0f2a1a]'
              }`}
            >
              {c}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
