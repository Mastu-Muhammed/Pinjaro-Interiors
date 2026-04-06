import { motion } from 'framer-motion'
import BrandIcon from '../components/BrandIcon'
import CtaSection from '../components/CtaSection'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import TrustSection from '../components/TrustSection'
import {
  aboutHighlights,
  processSteps,
  trustStatements,
  trustStats,
  whyChooseUs,
} from '../data/siteData'
const whyChooseIcons = ['pencil', 'shield', 'refresh', 'layout']
const processIcons = ['pencil', 'tool', 'star']

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Furniture craftsmanship shaped by modern British living."
        description="Pinjaro Interiors is a UK-based furniture studio creating bespoke pieces and refined fitted interiors with warmth, precision, and understated luxury."
      />

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="card-surface p-8 sm:p-10"
          >
            <p className="eyebrow">Our story</p>
            <h2 className="mt-5 text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl">
              We create furniture that feels deeply personal to the homes it belongs in.
            </h2>
            <p className="mt-6 text-base leading-8 text-stone">
              Pinjaro Interiors was built around a simple belief: furniture should do
              more than occupy a room. It should soften daily routines, reflect
              individual taste, and bring calm confidence to the way a home feels.
            </p>
            <p className="mt-4 text-base leading-8 text-stone">
              Over the past decade, we have partnered with homeowners, developers, and
              designers to deliver bespoke seating, dining furniture, bedrooms, and
              fitted storage with measured proportions, enduring materials, and
              dependable delivery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card-surface overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80"
              alt="Elegant bespoke interior"
              className="h-full min-h-[360px] w-full object-cover sm:min-h-[420px]"
            />
          </motion.div>
        </div>
      </section>

      <TrustSection trustStats={trustStats} trustStatements={trustStatements} />

      <section className="section-space bg-white/55">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-2">
            {aboutHighlights.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-surface p-8 sm:p-10"
              >
                <p className="eyebrow">{item.title}</p>
                <p className="mt-4 text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why choose us"
            title="A calm process, premium materials, and craftsmanship you can feel."
            description="Every detail is considered to create furniture that looks effortless, performs beautifully, and feels entirely right for the home it lives in."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="card-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2e7d8] text-[#7c6850]">
                    <BrandIcon name={whyChooseIcons[index]} className="h-5 w-5" />
                  </div>
                  <p className="text-base leading-8 text-stone">{item}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white/55">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our craftsmanship"
            title="From design to craft to delivery."
            description="Our process is structured, collaborative, and intentionally calm, so quality remains high and communication remains clear at every stage."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-surface p-8 sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f2e7d8] text-[#7c6850]">
                  <BrandIcon name={processIcons[index]} className="h-6 w-6" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-mocha">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-stone">{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Work with us"
        title="Looking for a furniture studio that combines design intelligence with dependable delivery?"
        description="We create bespoke furniture and fitted interior pieces that are tailored to the room, the brief, and the standard your home deserves."
        primaryLabel="Request a Quote"
        secondaryLabel="Contact Us"
      />
    </>
  )
}

export default About
