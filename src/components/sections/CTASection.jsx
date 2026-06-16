import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import Button from '../ui/Button'
import { site } from '../../data/site'

export default function CTASection() {
  return (
    <section className="section-py">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2.5rem] shadow-soft-lg"
        >
          <img
            src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=80"
            alt="Luxury home at dusk"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/80 to-ink-950/40" />

          <div className="relative px-8 py-16 sm:px-12 lg:px-20 lg:py-24">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-200">
                Private Consultation
              </span>
              <h2 className="mt-6 text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Ready to find your next <span className="text-gradient-gold">masterpiece?</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
                Speak with a senior advisor today. We'll understand your vision and curate a
                shortlist worthy of it — entirely on your terms.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" size="lg" icon={ArrowRight}>
                  Book your consultation
                </Button>
                <Button href={`tel:${site.phone}`} variant="ghost" size="lg" icon={Phone}>
                  {site.phone}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
