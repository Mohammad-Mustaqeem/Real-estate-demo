import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center'
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? 'items-center text-center mx-auto max-w-2xl' : 'items-start text-left max-w-xl'
      } ${className}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-200"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl"
      >
        {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-balance text-base leading-relaxed text-white/55 sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
