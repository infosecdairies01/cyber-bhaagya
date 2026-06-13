import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import LBracketOverlay from './LBracketOverlay'
import type { ArticleMeta } from '../data/articles'

export default function FeaturedPost({ article }: { article: ArticleMeta }) {
  const navigate = useNavigate()

  return (
    <div className="mx-auto mb-10 max-w-6xl px-6">
      <motion.article
        initial={{ scale: 0.97, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        onClick={() => navigate(`/blog/${article.slug}`)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') navigate(`/blog/${article.slug}`)
        }}
        tabIndex={0}
        role="link"
        aria-label={article.title}
        data-cursor-hover
        className="group grid min-h-[500px] cursor-pointer grid-cols-1 overflow-hidden rounded-[20px] border border-cb-border bg-cb-surface md:grid-cols-2"
      >
        <div className="relative min-h-[260px] overflow-hidden md:rounded-l-[20px]">
          <img
            src={article.coverImage}
            alt=""
            width={800}
            height={600}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 [transition-timing-function:cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-[400ms] group-hover:bg-black/25" />
          <LBracketOverlay />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-[70px] w-[70px] scale-[0.7] items-center justify-center rounded-full bg-[rgba(26,107,60,0.25)] text-[28px] font-medium text-cb-hover opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              +
            </div>
          </div>
        </div>

        <div className="flex flex-col p-8 md:p-12">
          <div>
            <span className="mb-5 inline-block rounded-full border border-cb-border bg-cb-bg px-3 py-1 font-sans text-[11px] font-medium text-cb-hover">
              // FEATURED
            </span>
            <h2
              className="font-display text-3xl font-bold text-cb-text md:text-[44px]"
              style={{ letterSpacing: '-1px', lineHeight: 1.1 }}
            >
              {article.title}
            </h2>
            <p className="mt-4 font-sans text-base leading-[1.75] text-cb-muted">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
            <span
              className="rounded-full px-2.5 py-1 font-sans text-[10px] font-medium text-white"
              style={{ backgroundColor: article.categoryColor }}
            >
              {article.category}
            </span>
            <span className="font-sans text-[13px] text-cb-muted">
              {article.date} · {article.readTime}
            </span>
            <motion.span
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="font-sans text-sm font-medium text-cb-hover"
            >
              Read Article →
            </motion.span>
          </div>
        </div>
      </motion.article>
    </div>
  )
}
