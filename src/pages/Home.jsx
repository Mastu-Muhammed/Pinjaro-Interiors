import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import CtaSection from '../components/CtaSection'
import HeroSlider from '../components/HeroSlider'
import MarqueeSection from '../components/MarqueeSection'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import TestimonialCard from '../components/TestimonialCard'
import TrustSection from '../components/TrustSection'
import {
  categories,
  heroSlides,
  products,
  testimonials,
  trustStatements,
  trustStats,
} from '../data/siteData'

function Home() {
  const featuredProducts = products.filter((product) => product.featured)

  return (
    <>
      <HeroSlider slides={heroSlides} />
      <MarqueeSection />

      <TrustSection trustStats={trustStats} trustStatements={trustStatements} />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Collections"
            title="Explore furniture collections designed around how you live."
            description="Start with the room experience you want to shape, then discover bespoke pieces tailored to your home."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {categories.map((category, index) => (
              <CategoryCard key={category.slug} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white/58">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured products"
            title="Our work blends refined materials with quietly confident design."
            description="A curated selection of bespoke pieces across seating, eating, and sleeping collections."
          />
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </motion.div>
          <div className="mt-12 flex justify-center">
            <Link to="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by homeowners, developers, and private clients across the UK."
            description="Our process combines design clarity, reliable delivery, and premium craftsmanship from concept to installation."
            align="center"
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Start your project"
        title="Create a furniture scheme that feels bespoke from the first glance to the final detail."
        description="From initial concepts to final installation, we shape tailored furniture around your home, lifestyle, and design direction."
        primaryLabel="Get Custom Furniture"
        secondaryLabel="Request a Quote"
      />
    </>
  )
}

export default Home
