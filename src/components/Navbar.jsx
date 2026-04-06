import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { categories } from '../data/siteData'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)

    return () => {
      document.body.classList.remove('menu-open')
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-black/5 ${
        open ? 'bg-[#f6efe6]' : 'bg-ivory/85 backdrop-blur-xl'
      }`}
    >
      <div className="container-shell flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-xs font-semibold tracking-[0.2em] text-ink sm:h-11 sm:w-11 sm:text-sm">
            PI
          </div>
          <div>
            <p className="font-display text-xl font-semibold leading-none sm:text-2xl">
              Pinjaro
            </p>
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-stone">
              Interiors
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm transition-colors duration-300 ${
                  isActive ? 'text-ink' : 'text-stone hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-4 border-l border-black/10 pl-6">
            {categories.map((category) => (
              <NavLink
                key={category.slug}
                to={`/${category.slug}`}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-stone hover:text-ink'
                  }`
                }
              >
                {category.name}
              </NavLink>
            ))}
          </div>
          <Link
            to="/contact"
            className="btn-primary px-5 py-3"
          >
            Request a Quote
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-2xl leading-none text-ink md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? '×' : '☰'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#f6efe6] md:hidden"
          >
            <div className="container-shell flex min-h-screen flex-col px-6 py-6">
              <div className="flex items-center justify-between border-b border-black/8 pb-5">
                <div>
                  <p className="text-xl font-semibold text-ink">Pinjaro</p>
                  <p className="text-[0.68rem] uppercase tracking-[0.28em] text-stone">
                    Interiors
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-2xl text-ink"
                  aria-label="Close navigation"
                >
                  ×
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between py-8">
                <div className="space-y-8">
                  <div className="flex flex-col gap-5">
                    {navItems.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-ink transition-colors hover:text-[#7c6850]"
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>

                  <div className="border-t border-black/8 pt-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-stone">
                      Categories
                    </p>
                    <div className="mt-4 flex flex-col gap-4">
                      {categories.map((category) => (
                        <NavLink
                          key={category.slug}
                          to={`/${category.slug}`}
                          onClick={() => setOpen(false)}
                          className="text-lg font-medium text-ink transition-colors hover:text-[#7c6850]"
                        >
                          {category.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-8 pb-20">
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="btn-primary w-full"
                  >
                    Request a Quote
                  </Link>
                  <p className="text-sm leading-7 text-stone">
                    Bespoke furniture and interior craftsmanship for premium homes
                    across the UK.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
