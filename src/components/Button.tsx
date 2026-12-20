import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'soft'
  size?: 'md' | 'lg'
  type?: 'button' | 'submit'
  className?: string
  onClick?: () => void
}

const SIZES = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-8 py-4 text-base sm:text-lg',
}

const VARIANTS = {
  primary: 'bg-gradient-to-r from-rose to-rose-light text-white shadow-glow hover:brightness-110',
  soft: 'glass text-fg hover:border-rose/40',
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  onClick,
}: ButtonProps) {
  // active:scale-95 — press pe pill thoda shrink hota hai
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-95 ${SIZES[size]} ${VARIANTS[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
