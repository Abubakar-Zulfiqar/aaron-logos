import { useState } from 'react'
import { Container, Eyebrow, Btn } from '../components/ui'
import { ArrowRight, Check, Minus, Plus, Clock, Refresh, Shield } from '../components/icons'

/* Colors for the main + secondary swatch rows */
const COLORS = [
  { name: 'Indigo', hex: '#2e3bff' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Orange', hex: '#f59e0b' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Black', hex: '#111827' },
  { name: 'Cyan', hex: '#06b6d4' },
  { name: 'Pink', hex: '#ec4899' },
  { name: 'Gray', hex: '#9ca3af' },
]

const THUMBS = ['Logo', 'Flyer', 'Social', 'Card']

const CHIPS = [
  'Logo Design',
  'Flyer Template',
  'Facebook Banner',
  'Instagram & FB Display',
  'Business Card',
]

const INCLUDED = [
  { Icon: Clock, title: 'Fast delivery', desc: 'Most orders completed within 24–48 hours.' },
  {
    Icon: Refresh,
    title: 'Unlimited revisions',
    desc: 'We refine until every piece is exactly right.',
  },
  { Icon: Shield, title: 'Print & digital files', desc: 'High-resolution files ready for any use.' },
]

/* Faint image-placeholder glyph for the thumbnail tiles */
function ImagePlaceholder({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 16l-5-4-7 6" />
    </svg>
  )
}

/* A single clickable color swatch row */
function SwatchRow({ selected, onSelect }) {
  return (
    <div className="mt-3 flex flex-wrap gap-3">
      {COLORS.map((c, i) => {
        const active = selected === i
        return (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={c.name}
            title={c.name}
            className={`h-8 w-8 rounded-full transition-transform hover:scale-110 ${
              active ? 'ring-2 ring-brand ring-offset-2' : 'ring-1 ring-line/60'
            }`}
            style={{ backgroundColor: c.hex }}
          />
        )
      })}
    </div>
  )
}

/* --------------------------- PRODUCT (top) --------------------------- */
function Product() {
  const [mainColor, setMainColor] = useState(0) // Indigo
  const [secondaryColor, setSecondaryColor] = useState(5) // Black / Ink
  const [qty, setQty] = useState(1)

  return (
    <section className="bg-white">
      {/* Breadcrumb */}
      <Container className="pt-10">
        <p className="text-[13px] text-body">
          Home / <span className="text-brand">Custom Design</span>
        </p>
      </Container>

      {/* Product grid */}
      <Container className="grid gap-12 py-8 lg:grid-cols-2">
        {/* LEFT — preview + thumbnails */}
        <div>
          <div className="bg-brand-gradient relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl text-center text-white shadow-[var(--shadow-card)]">
            <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/15" />
            <span className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-white/15" />
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 font-serif text-[22px]">
              A
            </span>
            <p className="mt-4 font-serif text-[28px] tracking-[0.3em] text-white">AURELIA</p>
            <p className="mt-2 text-[10px] tracking-[0.28em] text-white/70">
              FINE JEWELRY · EST. 2026
            </p>
            <span className="absolute bottom-3.5 left-3.5 inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
              Logo Design
            </span>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3">
            {THUMBS.map((label) => (
              <button
                key={label}
                type="button"
                className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl bg-mist text-subtle transition-colors hover:bg-cloud"
              >
                <ImagePlaceholder className="h-7 w-7" />
                <span className="text-[11px] font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT — details */}
        <div>
          <Eyebrow>Standard package</Eyebrow>
          <h1 className="mt-2 text-[clamp(34px,4vw,54px)] font-extrabold leading-[1.04] tracking-[-0.025em] text-ink">
            Custom <span className="text-brand">design</span>
          </h1>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.02em] text-brand">
              $99
            </span>
            <span className="text-[14px] text-subtle">one flat price · everything included</span>
          </div>

          <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-body">
            Choose a main and secondary color for your designs below. Can't find the exact shade?
            Pick the closest one, then describe precisely what you're looking for in the checkout
            notes.
          </p>

          {/* Main color */}
          <div className="mt-7 border-t border-line pt-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-ink">
              Main design color · <span className="text-brand">{COLORS[mainColor].name}</span>
            </p>
            <SwatchRow selected={mainColor} onSelect={setMainColor} />
          </div>

          {/* Secondary color */}
          <div className="mt-6">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-ink">
              Secondary color ·{' '}
              <span className="text-brand">
                {secondaryColor === 5 ? 'Ink' : COLORS[secondaryColor].name}
              </span>
            </p>
            <SwatchRow selected={secondaryColor} onSelect={setSecondaryColor} />
          </div>

          {/* Deliverable chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-pill px-3 py-1 text-[12px] font-medium text-brand"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Quantity + add to cart */}
          <div className="mt-7 flex items-stretch gap-3">
            <div className="flex items-center rounded-xl border border-line">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-12 w-11 items-center justify-center text-ink transition-colors hover:text-brand"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-[15px] font-semibold text-ink">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-12 w-11 items-center justify-center text-ink transition-colors hover:text-brand"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Btn to="/order" variant="primary" className="flex-1">
              Add to cart — $99
            </Btn>
          </div>

          {/* Trust row */}
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-[14px] text-body">
            {['24–48 hr delivery', 'Unlimited revisions', '100% satisfaction'].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-brand" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------- WHAT'S INCLUDED ------------------------- */
function Included() {
  return (
    <section className="bg-mist py-20">
      <Container>
        <h2 className="text-center text-[clamp(30px,4vw,50px)] font-extrabold tracking-tight text-ink">
          What's included for $99
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {INCLUDED.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pill text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-[18px] font-bold text-ink">{title}</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-body">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* -------------------------------- CTA -------------------------------- */
function Cta() {
  return (
    <section className="bg-white py-12">
      <Container>
        <div className="bg-brand-gradient relative overflow-hidden rounded-[28px] px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute -right-16 -bottom-16 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative mx-auto max-w-[640px] text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.1] text-white">
            Questions before you order?
          </h2>
          <p className="relative mx-auto mt-4 max-w-[460px] text-[16px] text-white/80">
            Reach out and we'll help you get exactly what your brand needs.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Btn to="/contact" variant="light" size="lg">
              Contact us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function CustomDesign() {
  return (
    <>
      <Product />
      <Included />
      <Cta />
    </>
  )
}
