import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import PropertyCard from '../ui/PropertyCard'
import Button from '../ui/Button'
import { getFeatured } from '../../data/properties'

export default function FeaturedProperties() {
  const featured = getFeatured()

  return (
    <section className="section-py">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row">
          <SectionHeading
            align="left"
            eyebrow="Featured Portfolio"
            title="Residences of"
            highlight="rare distinction"
            description="A handpicked selection from our global collection — each property chosen for its architecture, setting, and soul."
          />
          <Button to="/properties" variant="outline" icon={ArrowRight} className="shrink-0">
            View all properties
          </Button>
        </div>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.12 }}
        >
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
