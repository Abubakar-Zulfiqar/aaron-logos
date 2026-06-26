export function LogoMark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="al-mark" x1="4" y1="29" x2="28" y2="5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2d3bff" />
          <stop offset="1" stopColor="#5b63ff" />
        </linearGradient>
      </defs>
      <path d="M16 3 L29 28 H3 Z" fill="url(#al-mark)" />
      <path d="M16 3 L16 28 H3 Z" fill="#1a1f99" fillOpacity="0.5" />
      <path d="M16 13.5 L21.5 25 H10.5 Z" fill="#ffffff" fillOpacity="0.92" />
    </svg>
  )
}

export default function Logo({ variant = 'dark', className = '' }) {
  const aaronColor = variant === 'light' ? 'text-white' : 'text-ink'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-[26px] w-[26px]" />
      <span className="font-display text-[20px] font-extrabold leading-none tracking-tight">
        <span className={aaronColor}>Aaron</span>
        <span className="text-brand">Logos</span>
      </span>
    </span>
  )
}
