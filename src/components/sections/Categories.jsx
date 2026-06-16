import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { categories } from '../../data/site'

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Categories() {
  return (
    <section className="section-py">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Browse by Type"
          title="Find your"
          highlight="kind of extraordinary"
          description="From cliff-top villas to landmark towers, explore the categories that define our collection."
        />

        <motion.div
          className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              variants={item}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-4xl shadow-soft ${
                i === 0 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              <Link to={`/properties?type=${cat.filter}`} className="block">
                <div className="relative aspect-[4/5]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full glass text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl glass text-gold-200">
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white">{cat.name}</h3>
                  <p className="text-sm text-white/50">{cat.count} listings</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
