import { useState } from 'react'
import { Container, Btn } from '../components/ui'
import {
  ArrowRight,
  Check,
  Upload,
  User,
  Sparkle,
  CheckCircle,
  IconCard,
  Palette,
  ChevronDown,
  Lock,
} from '../components/icons'

/* Small US flag for the WhatsApp country selector (flag emoji doesn't render on Windows). */
function UsFlag({ className = '' }) {
  return (
    <span className={`block overflow-hidden rounded-[3px] ring-1 ring-line ${className}`}>
      <svg viewBox="0 0 20 14" className="h-full w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="20" height="14" fill="#fff" />
        <g fill="#b22234">
          <rect width="20" height="1.08" y="0" />
          <rect width="20" height="1.08" y="2.15" />
          <rect width="20" height="1.08" y="4.31" />
          <rect width="20" height="1.08" y="6.46" />
          <rect width="20" height="1.08" y="8.62" />
          <rect width="20" height="1.08" y="10.77" />
          <rect width="20" height="1.08" y="12.92" />
        </g>
        <rect width="9" height="7.54" fill="#3c3b6e" />
      </svg>
    </span>
  )
}

/* ------------------------------- STEPPER -------------------------------- */
/* Reusable across Order / Payment / Confirmation — active + earlier steps
   are brand-filled, later steps are muted. */
function Stepper({ active = 1 }) {
  const steps = [
    { n: 1, label: 'Order Details' },
    { n: 2, label: 'Payment' },
    { n: 3, label: 'Confirmation' },
  ]
  return (
    <div className="flex items-center justify-center">
      {steps.map((s, i) => (
        <div key={s.n} className="flex items-center">
          <div className="flex items-center gap-2">
            <span
              className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                s.n <= active ? 'bg-brand text-white' : 'bg-mist text-subtle'
              }`}
            >
              {s.n}
            </span>
            <span
              className={`text-[13px] font-medium ${
                s.n <= active ? 'text-ink' : 'text-subtle'
              }`}
            >
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span className="mx-4 hidden h-0.5 w-16 rounded-full bg-line sm:block" />
          )}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------ PRIMITIVES ------------------------------ */
const inputCls =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15'
const labelCls = 'text-[13px] font-semibold text-ink'

function Card({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pill text-brand">
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <h2 className="text-[17px] font-bold text-ink">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className={`mb-1.5 block ${labelCls}`}>{label}</label>
      {children}
    </div>
  )
}

/* -------------------------------- DATA ---------------------------------- */
const STYLES = [
  'Modern',
  'Luxury',
  'Minimalist',
  'Corporate',
  'Bold',
  'Feminine',
  'Tech',
  'Creative',
]

const COLORS = [
  { name: 'Blue', dot: 'bg-blue-500' },
  { name: 'Green', dot: 'bg-emerald-500' },
  { name: 'Black', dot: 'bg-black' },
  { name: 'White', dot: 'bg-white border border-line' },
  { name: 'Gold', dot: 'bg-amber-400' },
  { name: 'Red', dot: 'bg-red-500' },
]

const PACKAGE = [
  'Logo Design',
  'Flyer Template',
  'Facebook Banner',
  'Facebook Display Picture',
  'Instagram Display Picture',
  'Business Card Design',
]

/* ------------------------------ CHECK BOX ------------------------------- */
function CheckBox({ checked }) {
  return (
    <span
      className={`flex h-5 w-5 flex-none items-center justify-center rounded-md border transition-colors ${
        checked ? 'border-brand bg-brand text-white' : 'border-line bg-white'
      }`}
    >
      {checked && <Check className="h-3 w-3" />}
    </span>
  )
}

/* --------------------------------- PAGE --------------------------------- */
export default function Order() {
  const [style, setStyle] = useState('Modern')
  const [colors, setColors] = useState([])
  const [otherChecked, setOtherChecked] = useState(false)

  const toggleColor = (name) =>
    setColors((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name],
    )

  return (
    <>
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="bg-gradient-to-b from-mist to-white py-12">
        <Container>
          <Stepper active={1} />
          <h1 className="mt-8 text-center text-[clamp(34px,4.6vw,58px)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink">
            Let's Build Your <span className="text-brand">Brand</span>
          </h1>
          <p className="mt-3 text-center text-[16px] text-body">
            Everything we need to create your designs.
          </p>
        </Container>
      </section>

      {/* --------------------------- FORM GRID --------------------------- */}
      <section className="bg-white">
        <Container className="grid items-start gap-6 pb-10 md:grid-cols-3">
          {/* 1 — Business Information */}
          <Card icon={IconCard} title="Business Information">
            <div className="space-y-4">
              <Field label="Business Name">
                <input className={inputCls} placeholder="Enter your business name" />
              </Field>
              <Field label="Tagline (Optional)">
                <input className={inputCls} placeholder="Enter your tagline" />
              </Field>
              <Field label="What does your business do?">
                <textarea
                  rows={3}
                  className={`${inputCls} resize-none`}
                  placeholder="Enter a short description of your business"
                />
              </Field>
            </div>
          </Card>

          {/* 2 — Design Style */}
          <Card icon={Sparkle} title="Design Style">
            <p className={labelCls}>Select your logo style</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {STYLES.map((name) => {
                const selected = style === name
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setStyle(name)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-[14px] font-medium transition-colors ${
                      selected
                        ? 'border-brand bg-pill text-brand'
                        : 'border-line text-ink hover:border-brand/40'
                    }`}
                  >
                    <CheckBox checked={selected} />
                    {name}
                  </button>
                )
              })}
            </div>
          </Card>

          {/* 3 — Preferred Colors */}
          <Card icon={Palette} title="Preferred Colors">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {COLORS.map(({ name, dot }) => {
                const checked = colors.includes(name)
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => toggleColor(name)}
                    className="flex items-center gap-2.5 text-left text-[15px] text-ink"
                  >
                    <CheckBox checked={checked} />
                    <span className={`h-3.5 w-3.5 flex-none rounded-full ${dot}`} />
                    {name}
                  </button>
                )
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 items-center gap-x-4">
              <button
                type="button"
                onClick={() => setOtherChecked((v) => !v)}
                className="flex items-center gap-2.5 text-left text-[15px] text-ink"
              >
                <CheckBox checked={otherChecked} />
                Other
              </button>
              <input
                className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-[14px] text-ink placeholder:text-subtle transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                placeholder="Enter color"
              />
            </div>
          </Card>

          {/* 4 — Upload Inspiration */}
          <Card icon={Upload} title="Upload Inspiration">
            <p className="text-[13px] text-body">
              Upload logos or designs you like (optional)
            </p>
            <button
              type="button"
              className="mt-3 flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-line py-10 text-center transition-colors hover:border-brand/40"
            >
              <Upload className="h-7 w-7 text-subtle" />
              <p className="mt-3 px-6 text-[13px] leading-[1.5] text-subtle">
                Drag &amp; drop files here, or click to upload — PNG, JPG, PDF up to 10MB
              </p>
            </button>
          </Card>

          {/* 5 — Contact Information */}
          <Card icon={User} title="Contact Information">
            <div className="space-y-4">
              <Field label="Email">
                <input className={inputCls} placeholder="Enter your email address" />
              </Field>
              <div>
                <label className={`mb-1.5 block ${labelCls}`}>WhatsApp Number</label>
                <div className="flex gap-2">
                  <span className="flex flex-none items-center gap-1.5 rounded-xl border border-line bg-white px-3 text-[15px] text-ink">
                    <UsFlag className="h-3.5 w-5" />
                    +1
                    <ChevronDown className="h-3.5 w-3.5 text-subtle" />
                  </span>
                  <input
                    className={inputCls}
                    placeholder="Enter your WhatsApp number"
                  />
                </div>
                <p className="mt-2 text-[13px] text-subtle">
                  We'll use this to send you updates.
                </p>
              </div>
            </div>
          </Card>

          {/* 6 — Package Included */}
          <Card icon={CheckCircle} title="Package Included">
            <ul className="space-y-3">
              {PACKAGE.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15px] text-ink">
                  <Check className="h-4 w-4 flex-none text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
              <span className="text-[16px] font-semibold text-ink">Total</span>
              <span className="font-display text-[32px] font-extrabold leading-none tracking-[-0.02em] text-brand">
                $99
                <span className="ml-1 align-top text-[13px] font-semibold text-subtle">
                  USD
                </span>
              </span>
            </div>
          </Card>
        </Container>
      </section>

      {/* ------------------------- CONTINUE ROW ------------------------- */}
      <section className="bg-white">
        <Container className="pb-16">
          <div className="mx-auto max-w-[760px]">
            <Btn to="/payment" variant="block" className="py-4 text-[16px]">
              Continue to Payment
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Btn>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[13px] text-subtle">
              <Lock className="h-3.5 w-3.5" />
              Secure &amp; Encrypted Payment
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
