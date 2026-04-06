import { motion } from 'framer-motion'

function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="card-surface flex h-full flex-col overflow-hidden"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col space-y-3 p-6 sm:p-7">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-mocha">
          {product.group}
        </p>
        <h3 className="text-[1.35rem] font-semibold leading-[1.18] tracking-[-0.02em] text-ink sm:text-[1.6rem]">
          {product.name}
        </h3>
        <p className="text-sm leading-7 text-stone/95">{product.description}</p>
      </div>
    </motion.article>
  )
}

export default ProductCard
