import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { ArrowRight, Menu, X } from './icons'

const linkClass = ({ isActive }) =>
  `text-[15px] font-medium transition-colors ${
    isActive ? 'text-brand' : 'text-ink/75 hover:text-brand'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="container-x flex h-[68px] items-center justify-between">
        <Link to="/" aria-label="AaronLogos — home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex lg:gap-9">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
          <Link
            to="/custom-design"
            className="group inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white shadow-[var(--shadow-blue)] transition-colors hover:bg-brand-600"
          >
            Order Now
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-mist md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive ? 'bg-pill text-brand' : 'text-ink hover:bg-mist'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive ? 'bg-pill text-brand' : 'text-ink hover:bg-mist'
                }`
              }
            >
              Contact
            </NavLink>
            <Link
              to="/custom-design"
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3 text-[15px] font-semibold text-white shadow-[var(--shadow-blue)] transition-colors hover:bg-brand-600"
            >
              Order Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
