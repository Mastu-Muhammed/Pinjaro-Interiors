import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function HeroSlider({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => setActiveIndex(index)
  const previous = () =>
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length)
  const next = () => setActiveIndex((current) => (current + 1) % slides.length)

  return (
    <section className="container-shell pt-4 sm:pt-8">
      <div className="relative min-h-[88svh] overflow-hidden rounded-[2rem] sm:min-h-[72svh] lg:min-h-[720px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={slides[activeIndex].image}
              alt={slides[activeIndex].alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.32),rgba(17,17,17,0.58),rgba(17,17,17,0.84))] sm:bg-[linear-gradient(90deg,rgba(17,17,17,0.82),rgba(17,17,17,0.52),rgba(17,17,17,0.24))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,195,165,0.18),transparent_34%)]" />
            <div className="absolute inset-0 bg-black/12" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex min-h-[88svh] flex-col justify-end px-5 py-10 sm:min-h-[72svh] sm:px-8 sm:py-12 lg:min-h-[720px] lg:px-12 lg:py-14">
          <motion.div
            key={`content-${activeIndex}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mx-auto w-full max-w-3xl sm:mx-0"
          >
            <p
              className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[#f1dcc2] sm:text-xs sm:tracking-[0.35em]"
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.35)' }}
            >
              {slides[activeIndex].eyebrow}
            </p>
            <h1
              className="mt-5 max-w-2xl text-4xl font-semibold leading-tight text-white sm:mt-5 sm:text-5xl lg:text-7xl"
              style={{ textShadow: '0 10px 30px rgba(0,0,0,0.28)' }}
            >
              Crafting Premium Furniture for Modern Living
            </h1>
            <p
              className="mt-5 max-w-2xl text-sm leading-7 text-white sm:mt-5 sm:text-base sm:leading-8"
              style={{ textShadow: '0 4px 16px rgba(0,0,0,0.7)' }}
            >
              {slides[activeIndex].subheading}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link to="/contact" className="btn-light">
                Request a Quote
              </Link>
              <Link to="/portfolio" className="btn-outline-light">
                Explore Our Work
              </Link>
            </div>
          </motion.div>

          <div className="mt-8 flex items-center justify-center sm:mt-10 sm:justify-between">
            <div className="flex items-center gap-3">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    activeIndex === index ? 'w-10 bg-white' : 'w-3 bg-white/45'
                  }`}
                />
              ))}
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <button
                type="button"
                onClick={previous}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink"
                aria-label="Previous slide"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={next}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink"
                aria-label="Next slide"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
