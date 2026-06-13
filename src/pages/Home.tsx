import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import LatestArticles from '../components/LatestArticles'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="bg-cb-bg"
    >
      <HeroSection />
      <AboutSection />
      <LatestArticles />
      <Footer />
    </motion.main>
  )
}
