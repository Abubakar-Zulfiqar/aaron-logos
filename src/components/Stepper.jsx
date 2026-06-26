import { Check } from './icons'

const STEPS = [
  { n: 1, label: 'Order Details' },
  { n: 2, label: 'Payment' },
  { n: 3, label: 'Confirmation' },
]

/*
 * Checkout progress stepper used on Order / Payment / Confirmation.
 * Completed steps show a check, the active step is filled + highlighted,
 * upcoming steps are muted. Sizes shrink on mobile so it fits narrow screens.
 */
export default function Stepper({ active = 1 }) {
  return (
    <div className="flex items-center justify-center">
      {STEPS.map(({ n, label }, i) => {
        const done = n < active
        const on = n <= active
        return (
          <div key={n} className="flex items-center">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold transition-colors sm:h-[30px] sm:w-[30px] sm:text-[13px] ${
                  on ? 'bg-brand text-white' : 'bg-cloud text-subtle'
                } ${n === active ? 'shadow-[var(--shadow-blue)]' : ''}`}
              >
                {done ? <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : n}
              </span>
              <span
                className={`text-[11px] font-medium transition-colors sm:text-[14px] ${
                  on ? 'text-ink' : 'text-subtle'
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={`mx-1.5 h-0.5 w-4 rounded-full transition-colors sm:mx-3 sm:w-16 ${
                  done ? 'bg-brand' : 'bg-line'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
