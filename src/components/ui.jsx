import { Link } from 'react-router-dom'

/* Centered 1220px content column */
export function Container({ className = '', children }) {
  return <div className={`container-x ${className}`}>{children}</div>
}

/* Small uppercase eyebrow label above section headings */
export function Eyebrow({ children, className = '', tone = 'brand' }) {
  const color =
    tone === 'brand'
      ? 'text-brand'
      : tone === 'muted'
        ? 'text-subtle'
        : tone === 'light'
          ? 'text-white/70'
          : 'text-ink'
  return <p className={`eyebrow ${color} ${className}`}>{children}</p>
}

/*
 * Polymorphic button.
 *  - `to`   -> react-router <Link>
 *  - `href` -> plain <a>
 *  - else   -> <button>
 * variants: primary | light | outline | block | dark
 */
export function Btn({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const sizes = {
    sm: 'px-4 py-2 text-[13px]',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-7 py-3.5 text-[15px]',
  }
  const variants = {
    primary: 'rounded-full bg-brand text-white shadow-[var(--shadow-blue)] hover:bg-brand-600',
    light: 'rounded-full bg-white text-brand shadow-[var(--shadow-card)] hover:bg-white/90',
    outline:
      'rounded-full border border-line bg-white text-ink hover:border-brand/40 hover:text-brand',
    block: 'w-full rounded-xl bg-brand text-white shadow-[var(--shadow-blue)] hover:bg-brand-600',
  }
  const cls = `group inline-flex items-center justify-center gap-2 font-semibold transition-colors ${sizes[size]} ${variants[variant]} ${className}`
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}
