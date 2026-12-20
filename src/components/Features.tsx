import type { ComponentType } from 'react'

type Feature = {
  icon: ComponentType<{ className?: string }>
  title: string
  text: string
}

const TrendIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
)

const WandIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 19.5 14 10" />
    <path d="M18 4v4" />
    <path d="M16 6h4" />
    <path d="M20.5 11.5v3" />
    <path d="M19 13h3" />
  </svg>
)

const BookmarkIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3h12v18l-6-4-6 4z" />
  </svg>
)

const HashIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3 8 21" />
    <path d="m16 3-2 18" />
    <path d="M4 9h16" />
    <path d="M4 15h16" />
  </svg>
)

const LayersIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 3 9 5-9 5-9-5 9-5z" />
    <path d="m3 13 9 5 9-5" />
  </svg>
)

const BoltIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
  </svg>
)

const FEATURES: Feature[] = [
  {
    icon: TrendIcon,
    title: 'Daily Trend Radar',
    text: 'Fresh Reels formats, audio picks and topic ideas for your niche, updated every day.',
  },
  {
    icon: WandIcon,
    title: 'AI Script Writer',
    text: 'Hook, beats and CTA written for you — tweak a line or two and you are ready to shoot.',
  },
  {
    icon: BookmarkIcon,
    title: 'Idea Vault',
    text: 'Save scripts and sparks in one place, sorted by niche, ready when you are.',
  },
  {
    icon: HashIcon,
    title: 'Hashtags & Captions',
    text: 'On-point hashtag sets and caption starters matched to each trend.',
  },
  {
    icon: LayersIcon,
    title: 'Niche Feeds',
    text: 'Pick your niches once — beauty, fitness, food, finance — and see only what fits.',
  },
  {
    icon: BoltIcon,
    title: 'Light & Private',
    text: 'Small APK, easy on data, and your drafts stay on your phone.',
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Everything a creator needs, minus the research
        </h2>
        <p className="mt-3 text-muted">
          Six tools that turn trend chaos into today's shooting plan.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="glass rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose/10 text-rose">
              <feature.icon />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
