import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, BedDouble, Bath, Maximize, Check, Phone, Mail, Calendar,
  Share2, Heart, ArrowLeft, Building2, Send,
} from 'lucide-react'
import PageTransition from '../components/common/PageTransition'
import PropertyCard from '../components/ui/PropertyCard'
import Button from '../components/ui/Button'
import { getPropertyById, getRelated } from '../data/properties'

export default function PropertyDetails() {
  const { id } = useParams()
  const property = getPropertyById(id)
  const [active, setActive] = useState(0)
  const [sent, setSent] = useState(false)

  if (!property) {
    return (
      <PageTransition>
        <div className="container-px mx-auto flex max-w-3xl flex-col items-center gap-5 py-48 text-center">
          <h1 className="text-3xl font-bold">Residence not found</h1>
          <p className="text-white/55">The property you're looking for may have been sold or removed.</p>
          <Button to="/properties" icon={ArrowLeft}>Back to portfolio</Button>
        </div>
      </PageTransition>
    )
  }

  const related = getRelated(property.id)
  const facts = [
    { icon: BedDouble, label: 'Bedrooms', value: property.beds || '—' },
    { icon: Bath, label: 'Bathrooms', value: property.baths || '—' },
    { icon: Maximize, label: 'Area', value: `${property.area.toLocaleString()} ft²` },
    { icon: Building2, label: 'Type', value: property.type },
  ]

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    e.target.reset()
  }

  return (
    <PageTransition>
      <div className="container-px mx-auto max-w-7xl pt-32 sm:pt-36">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-gold-200">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
          <div className="flex items-center gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-full glass text-white/70 transition-colors hover:text-gold-200">
              <Share2 className="h-4 w-4" />
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full glass text-white/70 transition-colors hover:text-gold-200">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full glass px-3 py-1 text-xs font-medium text-gold-100">{property.status}</span>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">{property.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-white/55">
              <MapPin className="h-4 w-4 text-gold-300" /> {property.location}
            </p>
          </div>
          <p className="text-3xl font-bold text-gradient-gold sm:text-4xl">{property.priceLabel}</p>
        </div>

        {/* Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          <motion.div
            key={active}
            initial={{ opacity: 0.4, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-4xl shadow-soft-lg"
          >
            <img src={property.gallery[active]} alt={property.title} className="aspect-[16/11] w-full object-cover" />
          </motion.div>
          <div className="grid grid-cols-4 gap-3 lg:grid-cols-2">
            {property.gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActive(i)}
                className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                  active === i ? 'ring-2 ring-gold-300' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${property.title} view ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover lg:aspect-[16/11]" />
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.8fr_1fr]">
          {/* Left */}
          <div className="space-y-12">
            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-3xl glass p-5 text-center">
                  <f.icon className="mx-auto h-6 w-6 text-gold-300" />
                  <p className="mt-3 text-lg font-semibold text-white">{f.value}</p>
                  <p className="text-xs uppercase tracking-wider text-white/45">{f.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold">About this residence</h2>
              <p className="mt-4 leading-relaxed text-white/60">{property.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-bold">Amenities</h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2.5 rounded-2xl glass px-4 py-3 text-sm text-white/75">
                    <Check className="h-4 w-4 shrink-0 text-gold-300" /> {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Floor plan */}
            <div>
              <h2 className="text-2xl font-bold">Floor plan</h2>
              <div className="mt-5 overflow-hidden rounded-4xl glass p-6">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                  alt="Floor plan"
                  loading="lazy"
                  className="w-full rounded-2xl object-cover opacity-90"
                />
              </div>
            </div>

            {/* Map placeholder */}
            <div>
              <h2 className="text-2xl font-bold">Location</h2>
              <div className="relative mt-5 flex aspect-[16/8] items-center justify-center overflow-hidden rounded-4xl glass">
                <div className="absolute inset-0 bg-grid-faint [background-size:40px_40px]" />
                <div className="relative flex flex-col items-center gap-2 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-ink-950">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <p className="font-medium text-white">{property.location}</p>
                  <p className="text-sm text-white/45">Interactive map available on request</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: sticky agent + inquiry */}
          <div className="lg:sticky lg:top-28 lg:h-fit lg:space-y-6">
            {/* Agent */}
            <div className="rounded-4xl glass-strong p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <img src={property.agent.avatar} alt={property.agent.name} className="h-16 w-16 rounded-2xl object-cover ring-2 ring-gold-300/40" />
                <div>
                  <p className="font-semibold text-white">{property.agent.name}</p>
                  <p className="text-sm text-gold-200">{property.agent.role}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <a href={`tel:${property.agent.phone}`} className="flex items-center justify-center gap-2 rounded-2xl glass px-4 py-3 text-sm text-white transition-colors hover:text-gold-200">
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a href={`mailto:concierge@aureliaestates.com`} className="flex items-center justify-center gap-2 rounded-2xl glass px-4 py-3 text-sm text-white transition-colors hover:text-gold-200">
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>

            {/* Inquiry */}
            <form onSubmit={submit} className="rounded-4xl glass-strong p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Calendar className="h-5 w-5 text-gold-300" /> Request a viewing
              </h3>
              <div className="mt-5 space-y-3">
                <input required placeholder="Full name" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none" />
                <input required type="email" placeholder="Email address" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none" />
                <input placeholder="Phone (optional)" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none" />
                <textarea
                  rows={3}
                  defaultValue={`I'm interested in ${property.title}.`}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-300/50 focus:outline-none"
                />
              </div>
              <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02]">
                {sent ? <><Check className="h-4 w-4" /> Request sent</> : <><Send className="h-4 w-4" /> Send inquiry</>}
              </button>
            </form>
          </div>
        </div>

        {/* Related */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold sm:text-3xl">You may also <span className="text-gradient-gold">love</span></h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
