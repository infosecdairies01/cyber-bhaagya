import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ArticleBody from '../components/ArticleBody'
import ConnectSection from '../components/ConnectSection'
import BlogCard from '../components/BlogCard'
import Footer from '../components/Footer'
import { articles } from '../data/articles'
import { formatDate, getPost } from '../utils/getPosts'

// thin reading-progress bar at top
function ReadingBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return (
    <motion.div
      style={{ scaleX, transformOrigin: 'left' }}
      className="fixed left-0 top-0 z-[100] h-[2px] w-full bg-cb-hover"
    />
  )
}

export default function Article() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const post = slug ? getPost(slug) : undefined

  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 600], [0, 90])

  if (!post) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex min-h-screen flex-col items-center justify-center gap-6 bg-cb-bg px-6 text-center"
      >
        <p className="font-sans text-xs font-medium text-cb-hover" style={{ letterSpacing: '3px' }}>
          // 404
        </p>
        <h1 className="font-display text-4xl font-bold text-cb-text">
          this trail goes cold.
        </h1>
        <Link to="/blog" className="font-sans text-sm font-medium text-cb-hover hover:underline">
          ← back to field notes
        </Link>
      </motion.main>
    )
  }

  const { meta, Component } = post
  // related: same category first, then anything else, max 2
  const related = [
    ...articles.filter((a) => a.slug !== meta.slug && a.category === meta.category),
    ...articles.filter((a) => a.slug !== meta.slug && a.category !== meta.category),
  ].slice(0, 2)

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="min-h-screen bg-cb-bg"
    >
      <ReadingBar />

      {/* ── back nav ── */}
      <div className="mx-auto max-w-[800px] px-6 pt-32">
        <motion.button
          type="button"
          onClick={() => navigate(-1)}
          whileHover={{ x: -4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="flex items-center gap-2 font-sans text-sm font-medium text-cb-muted transition-colors hover:text-cb-hover"
        >
          <span className="text-cb-hover">←</span> back to field notes
        </motion.button>
      </div>

      {/* ── article header ── */}
      <header className="mx-auto mt-8 max-w-[800px] px-6">
        {/* category + meta row */}
        <div className="flex items-center gap-3">
          <span
            className="rounded-full px-2.5 py-1 font-sans text-[10px] font-medium text-white"
            style={{ backgroundColor: meta.categoryColor }}
          >
            {meta.category}
          </span>
          <span className="font-sans text-xs text-cb-muted">
            {formatDate(meta.date)} · {meta.readTime} read
          </span>
        </div>

        {/* title */}
        <h1
          className="mt-5 font-display font-bold text-cb-text"
          style={{
            fontSize: 'clamp(30px, 4.5vw, 54px)',
            letterSpacing: '-1.5px',
            lineHeight: 1.08,
          }}
        >
          {meta.title}
        </h1>

        {/* excerpt / lede */}
        {meta.excerpt && (
          <p className="mt-4 font-sans text-lg leading-relaxed text-cb-muted" style={{ maxWidth: '640px' }}>
            {meta.excerpt}
          </p>
        )}

        {/* divider with accent dot */}
        <div className="mt-8 flex items-center gap-4">
          <span className="h-1.5 w-1.5 rounded-full bg-cb-hover" />
          <hr className="flex-1 border-cb-border" />
        </div>
      </header>

      {/* ── hero image with parallax ── */}
      <div className="mx-auto mt-8 max-w-[960px] overflow-hidden px-6">
        <motion.div style={{ y: imgY }}>
          <img
            src={meta.coverImage}
            alt=""
            width={1280}
            height={720}
            className="w-full rounded-2xl object-cover shadow-2xl"
            style={{ maxHeight: '500px' }}
          />
        </motion.div>
      </div>

      {/* ── body ── */}
      <article>
        <ArticleBody>
          <Component />
        </ArticleBody>
      </article>

      {/* ── tags + connect + related ── */}
      <div className="mx-auto max-w-[700px] px-6 pb-24">
        {meta.tags && meta.tags.length > 0 && (
          <div className="mt-14 flex flex-wrap gap-2">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-cb-border bg-cb-surface px-3 py-1 font-sans text-xs font-medium text-cb-muted transition-colors hover:border-cb-accent hover:text-cb-hover"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <ConnectSection />

        {related.length > 0 && (
          <section className="mt-16" aria-label="Related articles">
            <p
              className="mb-6 font-sans text-xs font-medium text-cb-hover"
              style={{ letterSpacing: '3px' }}
            >
              // you might also like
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
