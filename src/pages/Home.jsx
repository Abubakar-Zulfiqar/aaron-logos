import { Container, Eyebrow, Btn } from '../components/ui'
import {
  ArrowRight,
  Check,
  IconLogo,
  IconFlyer,
  IconBanner,
  IconSocial,
  IconCard,
} from '../components/icons'
import BrandShowcase from '../components/BrandShowcase'

const FEATURES = [
  { Icon: IconLogo, title: 'Logo Design', desc: 'A unique, professional logo built for your brand.' },
  { Icon: IconFlyer, title: 'Flyer Template', desc: 'Print & digital ready promotional flyer.' },
  { Icon: IconBanner, title: 'Facebook Banner', desc: 'High-impact cover design that converts.' },
  { Icon: IconSocial, title: 'Instagram & FB', desc: 'Post & story display graphics for social.' },
  { Icon: IconCard, title: 'Business Card', desc: 'Print-ready files, ready to hand out.' },
]

const STEPS = [
  {
    n: '01',
    title: 'Place your order',
    desc: 'Pick your main and secondary colors, then tell us about your brand at checkout. One flat price — $99.',
  },
  {
    n: '02',
    title: 'We design everything',
    desc: 'Our designers craft your logo, flyer, social graphics, and business card — delivered within 24–48 hours.',
  },
  {
    n: '03',
    title: 'Get your files',
    desc: "Receive high-resolution print & digital files. We revise until you're 100% happy — no extra charge.",
  },
]

function TrustPill({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink/80">
      <Check className="h-3.5 w-3.5 text-brand" />
      {children}
    </span>
  )
}

/* ---------------------------------- HERO ---------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* soft decorative gradient blob top-right */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(45,59,255,0.12),transparent_60%)]" />
      <Container className="relative grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        {/* Left column */}
        <div className="max-w-[520px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pill px-3.5 py-1.5 text-[13px] font-semibold text-brand">
            Complete Branding Package · <span className="text-ink">$99</span>
          </span>
          <h1 className="mt-6 text-[clamp(40px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            Everything your brand needs.{' '}
            <span className="text-brand">One simple price.</span>
          </h1>
          <p className="mt-6 max-w-[500px] text-[19px] leading-[1.65] text-body">
            A custom logo, flyer, social graphics, and business card — professionally designed and
            delivered in 24–48 hours. Unlimited revisions until it's exactly right.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Btn to="/custom-design" size="lg">
              Order now — $99
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Btn>
            <Btn href="#features" variant="outline" size="lg">
              See what's included
            </Btn>
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <TrustPill>24–48 hr delivery</TrustPill>
            <TrustPill>Unlimited revisions</TrustPill>
            <TrustPill>100% satisfaction</TrustPill>
          </div>
        </div>

        {/* Right column — brand mockup collage */}
        <div className="lg:justify-self-end">
          <BrandShowcase />
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------- FEATURES -------------------------------- */
function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <Container>
        <div className="text-center">
          <Eyebrow>One price. Five deliverables.</Eyebrow>
          <h2 className="mx-auto mt-3 max-w-[620px] text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.15] tracking-tight">
            Everything you need to launch your brand
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {FEATURES.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-pill text-brand">
                <Icon className="h-6 w-6" />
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

/* -------------------------------- PRICING -------------------------------- */
function Pricing() {
  return (
    <section className="bg-white py-12">
      <Container>
        <div className="bg-brand-gradient relative overflow-hidden rounded-[28px] px-8 py-14 text-white sm:px-14">
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow tone="light" className="text-white/70">
                High quality · Fast delivery
              </Eyebrow>
              <h2 className="mt-3 max-w-[460px] text-[clamp(30px,3.6vw,50px)] font-extrabold leading-[1.08] text-white">
                One simple price. No hidden fees.
              </h2>
              <p className="mt-5 max-w-[440px] text-[16px] leading-[1.65] text-white/80">
                Get everything your brand needs to stand out and grow — designed, delivered, and
                ready to use.
              </p>
              <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-white/90">
                {['24–48 hour delivery', 'Unlimited revisions', '100% satisfaction'].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* price card */}
            <div className="rounded-2xl bg-white p-8 text-center text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)]">
              <p className="text-[15px] text-body">All of this for only</p>
              <div className="mt-1 font-display text-[82px] font-extrabold leading-none tracking-[-0.03em] text-brand">
                $99
              </div>
              <p className="mt-2 text-[14px] text-body">One flat rate — no upsells.</p>
              <Btn to="/custom-design" variant="block" className="mt-7">
                Get started now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Btn>
              <p className="mt-4 text-[12px] text-subtle">
                🔒 Secure payment · Visa · Mastercard · PayPal
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* --------------------------------- STEPS --------------------------------- */
function Steps() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mx-auto mt-3 max-w-[560px] text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.15] tracking-tight">
            Three steps to a finished brand
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map(({ n, title, desc }) => (
            <div key={n} className="rounded-2xl border border-line bg-mist p-8">
              <div className="font-display text-[44px] font-extrabold leading-none text-brand/20">{n}</div>
              <h3 className="mt-5 text-[20px] font-bold text-ink">{title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-body">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------- CTA ---------------------------------- */
function Cta() {
  return (
    <section className="bg-white pb-20 pt-8">
      <Container>
        <div className="bg-brand-gradient relative overflow-hidden rounded-[28px] px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <h2 className="relative mx-auto max-w-[680px] text-[clamp(28px,3.6vw,50px)] font-extrabold leading-[1.06] text-white">
            Ready to elevate your brand?
          </h2>
          <p className="relative mx-auto mt-4 max-w-[480px] text-[16px] text-white/80">
            Everything your business needs to look professional — for one simple price.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Btn to="/custom-design" variant="light" size="lg">
              Order now — $99
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Steps />
      <Cta />
    </>
  )
}
