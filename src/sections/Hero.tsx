import { Suspense, lazy } from 'react'
import { APK_URL } from '../appInfo'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { PillButton } from '../components/PillButton'
import { DownloadIcon } from '../components/icons'
import Fallback from '../three/Fallback'

// three.js scene lazy load — pehli load par nahi aata, mouse/touch tilt ke saath
const ThreeScene = lazy(() => import('../three/Scene'))

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden">
      <div className="absolute inset-0">
        {reducedMotion ? (
          <Fallback />
        ) : (
          <Suspense fallback={<Fallback />}>
            <ThreeScene />
          </Suspense>
        )}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-36 text-center sm:px-6">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted">
          <span className="h-2 w-2 rounded-full bg-rose" />
          Made for Instagram creators
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Daily trends. Ready scripts.
          <span className="block bg-gradient-to-r from-rose to-rose-light bg-clip-text text-transparent">
            Reels that actually blow up.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          NexReel picks what's trending in your niche and writes the script — hook to CTA — so you can shoot today's Reel in minutes, not hours.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PillButton href={APK_URL} size="lg">
            <DownloadIcon />Download APK</PillButton>
          <PillButton href="#features" variant="soft" size="lg">
            Explore features
          </PillButton>
        </div>

        <p className="mt-4 text-xs text-muted">Free for Android · No sign-up needed</p>
      </div>
    </section>
  )
}