import PageTransition from '../components/common/PageTransition'
import Hero from '../components/sections/Hero'
import FeaturedProperties from '../components/sections/FeaturedProperties'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Categories from '../components/sections/Categories'
import Stats from '../components/sections/Stats'
import Testimonials from '../components/sections/Testimonials'
import CTASection from '../components/sections/CTASection'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <FeaturedProperties />
      <WhyChooseUs />
      <Categories />
      <Stats />
      <Testimonials />
      <CTASection />
    </PageTransition>
  )
}
