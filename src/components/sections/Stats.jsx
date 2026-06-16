import { motion } from 'framer-motion'
import Counter from '../ui/Counter'
import { stats } from '../../data/site'

export default function Stats() {
  return (
    <section className="section-py">
      <div className="container-px mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 shadow-soft sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-gold-radial opacity-50" />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-gradient-gold sm:text-5xl lg:text-6xl">
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                  />
                </p>
                <p className="mt-3 text-sm uppercase tracking-wider text-white/55 sm:text-base">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
