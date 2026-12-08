import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Benefits } from './sections/Benefits'
import { Cta } from './sections/Cta'
import { Fans } from './sections/Fans'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { Lockers } from './sections/Lockers'
import { Reviews } from './sections/Reviews'
import { SizeTable } from './sections/SizeTable'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Benefits />
        <Lockers />
        <Fans />
        <HowItWorks />
        <Reviews />
        <SizeTable />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
