import { forwardRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, MapPin, BedDouble, Bath, Maximize, ArrowUpRight } from 'lucide-react'

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const PropertyCard = forwardRef(function PropertyCard({ property, index = 0 }, ref) {
  const [liked, setLiked] = useState(false)

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      custom={index}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative overflow-hidden rounded-4xl glass-strong shadow-soft"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />

        {/* Badge */}
        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1.5 text-xs font-medium tracking-wide text-gold-100">
          {property.badge}
        </span>

        {/* Favorite */}
        <button
          type="button"
          aria-label={liked ? 'Remove from favourites' : 'Add to favourites'}
          onClick={(e) => {
            e.preventDefault()
            setLiked((v) => !v)
          }}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full glass text-white transition-transform duration-300 hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              liked ? 'fill-gold-300 text-gold-300' : 'text-white'
            }`}
          />
        </button>

        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <span className="text-2xl font-bold text-white drop-shadow">{property.priceLabel}</span>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 p-6">
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-gold-100">
            {property.title}
          </h3>
          <p className="flex items-center gap-1.5 text-sm text-white/50">
            <MapPin className="h-3.5 w-3.5 text-gold-300" />
            {property.location}
          </p>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 border-t border-white/10 pt-4 text-sm text-white/60">
          {property.beds > 0 && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-gold-300/80" /> {property.beds}
            </span>
          )}
          {property.baths > 0 && (
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-gold-300/80" /> {property.baths}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-gold-300/80" />
            {property.area.toLocaleString()} ft²
          </span>
        </div>

        <Link
          to={`/properties/${property.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-200 transition-colors hover:text-gold-100"
        >
          View Residence
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Glow border on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-4xl ring-1 ring-inset ring-transparent transition-all duration-500 group-hover:ring-gold-300/30 group-hover:shadow-glow" />
    </motion.div>
  )
})

export default PropertyCard
