import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import ArticleCard from './ArticleCard'
import { articles } from '../data/articles'

export default function LatestArticles() {
  const navigate = useNavigate()
  // articles array is newest-first; just take the first 3
  const latest = articles.slice(0, 3)

  return (
    <section className="bg-cb-bg px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-end justify-between"
        >
          <div>
            <p
              className="mb-3 font-sans text-xs font-medium text-cb-hover"
              style={{ letterSpacing: '3px' }}
            >
              // latest drops
            </p>
            <h2
              className="font-display text-4xl font-bold text-cb-text md:text-[44px]"
              style={{ letterSpacing: '-1px' }}
            >
              from the field.
            </h2>
          </div>
          <motion.button
            type="button"
            onClick={() => navigate('/blog')}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="hidden font-sans text-sm font-medium text-cb-hover md:inline-block"
          >
            all field notes →
          </motion.button>
        </motion.div>

        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center md:hidden"
        >
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="font-sans text-sm font-medium text-cb-hover"
          >
            all field notes →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
