import { Download } from '../components/Download'
import { Features } from '../components/Features'
import { Hero } from '../components/Hero'
import { InstallHelp } from '../components/InstallHelp'

export function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Download />
      <InstallHelp />
    </>
  )
}
