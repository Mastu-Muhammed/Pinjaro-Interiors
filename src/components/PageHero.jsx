import { motion } from 'framer-motion'

function PageHero({ eyebrow, title, description }) {
  return (
    <section className="container-shell pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card-surface relative overflow-hidden px-6 py-16 sm:px-10 lg:px-14 lg:py-24"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-sand/20 via-transparent to-transparent" />
        <div className="relative max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone sm:text-[1.05rem]">
            {description}
          </p>
        </div>
      </motion.div>
    </section>
  )
}

export default PageHero
