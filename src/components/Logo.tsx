type LogoProps = {
  size?: number
}

export function Logo({ size = 28 }: LogoProps) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-rose to-rose-light shadow-glow"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="white">
        <path d="M8 5.5v13l11-6.5z" />
      </svg>
    </span>
  )
}
