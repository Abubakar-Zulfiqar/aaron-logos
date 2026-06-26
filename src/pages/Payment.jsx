import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Btn } from '../components/ui'
import { Check, Mail, Lock, ArrowLeft } from '../components/icons'

/* ------------------------------- Stepper --------------------------------- */
const STEPPER = [
  { n: 1, label: 'Order Details' },
  { n: 2, label: 'Payment' },
  { n: 3, label: 'Confirmation' },
]

function Stepper({ active = 2 }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {STEPPER.map(({ n, label }, i) => {
        const done = n <= active
        return (
          <div key={n} className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                  done ? 'bg-brand text-white' : 'bg-cloud text-subtle'
                }`}
              >
                {n}
              </span>
              <span
                className={`text-[14px] font-semibold ${
                  done ? 'text-ink' : 'text-subtle'
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPPER.length - 1 && (
              <span
                className={`h-0.5 w-16 rounded-full ${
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

/* ------------------------------ Order items ------------------------------ */
const SUMMARY_ITEMS = [
  'Logo Design',
  'Flyer Template',
  'Facebook Banner',
  'Facebook Display Picture',
  'Instagram Display Picture',
  'Business Card Design',
]

const inputCls =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15'
const labelCls = 'mb-1.5 block text-[13px] font-semibold text-ink'

/* --------------------------------- Hero ---------------------------------- */
function Hero() {
  return (
    <section className="bg-gradient-to-b from-mist to-white py-12">
      <Container>
        <Stepper active={2} />
        <h1 className="mt-8 text-center text-[clamp(34px,4.6vw,58px)] font-extrabold leading-[1.05] tracking-[-0.025em] text-ink">
          Secure <span className="text-brand">Payment</span>
        </h1>
        <p className="mt-3 text-center text-[16px] text-body">
          Complete your order — you&#39;re one step away.
        </p>
      </Container>
    </section>
  )
}

/* ------------------------------ Payment form ----------------------------- */
function PaymentForm() {
  const [method, setMethod] = useState('card')

  return (
    <div className="flex flex-col gap-6">
      {/* Payment Method card */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
        <div className="flex items-center gap-3">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-xl bg-pill text-brand">
            <Lock className="h-[18px] w-[18px]" />
          </span>
          <h2 className="text-[18px] font-bold text-ink">Payment Method</h2>
        </div>

        {/* toggle row */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMethod('card')}
            className={`rounded-xl border px-4 py-3 text-[15px] font-semibold transition-colors ${
              method === 'card'
                ? 'border-brand bg-pill text-brand'
                : 'border-line bg-white text-ink hover:border-brand/40'
            }`}
          >
            Credit / Debit Card
          </button>
          <button
            type="button"
            onClick={() => setMethod('paypal')}
            className={`rounded-xl border px-4 py-3 text-[15px] font-semibold transition-colors ${
              method === 'paypal'
                ? 'border-brand bg-pill text-brand'
                : 'border-line bg-white text-ink hover:border-brand/40'
            }`}
          >
            PayPal
          </button>
        </div>

        {/* inputs */}
        <div className="mt-6">
          <label className={labelCls}>Card Number</label>
          <input className={inputCls} placeholder="1234 5678 9012 3456" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Expiry</label>
            <input className={inputCls} placeholder="MM / YY" />
          </div>
          <div>
            <label className={labelCls}>CVC</label>
            <input className={inputCls} placeholder="123" />
          </div>
        </div>

        <div className="mt-5">
          <label className={labelCls}>Name on Card</label>
          <input className={inputCls} placeholder="Full name as shown on card" />
        </div>
      </div>

      {/* Billing Email card */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
        <div className="flex items-center gap-3">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-xl bg-pill text-brand">
            <Mail className="h-[18px] w-[18px]" />
          </span>
          <h2 className="text-[18px] font-bold text-ink">Billing Email</h2>
        </div>
        <div className="mt-5">
          <input className={inputCls} placeholder="Where should we send your receipt?" />
        </div>
      </div>
    </div>
  )
}

/* ----------------------------- Order summary ----------------------------- */
function OrderSummary() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
      <h2 className="text-[18px] font-bold text-ink">Order Summary</h2>

      <ul className="mt-5 space-y-2.5">
        {SUMMARY_ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[15px] text-body">
            <Check className="h-4 w-4 shrink-0 text-emerald-500" />
            {item}
          </li>
        ))}
      </ul>

      <div className="my-5 border-t border-line" />

      <div className="flex items-center justify-between text-[15px]">
        <span className="text-body">Subtotal</span>
        <span className="font-semibold text-ink">$99</span>
      </div>
      <div className="mt-3 flex items-center justify-between text-[15px]">
        <span className="text-body">Delivery</span>
        <span className="text-body">
          24–48 hrs · <span className="text-emerald-500">Free</span>
        </span>
      </div>

      <div className="my-5 border-t border-line" />

      <div className="flex items-baseline justify-between">
        <span className="text-[18px] font-bold text-ink">Total</span>
        <span className="font-display text-[36px] font-extrabold leading-none tracking-[-0.02em] text-brand">
          $99 <span className="text-[14px] font-semibold text-subtle">USD</span>
        </span>
      </div>

      <Btn to="/confirmation" variant="block" className="mt-7 py-4 text-[16px]">
        Pay $99
        <Lock className="h-[18px] w-[18px]" />
      </Btn>

      <div className="mt-5 text-center">
        <Link
          to="/order"
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-body transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to order details
        </Link>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[13px] text-subtle">
        <Lock className="h-3.5 w-3.5" />
        Secure &amp; Encrypted Payment
      </p>
    </div>
  )
}

/* --------------------------------- Page ---------------------------------- */
export default function Payment() {
  return (
    <>
      <Hero />
      <section className="bg-white">
        <Container className="grid grid-cols-1 items-start gap-6 pb-16 lg:grid-cols-2">
          <PaymentForm />
          <OrderSummary />
        </Container>
      </section>
    </>
  )
}
