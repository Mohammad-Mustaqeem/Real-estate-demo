import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin, Phone, Mail, Clock, Send, Check, Instagram, Facebook, Linkedin, Twitter,
} from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import PageHeader from '../components/ui/PageHeader'
import { site } from '../data/site'

const details = [
  { icon: MapPin, label: 'Visit us', value: site.address, href: '#map' },
  { icon: Phone, label: 'Call us', value: site.phone, href: `tel:${site.phone}` },
  { icon: Mail, label: 'Email us', value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: 'Hours', value: site.hours, href: null },
]

const socials = [
  { icon: Instagram, href: site.socials.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.socials.facebook, label: 'Facebook' },
  { icon: Linkedin, href: site.socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: site.socials.twitter, label: 'Twitter' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    e.target.reset()
  }

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's start a"
        highlight="conversation"
        description="Whether you're buying, selling, or simply exploring, our advisors are ready to help — discreetly and without obligation."
        crumbs={[{ label: 'Contact' }]}
      />

      <div className="container-px mx-auto max-w-7xl pb-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* Left: details */}
          <div className="space-y-4">
            {details.map((d, i) => {
              const Wrapper = d.href ? motion.a : motion.div
              return (
                <Wrapper
                  key={d.label}
                  href={d.href || undefined}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-4xl glass-strong p-6 shadow-soft transition-colors hover:border-gold-300/30"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-ink-950">
                    <d.icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-white/45">{d.label}</p>
                    <p className="mt-1 break-words font-medium text-white">{d.value}</p>
                  </div>
                </Wrapper>
              )
            })}

            {/* Socials */}
            <div className="rounded-4xl glass-strong p-6 shadow-soft">
              <p className="text-xs uppercase tracking-wider text-white/45">Follow us</p>
              <div className="mt-3 flex items-center gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    className="grid h-11 w-11 place-items-center rounded-full glass text-white/70 transition-colors hover:text-gold-200"
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-4xl glass-strong p-8 shadow-soft sm:p-10"
          >
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm text-white/55">We typically respond within one business day.</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name" name="first" required />
              <Field label="Last name" name="last" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-white/65">I'm interested in</label>
              <select className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold-300/50 focus:outline-none [&>option]:bg-ink-800">
                <option>Buying a property</option>
                <option>Selling a property</option>
                <option>Renting a property</option>
                <option>Investment advisory</option>
                <option>General enquiry</option>
              </select>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-white/65">Message</label>
              <textarea
                rows={4}
                required
                placeholder="Tell us a little about what you're looking for…"
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-4 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.01] sm:w-auto sm:px-10"
            >
              {sent ? <><Check className="h-4 w-4" /> Message sent</> : <><Send className="h-4 w-4" /> Send message</>}
            </button>
          </motion.form>
        </div>

        {/* Map placeholder */}
        <div id="map" className="relative mt-8 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-4xl glass-strong shadow-soft">
          <div className="absolute inset-0 bg-grid-faint [background-size:48px_48px]" />
          <div className="absolute inset-0 bg-gold-radial opacity-40" />
          <div className="relative flex flex-col items-center gap-3 text-center">
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-ink-950 shadow-glow"
            >
              <MapPin className="h-7 w-7" />
            </motion.span>
            <p className="text-lg font-semibold text-white">{site.name} · Beverly Hills</p>
            <p className="text-sm text-white/45">{site.address}</p>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

function Field({ label, name, type = 'text', required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-white/65">
        {label} {required && <span className="text-gold-300">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none"
      />
    </div>
  )
}
