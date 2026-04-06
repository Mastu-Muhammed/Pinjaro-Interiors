import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function CtaSection({
  eyebrow = 'Start your project',
  title,
  description,
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}) {
  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[linear-gradient(135deg,#ecddca_0%,#f6efe7_52%,#e6d0b4_100%)] px-6 py-14 text-ink shadow-soft sm:px-10 lg:px-14 lg:py-16"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[40rem]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#6f5438]">
                {eyebrow}
              </p>
              <h2 className="mt-4 text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#4b3825]">
                {description}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to={primaryTo} className="btn-primary">
                {primaryLabel}
              </Link>
              <Link
                to={secondaryTo}
                className="btn-secondary border-black/15 bg-white/70 hover:bg-ink"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CtaSection
