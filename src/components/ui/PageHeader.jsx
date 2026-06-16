import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ eyebrow, title, highlight, description, crumbs = [] }) {
  return (
    <header className="relative overflow-hidden pb-12 pt-36 sm:pt-40">
      <div className="absolute inset-0 -z-10 bg-gold-radial opacity-40" />
      <div className="container-px mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-1.5 text-sm text-white/45"
        >
          <Link to="/" className="transition-colors hover:text-gold-200">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.to ? (
                <Link to={c.to} className="transition-colors hover:text-gold-200">{c.label}</Link>
              ) : (
                <span className="text-gold-200">{c.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
              {eyebrow}
            </motion.span>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-balance text-lg leading-relaxed text-white/55"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </header>
  )
}
