import { useState } from 'react'
import { Container, Btn } from '../components/ui'
import { Mail, Phone, MapPin, Plus, Minus } from '../components/icons'

const CONTACT_INFO = [
  {
    Icon: Mail,
    label: 'Email us',
    lines: ['Onlinecourse@mail.com', 'OnlinecourseOffice@mail.com'],
  },
  {
    Icon: Phone,
    label: 'Call us',
    lines: ['+1 (662) 258-5616', '+1 (456) 278-4787'],
  },
  {
    Icon: MapPin,
    label: 'Visit us',
    lines: ['5954 Old Cove Heath Rd', 'Eupora, Mississippi (MS), 39744'],
  },
]

const FAQS = [
  {
    q: 'What’s included in the $99 package?',
    a: 'A custom logo, a flyer template, a Facebook banner, Instagram & Facebook display graphics, and a business card design — all delivered as print-ready and web-ready files.',
  },
  {
    q: 'How fast will I receive my designs?',
    a: 'Most orders are completed and delivered within 24–48 hours of receiving your brief.',
  },
  {
    q: 'How many revisions do I get?',
    a: 'Unlimited revisions — we refine every piece until you’re 100% happy, at no extra charge.',
  },
  {
    q: 'Can I choose my own colors?',
    a: 'Absolutely — pick your main and secondary colors at checkout and we’ll design everything around them.',
  },
  {
    q: 'What file formats will I receive?',
    a: 'You’ll get high-resolution print-ready and web-ready files, perfect for both digital and physical use.',
  },
  {
    q: 'What if I’m not satisfied?',
    a: 'Your satisfaction is guaranteed — we keep revising until the work is exactly right for your brand.',
  },
]

/* ---------------------------------- HERO ---------------------------------- */
function Hero() {
  return (
    <section className="bg-gradient-to-b from-mist to-white py-16">
      <Container className="text-center">
        <h1 className="text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          Contact <span className="text-brand">us</span>
        </h1>
        <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-subtle">
          Home — <span className="text-brand">Contact</span>
        </p>
      </Container>
    </section>
  )
}

/* --------------------------------- FORM ----------------------------------- */
function ContactSection() {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* LEFT — form card */}
          <div className="rounded-2xl border border-line bg-white p-8 shadow-[var(--shadow-soft)]">
            <h2 className="text-[26px] font-extrabold tracking-tight text-ink">Get in touch</h2>
            <form className="mt-6 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="text-[13px] font-semibold text-ink">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-[13px] font-semibold text-ink">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@email.com"
                  className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-[13px] font-semibold text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="mt-2 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <Btn variant="block" type="button">
                Send message
              </Btn>
            </form>
          </div>

          {/* RIGHT — contact info rows */}
          <div className="flex flex-col justify-center gap-7">
            {CONTACT_INFO.map(({ Icon, label, lines }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pill text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-ink">{label}</h3>
                  <div className="mt-1 space-y-0.5 text-[14px] leading-[1.5] text-body">
                    {lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------- FAQ ----------------------------------- */
function FaqItem({ q, a, open, onToggle }) {
  return (
    <div className="rounded-xl border border-line bg-white shadow-[var(--shadow-soft)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-[15px] font-semibold text-ink">{q}</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pill text-brand transition-colors">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      {open && <p className="px-6 pb-5 text-[14px] leading-[1.6] text-body">{a}</p>}
    </div>
  )
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="bg-mist py-20">
      <Container>
        <div className="text-center">
          <h2 className="text-[clamp(30px,4vw,50px)] font-extrabold tracking-tight text-ink">
            Frequently asked <span className="text-brand">questions</span>
          </h2>
          <p className="mt-3 text-[15px] text-body">
            Everything you need to know about the $99 branding package.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-[820px] space-y-3">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              q={item.q}
              a={item.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <Hero />
      <ContactSection />
      <Faq />
    </>
  )
}
