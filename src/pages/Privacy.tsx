import { SUPPORT_EMAIL } from '../appInfo'

const SECTIONS = [
  {
    title: 'Overview',
    paragraphs: [
      'NexReel is a trends-and-scripts app for Instagram creators. This page explains, in plain words, what the app does with your data. Spoiler: very little.',
    ],
  },
  {
    title: 'What stays on your device',
    paragraphs: [
      'NexReel does not require an account. The scripts you write, ideas you save and your app settings are stored locally on your phone. They never leave your device unless you export or share them yourself.',
      'We do not ask for your name, phone number, email address or Instagram login.',
    ],
  },
  {
    title: 'What the app connects to',
    paragraphs: [
      'To show fresh trends, the app fetches trend data from NexReel servers. These requests contain no personal identifiers — no ad IDs, no tracking cookies, nothing that identifies you.',
    ],
  },
  {
    title: 'Permissions',
    paragraphs: [
      'Internet access is used only to download trend data. If you export a script as a file, the app writes it to a folder you choose — it never touches your other files, photos or contacts.',
    ],
  },
  {
    title: 'No ads, no trackers',
    paragraphs: [
      'NexReel ships without third-party analytics, ads or social SDKs. If this ever changes, this page will be updated first.',
    ],
  },
  {
    title: 'Deleting your data',
    paragraphs: [
      'Everything NexReel stores lives on your device, so uninstalling the app removes it completely. Nothing is kept on our servers to delete.',
    ],
  },
  {
    title: 'Children',
    paragraphs: [
      "NexReel is meant for creators aged 13 and above, in line with Instagram's own age rules.",
    ],
  },
  {
    title: 'Changes to this policy',
    paragraphs: [
      'If we update this policy, the new version will appear on this page with a fresh date.',
    ],
  },
]

export function Privacy() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <a
        href="#top"
        className="text-sm font-medium text-rose transition-colors hover:text-rose-light"
      >
        ← Back to home
      </a>

      <h1 className="mt-4 text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-6">
        {SECTIONS.map((section) => (
          <article key={section.title} className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </article>
        ))}

        <article className="glass rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Questions about your data? Write to us at{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium text-rose transition-colors hover:text-rose-light"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  )
}
