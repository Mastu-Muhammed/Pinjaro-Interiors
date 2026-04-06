import { motion } from 'framer-motion'
import { Link, Navigate, useLocation } from 'react-router-dom'
import CtaSection from '../components/CtaSection'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import { categories, products } from '../data/siteData'

function CategoryPage() {
  const location = useLocation()
  const slug = location.pathname.replace('/', '')
  const category = categories.find((item) => item.slug === slug)

  if (!category) {
    return <Navigate to="/" replace />
  }

  const categoryProducts = products.filter((product) => product.category === slug)
  const groups = [...new Set(categoryProducts.map((product) => product.group))]

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={`${category.name} crafted for premium modern interiors.`}
        description={category.description}
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Collection"
            title={`Explore our ${category.name.toLowerCase()} range.`}
            description={category.tagline}
          />

          <div className="mt-12 space-y-14">
            {groups.map((group) => {
              const groupedProducts = categoryProducts.filter(
                (product) => product.group === group,
              )

              return (
                <div key={group}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                    className="mb-6 flex items-end justify-between gap-6"
                  >
                    <div>
                      <p className="eyebrow">{category.name}</p>
                      <h2 className="mt-3 text-3xl font-semibold text-ink">{group}</h2>
                    </div>
                  </motion.div>

                  <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {groupedProducts.map((product, index) => (
                      <ProductCard
                        key={`${slug}-${product.name}`}
                        product={product}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <Link to="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Request a quote"
        title={`Looking for bespoke ${category.name.toLowerCase()} furniture tailored to your space?`}
        description="We design, build, and install premium furniture collections shaped around your room dimensions, lifestyle, and finish preferences."
        primaryLabel="Request a Quote"
        secondaryLabel="Contact Us"
      />
    </>
  )
}

export default CategoryPage
