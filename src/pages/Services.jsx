import { motion } from 'framer-motion'
import { Check, ArrowRight, Phone } from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import CTASection from '../components/sections/CTASection'
import { services } from '../data/services'
import { site } from '../data/site'

const steps = [
  { n: '01', title: 'Discovery', text: 'We listen first — understanding your taste, goals, and timeline in a private consultation.' },
  { n: '02', title: 'Curation', text: 'A tailored shortlist of on- and off-market residences matched precisely to your brief.' },
  { n: '03', title: 'Negotiation', text: 'We secure the best possible terms with discretion, protecting your interests throughout.' },
  { n: '04', title: 'Completion', text: 'A seamless close and beyond — we remain your advisor long after the keys change hands.' },
]

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Services() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="What We Do"
        title="A full spectrum of"
        highlight="property expertise"
        description="From acquisition to investment advisory, every service is delivered with the same uncompromising standard."
        crumbs={[{ label: 'Services' }]}
      />

      {/* Services grid */}
      <section className="container-px mx-auto max-w-7xl pb-12">
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-4xl glass-strong p-8 shadow-soft transition-shadow duration-500 hover:shadow-glow"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-radial opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-ink-950 transition-transform duration-500 group-hover:scale-110">
                <s.icon className="h-7 w-7" />
              </span>
              <h3 className="relative mt-6 text-xl font-bold">{s.title}</h3>
              <p className="relative mt-1 text-sm text-gold-200">{s.short}</p>
              <p className="relative mt-4 text-sm leading-relaxed text-white/55">{s.description}</p>
              <ul className="relative mt-5 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/65">
                    <Check className="h-4 w-4 shrink-0 text-gold-300" /> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Work"
            title="A process built for"
            highlight="effortless outcomes"
            description="Four considered steps that turn an overwhelming search into a calm, curated experience."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative rounded-4xl glass p-7"
              >
                <span className="font-display text-5xl font-bold text-gradient-gold">{step.n}</span>
                <h4 className="mt-4 text-lg font-semibold text-white">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-gold-300/40 lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="container-px mx-auto max-w-7xl pb-4">
        <div className="flex flex-col items-center gap-6 rounded-[2.5rem] glass-strong p-10 text-center shadow-soft sm:p-14">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">
            Not sure where to <span className="text-gradient-gold">start?</span>
          </h2>
          <p className="max-w-xl text-white/55">
            Tell us what you're looking for and we'll recommend the right service — no obligation,
            entirely confidential.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" size="lg" icon={ArrowRight}>Get in touch</Button>
            <Button href={`tel:${site.phone}`} variant="outline" size="lg" icon={Phone}>Call an advisor</Button>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
