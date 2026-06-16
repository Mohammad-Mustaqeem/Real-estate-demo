import { motion } from 'framer-motion'
import { Home, Search } from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="container-px mx-auto flex max-w-2xl flex-col items-center gap-6 py-48 text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="font-display text-8xl font-bold text-gradient-gold sm:text-9xl"
        >
          404
        </motion.p>
        <h1 className="text-2xl font-bold sm:text-3xl">This page has moved on</h1>
        <p className="text-white/55">
          The page you're looking for doesn't exist — but the perfect home still might.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button to="/" icon={Home}>Back home</Button>
          <Button to="/properties" variant="outline" icon={Search}>Browse properties</Button>
        </div>
      </div>
    </PageTransition>
  )
}
