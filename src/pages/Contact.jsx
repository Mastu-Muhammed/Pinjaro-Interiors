import { motion } from 'framer-motion'
import BrandIcon from '../components/BrandIcon'
import CtaSection from '../components/CtaSection'
import PageHero from '../components/PageHero'
import { contactHighlights } from '../data/siteData'

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discuss your furniture or interiors project with our team."
        description="Share a few details and we will arrange a consultation to understand your brief, discuss materials and finishes, and recommend the most suitable next step."
      />

      <section className="section-space pb-8 sm:pb-10">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="card-surface p-8 sm:p-10"
          >
            <p className="eyebrow">Request a consultation</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-ink">
              Tell us about your project
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-stone">
              Whether you are furnishing one room or planning a broader interior
              scheme, we will respond with a tailored and considered approach.
            </p>

            <form className="mt-8 space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-black/10 bg-ivory px-5 py-4 outline-none transition focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.co.uk"
                  className="w-full rounded-2xl border border-black/10 bg-ivory px-5 py-4 outline-none transition focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-ink">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+44 20 7946 0958"
                  pattern="^(\\+44\\s?7\\d{3}|\\(?07\\d{3}\\)?)\\s?\\d{3}\\s?\\d{3}|^(\\+44\\s?20|\\(?020\\)?)\\s?\\d{4}\\s?\\d{4}$"
                  className="w-full rounded-2xl border border-black/10 bg-ivory px-5 py-4 outline-none transition focus:border-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="Tell us about your space, preferred finishes, or target timeline"
                  className="w-full rounded-2xl border border-black/10 bg-ivory px-5 py-4 outline-none transition focus:border-ink"
                />
              </div>
              <button type="submit" className="btn-primary">
                Request a Quote
              </button>
            </form>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="card-surface p-8"
            >
              <p className="eyebrow">Studio details</p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
                Pinjaro Interiors
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-stone">
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-[#7c6850]">
                    <BrandIcon name="phone" className="h-5 w-5" />
                  </div>
                  <p>+44 20 7946 0958</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-[#7c6850]">
                    <BrandIcon name="mail" className="h-5 w-5" />
                  </div>
                  <p>hello@pinjarointeriors.co.uk</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-[#7c6850]">
                    <BrandIcon name="pin" className="h-5 w-5" />
                  </div>
                  <p>14 Mayfair Lane, London, United Kingdom</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="grid gap-4"
            >
              {contactHighlights.map((item, index) => (
                <div key={item.title} className="card-surface p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2e7d8] text-[#7c6850]">
                      <BrandIcon
                        name={index === 0 ? 'users' : index === 1 ? 'pencil' : 'pin'}
                        className="h-5 w-5"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-stone">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="card-surface overflow-hidden"
            >
              <div className="flex min-h-[360px] items-center justify-center bg-[linear-gradient(135deg,rgba(216,195,165,0.42),rgba(255,255,255,0.95))] p-10 text-center">
                <div>
                  <p className="eyebrow">Studio location</p>
                  <h3 className="mt-4 font-display text-4xl font-semibold text-ink">
                    London, United Kingdom
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-stone">
                    Replace this placeholder with an embedded Google Map when your
                    live studio or showroom location is ready to share.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Ready when you are"
        title="Let us shape a furniture proposal that feels right for your home and your brief."
        description="Share your dimensions, inspiration, or floorplans and we will come back with considered guidance, material options, and a tailored quotation."
        primaryLabel="Request a Quote"
        secondaryLabel="Contact the Studio"
      />
    </>
  )
}

export default Contact
