import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-ink text-white hover:bg-gray-700',
  secondary: 'border border-line bg-surface text-ink hover:bg-gray-100',
  ghost: 'text-gray-600 hover:bg-gray-100',
  danger: 'bg-claret text-white hover:bg-claret-dark',
}

const SIZES = {
  sm: 'h-8 gap-1.5 px-3 text-xs',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-[15px]',
}

/* Polymorphic button: renders a router Link when `to` is given,
   an anchor when `href` is given, otherwise a native button. */
export function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  const classes =
    'inline-flex items-center justify-center rounded-lg font-semibold transition-colors ' +
    'disabled:pointer-events-none disabled:opacity-50 ' +
    `${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if (to) {
    return <Link to={to} className={classes} {...rest}>{children}</Link>
  }
  if (href) {
    return <a href={href} className={classes} {...rest}>{children}</a>
  }
  return <button className={classes} {...rest}>{children}</button>
}
