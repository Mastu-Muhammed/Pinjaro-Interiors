import { motion } from 'framer-motion'
import BrandIcon from './BrandIcon'
import CountUpNumber from './CountUpNumber'

const statIcons = ['craft', 'layout', 'heart']

function TrustSection({ trustStats, trustStatements, className = '' }) {
  return (
    <section className={`section-space bg-[#efe5d8]/55 py-14 sm:py-18 ${className}`}>
      <div className="container-shell">
        <div className="grid gap-5 md:grid-cols-3">
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group rounded-[2rem] border border-black/[0.06] bg-[#f8f1e8] p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(17,17,17,0.08)] sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#7c6850] shadow-sm transition duration-300 group-hover:scale-105">
                <BrandIcon name={statIcons[index]} className="h-6 w-6" />
              </div>
              <p className="mt-7 text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-[3.4rem]">
                <CountUpNumber value={stat.value} />
              </p>
              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.28em] text-stone">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {trustStatements.map((statement) => (
            <div
              key={statement.title}
              className="flex items-start gap-4 rounded-[1.5rem] border border-black/[0.06] bg-white/65 px-5 py-5"
            >
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f0e2d0] text-[#7c6850]">
                <BrandIcon name={statement.icon} className="h-5 w-5" />
              </div>
              <p className="text-sm leading-7 text-stone">{statement.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustSection
