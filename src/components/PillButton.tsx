import type { ReactNode } from 'react'

type PillButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'soft'
  size?: 'md' | 'lg'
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

// Pill buttons — press pe 96% tak shrink hota hai
export function PillButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  onClick,
}: PillButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.96] ${SIZES[size]} ${VARIANTS[variant]}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  )
}