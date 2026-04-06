import { motion } from 'framer-motion'

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card-surface h-full p-8 sm:p-9"
    >
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-mocha">
        Client testimonial
      </p>
      <p className="mt-5 text-lg leading-8 text-stone">"{testimonial.quote}"</p>
      <div className="mt-8">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
          {testimonial.name}
        </h3>
        <p className="mt-1 text-sm text-stone">{testimonial.role}</p>
      </div>
    </motion.article>
  )
}

export default TestimonialCard
