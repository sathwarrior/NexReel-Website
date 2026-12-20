import { APK_URL } from '../appInfo'
import { Button } from './Button'
import { DownloadIcon } from './icons'
import { Logo } from './Logo'

export function Download() {
  return (
    <section id="download" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="glass relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-rose/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex justify-center">
            <Logo size={72} />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Get NexReel on your phone
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Direct APK install — no Play Store needed. Takes under a minute.
          </p>

          <div className="mt-8">
            <Button href={APK_URL} size="lg">
              <DownloadIcon />
              Download APK
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted">
            Free · Android · Download link is a placeholder until launch
          </p>
        </div>
      </div>
    </section>
  )
}
