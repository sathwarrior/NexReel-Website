import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { useHashRoute } from './hooks/useHashRoute'
import { useTheme } from './hooks/useTheme'
import { Home } from './pages/Home'
import { Privacy } from './pages/Privacy'

export default function App() {
  const route = useHashRoute()
  const { theme, toggle } = useTheme()

  // page switch pe top se start; section anchors pe native scroll chalne do
  useEffect(() => {
    if (route.startsWith('#/')) {
      window.scrollTo(0, 0)
    } else {
      document.getElementById(route.slice(1))?.scrollIntoView()
    }
  }, [route])

  return (
    <div id="top" className="min-h-screen bg-bg text-fg">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        {route === '#/privacy' ? <Privacy /> : <Home />}
      </main>
      <Footer />
    </div>
  )
}
