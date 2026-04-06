import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <Link
        to={`/${category.slug}`}
        className="group relative block overflow-hidden rounded-[2rem] shadow-soft"
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-black/25 to-transparent transition duration-500 group-hover:from-black/75 group-hover:via-black/35" />
        <img
          src={category.image}
          alt={category.name}
          className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[380px] lg:h-[420px]"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sand">
            Explore collection
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
            {category.name}
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-7 text-white/80">
            {category.tagline}
          </p>
          <p className="mt-5 text-sm font-medium text-white">View collection</p>
        </div>
      </Link>
    </motion.div>
  )
}

export default CategoryCard
