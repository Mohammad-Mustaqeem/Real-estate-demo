import { motion } from 'framer-motion'
import { Target, Eye, Award, Users } from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Counter from '../components/ui/Counter'
import CTASection from '../components/sections/CTASection'
import { team, milestones } from '../data/team'

const values = [
  { icon: Target, title: 'Our Mission', text: 'To make the pursuit of an exceptional home effortless, transparent, and deeply personal — for every client, every time.' },
  { icon: Eye, title: 'Our Vision', text: 'To be the most trusted name in luxury real estate, defining a new global standard for taste, integrity, and service.' },
]

const achievements = [
  { value: 2.4, prefix: '$', suffix: 'B+', label: 'Lifetime Sales' },
  { value: 1850, suffix: '+', label: 'Homes Placed' },
  { value: 32, suffix: '', label: 'Cities Worldwide' },
  { value: 15, suffix: '+', label: 'Years of Trust' },
]

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our Story"
        title="Crafted around"
        highlight="a single belief"
        description="That home is the ultimate luxury — and finding it should feel as extraordinary as the place itself."
        crumbs={[{ label: 'About' }]}
      />

      <div className="container-px mx-auto max-w-7xl pb-12">
        {/* Story */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-4xl shadow-soft-lg">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
                alt="Aurelia residence"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-4 rounded-3xl glass-strong p-5 shadow-soft sm:-right-8"
            >
              <p className="text-3xl font-bold text-gradient-gold">2009</p>
              <p className="text-sm text-white/55">Founded in Beverly Hills</p>
            </motion.div>
          </motion.div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="A boutique house with"
              highlight="global reach"
              description="Aurelia Estates was born from a simple frustration: that buying a remarkable home so often felt transactional. We set out to change that."
            />
            <p className="mt-5 leading-relaxed text-white/55">
              Today, our advisors operate across 32 cities, pairing intimate local knowledge with
              the resources of a global network. We represent fewer clients, more completely —
              because the relationships we build are the truest measure of our success.
            </p>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2">
          {values.map((v) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-4xl glass-strong p-8 shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-gradient text-ink-950">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-white/55">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-8 shadow-soft sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-gold-radial opacity-50" />
            <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-4xl font-bold text-gradient-gold sm:text-5xl">
                    <Counter value={a.value} prefix={a.prefix} suffix={a.suffix} decimals={a.value % 1 !== 0 ? 1 : 0} />
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-wider text-white/55">{a.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-py pt-0">
        <div className="container-px mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Our Journey"
            title="A timeline of"
            highlight="quiet milestones"
          />
          <div className="relative mt-14">
            <div className="absolute left-[19px] top-2 h-full w-px bg-gradient-to-b from-gold-300/60 to-transparent md:left-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-start gap-6 md:w-1/2 ${
                    i % 2 === 0 ? 'md:ml-auto md:flex-row-reverse md:pl-10 md:text-right' : 'md:pr-10'
                  }`}
                >
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-ink-950 md:absolute md:left-0 md:-translate-x-1/2">
                    <Award className="h-4 w-4" />
                  </span>
                  <div className="rounded-3xl glass p-6">
                    <p className="text-sm font-bold text-gold-200">{m.year}</p>
                    <h4 className="mt-1 text-lg font-semibold text-white">{m.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{m.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-py pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our People"
            title="The advisors behind"
            highlight="every great move"
            description="A close-knit team of specialists, united by an obsession with detail and a love of remarkable homes."
          />
          <motion.div
            className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            transition={{ staggerChildren: 0.12 }}
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={item}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-4xl glass-strong shadow-soft"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h4 className="text-lg font-semibold text-white">{member.name}</h4>
                    <p className="flex items-center gap-1.5 text-sm text-gold-200">
                      <Users className="h-3.5 w-3.5" /> {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  )
}
