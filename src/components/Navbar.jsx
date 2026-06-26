import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import { ArrowRight } from './icons'

const linkClass = ({ isActive }) =>
  `text-[15px] font-medium transition-colors ${
    isActive ? 'text-brand' : 'text-ink/75 hover:text-brand'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="container-x flex h-[68px] items-center justify-between">
        <Link to="/" aria-label="AaronLogos — home">
          <Logo />
        </Link>

        <nav className="flex items-center gap-7 sm:gap-9">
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
      </div>
    </header>
  )
}
