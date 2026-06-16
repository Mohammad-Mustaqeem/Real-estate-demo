import { motion } from 'framer-motion'
import { ShieldCheck, Gem, Globe2, Headphones } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const reasons = [
  {
    icon: Gem,
    title: 'Curated Excellence',
    text: 'Every listing is personally vetted for architecture, provenance, and lasting value — no compromises.',
  },
  {
    icon: ShieldCheck,
    title: 'Absolute Discretion',
    text: 'Private, confidential representation that protects your identity and your interests at every step.',
  },
  {
    icon: Globe2,
    title: 'Global Network',
    text: 'Offices and partners across 32 cities give you off-market access to the world\'s finest homes.',
  },
  {
    icon: Headphones,
    title: 'White-Glove Service',
    text: 'A dedicated advisor accompanies you end to end, from first viewing through to keys in hand.',
  },
]

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function WhyChooseUs() {
  return (
    <section className="section-py">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: image collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:col-span-5"
          >
            <div className="overflow-hidden rounded-4xl shadow-soft-lg">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
                alt="Luxury interior"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: reasons */}
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Why Aurelia"
              title="The standard for"
              highlight="discerning buyers"
              description="We pair an obsession with detail and a deep market network to make extraordinary property ownership effortless."
            />

            <motion.div
              className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ staggerChildren: 0.12 }}
            >
              {reasons.map((r) => (
                <motion.div
                  key={r.title}
                  variants={item}
                  whileHover={{ y: -6 }}
                  className="group rounded-4xl glass p-6 transition-shadow duration-500 hover:shadow-glow"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-gradient text-ink-950 transition-transform duration-500 group-hover:scale-110">
                    <r.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{r.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
