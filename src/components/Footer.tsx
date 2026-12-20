import { Logo } from './Logo'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#install', label: 'Install' },
  { href: '#download', label: 'Download' },
  { href: '#/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="px-4 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 border-t border-rose/10 pt-8 sm:flex-row sm:justify-between">
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
          <Logo size={22} />
          NexReel
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-rose">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-muted">
          © {new Date().getFullYear()} NexReel · Made for creators
        </p>
      </div>
    </footer>
  )
}
