import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, MapPin, Building, Star, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const navigate = useNavigate()
  const [type, setType] = useState('Villa')
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 120])
  const fgY = useTransform(scrollY, [0, 600], [0, -40])

  const search = (e) => {
    e.preventDefault()
    navigate('/properties')
  }

  return (
    <section className="relative min-h-screen overflow-hidden pt-28 sm:pt-32">
      {/* Parallax hero image */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury modern residence"
          className="h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/50" />
      </motion.div>

      <div className="container-px mx-auto max-w-7xl">
        <motion.div style={{ y: fgY }} className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.span
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-200"
            >
              <Star className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
              Award-winning luxury brokerage
            </motion.span>

            <motion.h1
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="show"
              className="mt-6 text-balance text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
            >
              We craft the
              <br />
              <span className="text-gradient-gold">future of living</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="show"
              className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-white/60"
            >
              A curated portfolio of the world's most exceptional residences — paired with
              discreet, white-glove advisory from first viewing to final signature.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button to="/properties" size="lg" icon={ArrowRight}>
                Explore Residences
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Book a Consultation
              </Button>
            </motion.div>

            {/* Glass search */}
            <motion.form
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate="show"
              onSubmit={search}
              className="mt-10 rounded-4xl glass-strong p-3 shadow-soft sm:max-w-2xl"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3">
                  <MapPin className="h-5 w-5 shrink-0 text-gold-300" />
                  <span className="flex flex-col">
                    <span className="text-[0.65rem] uppercase tracking-wider text-white/40">Location</span>
                    <input
                      placeholder="Where to?"
                      className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                    />
                  </span>
                </label>
                <span className="hidden h-10 w-px bg-white/10 sm:block" />
                <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3">
                  <Building className="h-5 w-5 shrink-0 text-gold-300" />
                  <span className="flex flex-1 flex-col">
                    <span className="text-[0.65rem] uppercase tracking-wider text-white/40">Type</span>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-transparent text-sm text-white focus:outline-none [&>option]:bg-ink-800"
                    >
                      <option>Villa</option>
                      <option>Apartment</option>
                      <option>Commercial</option>
                      <option>Land</option>
                    </select>
                  </span>
                </label>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gold-gradient px-6 py-4 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02]"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>
              </div>
            </motion.form>

            {/* Trust indicators */}
            <motion.div
              variants={fadeUp}
              custom={5}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/50"
            >
              <span className="flex items-center gap-2">
                <span className="flex -space-x-2">
                  {[
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80',
                  ].map((src) => (
                    <img key={src} src={src} alt="" className="h-7 w-7 rounded-full border-2 border-ink-900 object-cover" />
                  ))}
                </span>
                1,850+ delighted clients
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-gold-300 text-gold-300" />
                4.9/5 average rating
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
