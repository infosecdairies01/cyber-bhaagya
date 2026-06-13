import { motion, useScroll, useTransform } from 'framer-motion'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArticleBody from '../components/ArticleBody'
import ConnectSection from '../components/ConnectSection'
import BlogCard from '../components/BlogCard'
import Footer from '../components/Footer'
import { articles } from '../data/articles'
import { formatDate, getPost } from '../utils/getPosts'

export default function Article() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const post = slug ? getPost(slug) : undefined

  const { scrollY } = useScroll()
  // parallax — hero image moves slower than the scroll
  const imgY = useTransform(scrollY, [0, 600], [0, 80])

  if (!post) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex min-h-screen flex-col items-center justify-center gap-6 bg-cb-bg px-6 text-center"
      >
        <h1 className="font-display text-4xl font-bold text-cb-text">
          404 — this trail goes cold.
        </h1>
        <Link
          to="/blog"
          className="font-sans text-sm font-medium text-cb-hover hover:underline"
        >
          ← back to field notes
        </Link>
      </motion.main>
    )
  }

  const { meta, Component } = post
  const related = articles.filter((a) => a.slug !== meta.slug).slice(0, 2)

  return (
    <motion.main
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="min-h-screen bg-cb-bg"
    >
      {/* back */}
      <div className="mx-auto max-w-[740px] px-6 pt-32">
        <motion.button
          type="button"
          onClick={() => navigate(-1)}
          whileHover={{ x: -4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="font-sans text-sm font-medium text-cb-hover"
        >
          ← back to field notes
        </motion.button>
      </div>

      {/* header */}
      <header className="mx-auto mt-6 max-w-[740px] px-6">
        <span
          className="inline-block rounded-full px-2.5 py-1 font-sans text-[10px] font-medium text-white"
          style={{ backgroundColor: meta.categoryColor }}
        >
          {meta.category}
        </span>
        <h1
          className="mt-3 font-display font-bold text-cb-text"
          style={{
            fontSize: 'clamp(32px, 5vw, 58px)',
            letterSpacing: '-1.5px',
            lineHeight: 1.05,
          }}
        >
          {meta.title}
        </h1>
        <p className="mt-3 font-sans text-sm text-cb-muted">
          {formatDate(meta.date)} · {meta.readTime}
        </p>
        <hr className="mt-6 border-cb-accent opacity-60" />
      </header>

      {/* hero image with parallax */}
      <div className="mx-auto mt-8 max-w-[900px] overflow-hidden px-6">
        <motion.div style={{ y: imgY }}>
          <img
            src={meta.coverImage}
            alt=""
            width={1280}
            height={720}
            className="max-h-[480px] w-full rounded-2xl object-cover"
          />
        </motion.div>
      </div>

      {/* body */}
      <article>
        <ArticleBody>
          <Component />
        </ArticleBody>
      </article>

      <div className="mx-auto max-w-[680px] px-6 pb-24">
        {/* tags */}
        {meta.tags && meta.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-cb-accent px-3 py-1 font-sans text-xs font-medium text-cb-hover"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <ConnectSection />

        {/* related */}
        {related.length > 0 && (
          <section className="mt-16" aria-label="Related articles">
            <p
              className="mb-6 font-sans text-xs font-medium text-cb-hover"
              style={{ letterSpacing: '3px' }}
            >
              you might also like //
            </p>
            <motion.div
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2"
            >
              {related.map((a) => (
                <BlogCard key={a.slug} article={a} />
              ))}
            </motion.div>
          </section>
        )}
      </div>

      <Footer />
    </motion.main>
  )
}
