import { motion } from 'framer-motion'

const keywords = [
  'Custom Furniture',
  'Luxury Interiors',
  'Handcrafted Design',
  'Modern Living',
  'Premium Quality',
  'Made in UK',
]

const marqueeItems = [...keywords, ...keywords, ...keywords]

function MarqueeRow({ reverse = false }) {
  return (
    <div
      className={`marquee-track ${reverse ? 'marquee-track-reverse' : ''}`}
      aria-hidden="true"
    >
      <div className="marquee-content">
        {marqueeItems.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
      <div className="marquee-content">
        {marqueeItems.map((item, index) => (
          <span key={`${item}-duplicate-${index}`} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function MarqueeSection() {
  return (
    <section className="relative overflow-hidden bg-[#f4ede3] py-8 sm:py-10 lg:py-12">
      <div className="absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#f4ede3] to-transparent sm:w-16" />
      <div className="absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#f4ede3] to-transparent sm:w-16" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(163,139,107,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,237,227,0.95),rgba(244,237,227,0.15),rgba(244,237,227,0.95))]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto flex min-h-[150px] max-w-[1800px] items-center justify-center px-0 sm:min-h-[180px] sm:px-2"
      >
        <div className="absolute left-1/2 top-1/2 z-10 w-[132%] -translate-x-1/2 -translate-y-1/2 rotate-[11deg] sm:w-[112%] sm:rotate-[2deg] lg:rotate-[3deg]">
          <div className="overflow-hidden border border-black/8 bg-[#eadfce]/85 py-3 shadow-[0_14px_40px_rgba(17,17,17,0.06)] backdrop-blur-sm sm:rounded-full sm:py-5">
            <MarqueeRow />
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 z-20 w-[132%] -translate-x-1/2 -translate-y-1/2 -rotate-[11deg] sm:w-[112%] sm:-rotate-[2deg] lg:-rotate-[3deg]">
          <div className="overflow-hidden border border-black/8 bg-white/92 py-3 shadow-[0_18px_50px_rgba(17,17,17,0.08)] backdrop-blur-sm sm:rounded-full sm:py-5">
            <MarqueeRow reverse />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default MarqueeSection
