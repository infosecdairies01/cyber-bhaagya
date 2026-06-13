import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import BlogHeader from '../components/BlogHeader'
import SearchFilter from '../components/SearchFilter'
import FeaturedPost from '../components/FeaturedPost'
import BlogCard from '../components/BlogCard'
import Footer from '../components/Footer'
import { articles } from '../data/articles'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const isDefault = query.trim() === '' && category === 'All'
  // Always surface the newest article (index 0) as the hero when no filter is active
  const featured = isDefault ? articles[0] : undefined

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => {
      const matchCategory = category === 'All' || a.category === category
      const matchQuery =
        q === '' ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      return matchCategory && matchQuery
    })
  }, [query, category])

  const grid = filtered.filter((a) => a.slug !== featured?.slug)

  return (
    <motion.main
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="min-h-screen bg-cb-bg"
    >
      <BlogHeader
        onViewAll={() => {
          setQuery('')
          setCategory('All')
        }}
      />

      <SearchFilter
        query={query}
        onQuery={setQuery}
        category={category}
        onCategory={setCategory}
      />

      {featured && <FeaturedPost article={featured} />}

      <div className="mx-auto max-w-6xl px-6 pb-24">
        {grid.length > 0 ? (
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {grid.map((article, i) => (
              <BlogCard
                key={article.slug}
                article={article}
                // editorial asymmetry — first card runs wide
                className={i === 0 ? 'md:col-span-2' : ''}
              />
            ))}
          </motion.div>
        ) : (
          <p className="py-16 text-center font-sans text-sm text-cb-muted">
            nothing in the archives matches that. try another trail_
          </p>
        )}
      </div>

      <Footer />
    </motion.main>
  )
}
