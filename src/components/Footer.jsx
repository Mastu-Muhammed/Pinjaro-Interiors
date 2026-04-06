import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

const categories = [
  { label: 'Seating', to: '/seating' },
  { label: 'Eating', to: '/eating' },
  { label: 'Sleeping', to: '/sleeping' },
]

const socials = [
  { label: 'Instagram', short: 'IG', href: '#' },
  { label: 'Facebook', short: 'FB', href: '#' },
  { label: 'Pinterest', short: 'PT', href: '#' },
]

function Footer() {
  return (
    <footer className="bg-[#17120d] text-[#f5ede4]">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:pb-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-semibold tracking-[0.2em] text-[#f5ede4]">
                PI
              </div>
              <div>
                <p className="text-2xl font-semibold leading-none">Pinjaro</p>
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[#d6c0a4]">
                  Interiors
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-[#d7cbbd]">
              Bespoke furniture and refined interior craftsmanship for premium homes
              across the United Kingdom.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6c0a4]">
              Quick Links
            </p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#f5ede4]">
              {quickLinks.map((link) => (
                <Link key={link.to} to={link.to} className="transition hover:text-[#d6c0a4]">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6c0a4]">
              Categories
            </p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#f5ede4]">
              {categories.map((link) => (
                <Link key={link.to} to={link.to} className="transition hover:text-[#d6c0a4]">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6c0a4]">
              Contact
            </p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[#d7cbbd]">
              <p>Phone: +44 20 7946 0958</p>
              <p>Email: hello@pinjarointeriors.co.uk</p>
              <p>Address: 14 Mayfair Lane, London, United Kingdom</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-6 text-sm text-[#c7b9a9] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 Pinjaro Interiors. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold tracking-[0.16em] text-[#f5ede4] transition hover:border-[#d6c0a4] hover:text-[#d6c0a4]"
              >
                {social.short}
              </a>
            ))}
          </div>
        </div>
        <p className="pt-4 text-center text-xs tracking-[0.12em] text-[#9f8f7e] sm:text-right">
          Designed & Developed by <a href="https://buildorasoftwares.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d6c0a4]">
           Buildora Softwares
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
