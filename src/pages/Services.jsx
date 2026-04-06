import { motion } from 'framer-motion'
import BrandIcon from '../components/BrandIcon'
import CtaSection from '../components/CtaSection'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/siteData'

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-end furniture design, craftsmanship, and installation."
        description="We support homeowners, developers, and design professionals with bespoke furniture and interior solutions delivered with clarity, care, and attention to detail."
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What we offer"
            title="A considered service designed to feel calm, collaborative, and exacting."
            description="Every commission is shaped around the room, the brief, and the finish level required, so the result feels tailored rather than off the shelf."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-surface p-8 sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f2e7d8] text-[#7c6850]">
                  <BrandIcon name={service.icon} className="h-6 w-6" />
                </div>
                <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-mocha">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                  {service.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-stone">{service.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Discuss your brief"
        title="Need a furniture partner who can guide the project from first idea to final installation?"
        description="We will help define the right direction, recommend materials and finishes, and prepare a tailored quotation aligned with your budget and timeline."
        primaryLabel="Request a Quote"
        secondaryLabel="Contact Us"
      />
    </>
  )
}

export default Services
