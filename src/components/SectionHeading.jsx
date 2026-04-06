import { motion } from 'framer-motion'

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={alignment}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 font-display text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-[1rem] leading-8 text-stone sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

export default SectionHeading
