/*
 * The hero "brand mockup" collage — a stack of cards showing the AURELIA sample
 * deliverables (logo, flyer, social post, banner, business card), matching the
 * Figma layout: wide/short blue cards, a white flyer card, and a white business
 * card holding two overlapping mockups. AURELIA text is Newsreader (cream).
 */

const CREAM = '#f1ebdd'

/* Tag pill that hangs off the bottom-left edge of a card. */
function Tag({ children, tone = 'light' }) {
  const styles =
    tone === 'dark' ? 'bg-[#0a0e27] text-white' : 'bg-white text-ink'
  return (
    <span
      className={`absolute -bottom-3 left-4 z-10 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold shadow-md ${styles}`}
    >
      {children}
    </span>
  )
}

/* Two faint concentric rings in the top-right corner of the blue cards. */
function DecorRings() {
  return (
    <>
      <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15" />
      <span className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full border border-white/15" />
    </>
  )
}

/* Card shell: clipped rounded card + an overhanging tag sibling. */
function MockCard({ className = '', ratio, children, tag, tagTone = 'light' }) {
  return (
    <div className="relative">
      <div
        className={`relative overflow-hidden rounded-2xl shadow-[var(--shadow-card)] ${className}`}
        style={{ aspectRatio: ratio }}
      >
        {children}
      </div>
      <Tag tone={tagTone}>{tag}</Tag>
    </div>
  )
}

export default function BrandShowcase() {
  return (
    <div className="w-[540px] max-w-full">
      <div className="flex flex-col gap-3.5">
        {/* ---------------------------- Logo card ---------------------------- */}
        <MockCard ratio="547/212" className="bg-brand-gradient" tag="Logo Design">
          <DecorRings />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full border font-serif text-[18px]"
              style={{ color: CREAM, borderColor: 'rgba(241,235,221,0.5)' }}
            >
              A
            </span>
            <p
              className="mt-3 font-serif text-[26px] leading-none tracking-[0.34em]"
              style={{ color: CREAM }}
            >
              AURELIA
            </p>
            <p
              className="mt-2 text-[9px] tracking-[0.3em]"
              style={{ color: 'rgba(241,235,221,0.72)' }}
            >
              FINE JEWELRY · EST. 2026
            </p>
          </div>
        </MockCard>

        {/* ----------------------- Flyer + Social row ----------------------- */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Flyer — light card */}
          <MockCard ratio="267/236" className="bg-[#f3f4fb]" tag="Flyer Template" tagTone="dark">
            <div className="absolute inset-0 flex flex-col p-4">
              <p className="text-[8px] font-semibold tracking-[0.18em] text-subtle">
                NEW COLLECTION
              </p>
              <p className="mt-0.5 font-serif text-[19px] italic leading-[1.05] text-brand">
                Spring
                <br />
                Bloom
              </p>
              <div className="bg-brand-gradient mt-2 flex flex-1 items-center justify-center rounded-lg">
                <span className="h-9 w-9 rounded-full border border-white/60" />
              </div>
              <div className="mt-2 flex items-center justify-between text-[8px]">
                <span className="text-subtle">03.15.26</span>
                <span className="text-brand">@aurelia</span>
              </div>
            </div>
          </MockCard>

          {/* Social — blue card */}
          <MockCard ratio="267/236" className="bg-brand-gradient" tag="Instagram & FB">
            <div className="absolute inset-0 flex flex-col items-center px-4 py-4 text-center">
              <p className="self-start text-[8px] tracking-[0.16em] text-white/70">
                SOCIAL · 1080×1080
              </p>
              <p
                className="mt-7 font-serif text-[14px] italic leading-snug"
                style={{ color: CREAM }}
              >
                “Timeless pieces, made for now.”
              </p>
              <div className="mt-3 flex gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
              </div>
              <p className="mt-2 text-[9px] tracking-[0.18em]" style={{ color: 'rgba(241,235,221,0.8)' }}>
                @AURELIA.CO
              </p>
            </div>
          </MockCard>
        </div>

        {/* ---------------------------- Banner card --------------------------- */}
        <MockCard ratio="547/150" className="bg-brand-gradient" tag="Facebook Banner">
          <DecorRings />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p
              className="font-serif text-[24px] leading-none tracking-[0.3em]"
              style={{ color: CREAM }}
            >
              AURELIA
            </p>
            <p className="mt-2 text-[9px] tracking-[0.32em] text-[#cbb079]">
              HANDCRAFTED FINE JEWELRY
            </p>
          </div>
        </MockCard>

        {/* --------------------------- Business card -------------------------- */}
        <MockCard ratio="547/188" className="bg-[#eceefa]" tag="Business Card" tagTone="dark">
          <div className="absolute inset-0">
            {/* blue back card, tilted */}
            <div className="bg-brand-gradient absolute left-[13%] top-1/2 flex h-[60%] w-[33%] -translate-y-1/2 -rotate-12 items-center justify-center rounded-lg shadow-lg">
              <span className="font-serif text-[12px] tracking-[0.16em]" style={{ color: CREAM }}>
                AURELIA
              </span>
            </div>
            {/* white front card, on top */}
            <div className="absolute left-[40%] top-1/2 flex h-[66%] w-[40%] -translate-y-1/2 rotate-3 flex-col justify-between rounded-lg bg-white p-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-serif text-[12px] tracking-[0.14em] text-brand">AURELIA</span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-brand/40 font-serif text-[8px] text-brand">
                  A
                </span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-ink">Maya Cole</p>
                <p className="text-[7px] leading-tight text-body">
                  Creative Director · maya@aurelia.co
                </p>
              </div>
            </div>
          </div>
        </MockCard>
      </div>
    </div>
  )
}
