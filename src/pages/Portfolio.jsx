import { useState } from 'react'
import { motion } from 'framer-motion'
import CtaSection from '../components/CtaSection'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/siteData'

const filters = ['All', ...categories.map((category) => category.name)]

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? products
      : products.filter(
          (product) =>
            categories.find((category) => category.name === activeCategory)?.slug ===
            product.category,
        )

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A curated portfolio of bespoke furniture for contemporary British interiors."
        description="Explore selected pieces across seating, dining, and bedroom collections, each shaped with precise proportions, premium finishes, and a quiet sense of luxury."
      />

      <section className="section-space">
        <div className="container-shell">
          <div className="mb-10 flex flex-wrap gap-3">
            {filters.map((category) => {
              const isActive = activeCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-ink text-ivory'
                      : 'border border-black/10 bg-white text-stone hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <motion.div layout className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProductCard
                key={`${activeCategory}-${project.name}`}
                product={project}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <CtaSection
        eyebrow="Tailored to your project"
        title="Seen something that feels right for your space?"
        description="We can adapt dimensions, finishes, upholstery, and detailing to suit your room, architectural style, and practical requirements."
        primaryLabel="Request a Quote"
        secondaryLabel="Contact Us"
      />
    </>
  )
}

export default Portfolio
