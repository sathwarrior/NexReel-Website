import { ShieldIcon } from './icons'

const STEPS = [
  {
    title: 'Download the APK',
    text: 'Tap the Download APK button — the file saves to your Downloads folder.',
  },
  {
    title: 'Allow installs',
    text: "Android may ask to allow app installs from your browser. That's normal for direct APKs — allow it once.",
  },
  {
    title: 'Open the file',
    text: 'Tap the finished download from the notification bar or your Downloads folder.',
  },
  {
    title: 'Tap Install',
    text: 'Confirm, wait a few seconds, then open NexReel and start creating.',
  },
]

export function InstallHelp() {
  return (
    <section id="install" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          How to install the APK
        </h2>
        <p className="mt-3 text-muted">Four taps and you're in.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <article key={step.title} className="glass rounded-3xl p-6">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose to-rose-light text-sm font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-4 font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
          </article>
        ))}
      </div>

      <div className="glass mt-8 flex items-start gap-4 rounded-2xl p-5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose">
          <ShieldIcon />
        </span>
        <p className="text-sm leading-relaxed text-muted">
          Seeing a Play Protect warning? It's standard for apps that aren't on the Play Store yet —
          tap <span className="font-semibold text-fg">More details</span> →{' '}
          <span className="font-semibold text-fg">Install anyway</span>.
        </p>
      </div>
    </section>
  )
}
