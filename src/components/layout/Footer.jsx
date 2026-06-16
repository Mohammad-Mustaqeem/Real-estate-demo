import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Linkedin, Twitter, MapPin, Phone, Mail, ArrowRight, Check } from 'lucide-react'
import Logo from './Logo'
import { navLinks, site } from '../../data/site'
import { services } from '../../data/services'

const socials = [
  { icon: Instagram, href: site.socials.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.socials.facebook, label: 'Facebook' },
  { icon: Linkedin, href: site.socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: site.socials.twitter, label: 'Twitter' },
]

export default function Footer() {
  const [sent, setSent] = useState(false)

  const subscribe = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    e.target.reset()
  }

  return (
    <footer className="relative z-10 mt-10 border-t border-white/10 bg-ink-900/60">
      {/* Newsletter band */}
      <div className="container-px mx-auto max-w-7xl">
        <div className="relative -translate-y-1/2 overflow-hidden rounded-4xl glass-strong p-8 shadow-soft md:p-12">
          <div className="absolute inset-0 bg-gold-radial opacity-60" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold sm:text-3xl">Join the inner circle</h3>
              <p className="mt-2 text-white/55">
                Off-market listings and market intelligence, delivered before they go public.
              </p>
            </div>
            <form onSubmit={subscribe} className="flex w-full max-w-md items-center gap-2">
              <input
                type="email"
                required
                placeholder="Your email address"
                className="h-12 w-full rounded-full border border-white/10 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none"
              />
              <button
                type="submit"
                className="grid h-12 min-w-12 shrink-0 place-items-center rounded-full bg-gold-gradient px-5 text-ink-950 transition-transform hover:scale-105"
              >
                {sent ? <Check className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-px mx-auto max-w-7xl pb-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              {site.name} curates the world's most exceptional homes, pairing timeless
              taste with white-glove, end-to-end advisory.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -3 }}
                  className="grid h-10 w-10 place-items-center rounded-full glass text-white/70 transition-colors hover:text-gold-200"
                >
                  <s.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">Explore</h4>
            <ul className="space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/50 transition-colors hover:text-gold-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">Services</h4>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <Link to="/services" className="text-white/50 transition-colors hover:text-gold-200">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/80">Contact</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={`tel:${site.phone}`} className="flex gap-2.5 transition-colors hover:text-gold-200">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-2.5 transition-colors hover:text-gold-200">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-white/40 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <span className="transition-colors hover:text-white/70">Privacy Policy</span>
            <span className="transition-colors hover:text-white/70">Terms of Service</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
