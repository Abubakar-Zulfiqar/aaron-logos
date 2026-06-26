import { Link } from 'react-router-dom'
import Logo from './Logo'

function PayBadge({ children }) {
  return (
    <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/65">
      {children}
    </span>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/40">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link
              to={to}
              className="text-[14px] text-white/55 transition-colors hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-[250px] text-[14px] leading-relaxed text-white/50">
              Professional brand design — logo, flyer, social, and business cards — for one
              simple price.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <PayBadge>VISA</PayBadge>
              <PayBadge>Mastercard</PayBadge>
              <PayBadge>Amex</PayBadge>
              <PayBadge>PayPal</PayBadge>
            </div>
          </div>

          <FooterCol
            title="Explore"
            links={[
              ['Home', '/'],
              ['Order now', '/custom-design'],
              ['Contact', '/contact'],
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              ['About us', '/'],
              ['Projects', '/'],
              ['Terms of service', '/'],
            ]}
          />

          <div>
            <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/40">
              Contact
            </h4>
            <div className="mt-4 space-y-2.5 text-[14px] text-white/55">
              <p>1 (868) 748-6949</p>
              <p>Onlinecourse@mail.com</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AaronLogos. All rights reserved.</p>
          <p>High quality · Fast delivery · One simple price.</p>
        </div>
      </div>
    </footer>
  )
}
