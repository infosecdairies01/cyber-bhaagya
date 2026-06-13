import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import LBracketOverlay from './LBracketOverlay'
import type { ArticleMeta } from '../data/articles'

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

interface Props {
  article: ArticleMeta
  className?: string
}

export default function ArticleCard({ article, className = '' }: Props) {
  const navigate = useNavigate()

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.01 }}
      onClick={() => navigate(`/blog/${article.slug}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/blog/${article.slug}`)
      }}
      tabIndex={0}
      role="link"
      aria-label={article.title}
      data-cursor-hover
      className={`group cursor-pointer overflow-hidden rounded-2xl border border-cb-border bg-cb-surface ${className}`}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={article.coverImage}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 [transition-timing-function:cubic-bezier(0.33,1,0.68,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-[400ms] group-hover:bg-black/25" />
        <LBracketOverlay />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-[70px] w-[70px] scale-[0.7] items-center justify-center rounded-full bg-[rgba(26,107,60,0.25)] text-[28px] font-medium text-cb-hover opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
            +
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="mr-3 flex-1 font-display text-[19px] font-medium leading-snug text-cb-text">
            {article.title}
          </h3>
          <span
            className="whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[10px] font-medium text-white"
            style={{ backgroundColor: article.categoryColor }}
          >
            {article.category}
          </span>
        </div>
        <div className="mt-2 flex gap-3 font-sans text-xs text-cb-muted">
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
        <p className="mt-2 line-clamp-2 font-sans text-[13px] leading-relaxed text-cb-muted">
          {article.excerpt}
        </p>
        <motion.span
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="mt-3 inline-block font-sans text-[13px] font-medium text-cb-hover"
        >
          Read more →
        </motion.span>
      </div>
    </motion.article>
  )
}
