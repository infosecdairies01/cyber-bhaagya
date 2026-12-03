import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'

const Home = lazy(() => import('./pages/Home'))
const Blog = lazy(() => import('./pages/Blog'))
const Article = lazy(() => import('./pages/Article'))

function PageFallback() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cb-bg"
      role="status"
      aria-label="Loading"
    >
      <span className="block h-7 w-3 animate-blink bg-cb-hover" />
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  // Disable browser scroll restoration so it never jumps to a saved position
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Article />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <Navbar />
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <AnimatedRoutes />
      </Suspense>
      <Analytics />
    </BrowserRouter>
  )
}
