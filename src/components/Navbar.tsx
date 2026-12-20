import type { Theme } from '../hooks/useTheme'
import { Button } from './Button'
import { DownloadIcon } from './icons'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

type NavbarProps = {
  theme: Theme
  onToggleTheme: () => void
}

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#install', label: 'Install' },
  { href: '#/privacy', label: 'Privacy' },
]

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 sm:pl-5">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Logo size={26} />
          NexReel
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-rose">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Button href="#download" size="md">
            <DownloadIcon className="h-4 w-4" />
            Download
          </Button>
        </div>
      </nav>
    </header>
  )
}
