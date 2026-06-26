import { Container, Btn } from '../components/ui'
import { CheckCircle, Check } from '../components/icons'

/* ------------------------------- STEPPER -------------------------------- */
const CHECKOUT_STEPS = [
  { n: 1, label: 'Order Details' },
  { n: 2, label: 'Payment' },
  { n: 3, label: 'Confirmation' },
]

function Stepper({ active = 3 }) {
  return (
    <div className="flex items-center justify-center">
      {CHECKOUT_STEPS.map(({ n, label }, i) => {
        const done = n < active
        const isActive = n === active
        const on = done || isActive
        return (
          <div key={n} className="flex items-center">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                  on ? 'bg-brand text-white shadow-[var(--shadow-blue)]' : 'bg-cloud text-subtle'
                }`}
              >
                {done ? <Check className="h-4 w-4" /> : n}
              </span>
              <span
                className={`text-[14px] font-medium transition-colors ${
                  on ? 'text-brand' : 'text-subtle'
                }`}
              >
                {label}
              </span>
            </div>
            {i < CHECKOUT_STEPS.length - 1 && (
              <span
                className={`mx-3 h-[2px] w-16 rounded-full transition-colors ${
                  n < active ? 'bg-brand' : 'bg-line'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------- WHAT HAPPENS NEXT DATA ------------------------ */
const NEXT_STEPS = [
  {
    n: 1,
    title: 'We review your brief',
    desc: 'Our team studies your business details and style preferences.',
  },
  {
    n: 2,
    title: 'We design everything',
    desc: 'Your full package is delivered within 24–48 hours via email & WhatsApp.',
  },
  {
    n: 3,
    title: 'Revisions until perfect',
    desc: "Request unlimited tweaks until you're 100% happy.",
  },
]

/* ------------------------------ CONFIRMATION ---------------------------- */
export default function Confirmation() {
  return (
    <section className="bg-gradient-to-b from-mist to-white py-16">
      <Container>
        <Stepper active={3} />

        <div className="mx-auto mt-12 max-w-[640px] rounded-2xl border border-line bg-white p-10 text-center shadow-[var(--shadow-card)]">
          {/* success badge */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 ring-4 ring-emerald-50">
              <CheckCircle className="h-7 w-7 text-emerald-500" />
            </div>
          </div>

          <h1 className="mt-6 text-[clamp(30px,4vw,42px)] font-extrabold tracking-tight text-ink">
            Order Confirmed!
          </h1>
          <p className="mx-auto mt-3 max-w-[400px] text-[16px] leading-[1.6] text-body">
            Thank you! We've received your order and our designers are getting started right away.
          </p>

          {/* order number pill */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-pill px-4 py-2">
            <span className="text-[14px] text-subtle">Order number</span>
            <span className="text-[15px] font-bold text-brand">AL-742815</span>
          </div>

          {/* what happens next */}
          <div className="mt-8 rounded-xl bg-mist p-6 text-left">
            <h3 className="text-[16px] font-bold text-ink">What happens next</h3>
            <div className="mt-4 space-y-5">
              {NEXT_STEPS.map(({ n, title, desc }) => (
                <div key={n} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-semibold text-white">
                    {n}
                  </span>
                  <div>
                    <h4 className="text-[15px] font-bold text-ink">{title}</h4>
                    <p className="mt-0.5 text-[14px] leading-[1.55] text-body">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* actions */}
          <div className="mt-8 flex justify-center gap-3">
            <Btn to="/">Back to home</Btn>
            <Btn to="/contact" variant="outline">
              Contact support
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  )
}
