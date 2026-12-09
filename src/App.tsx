import { useState } from 'react'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { product } from './content'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { Benefits } from './sections/Benefits'
import { Cta } from './sections/Cta'
import { Fans } from './sections/Fans'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { Lockers } from './sections/Lockers'
import type { Order } from './sections/Personalizer'
import { Reviews } from './sections/Reviews'
import { SizeTable } from './sections/SizeTable'

export default function App() {
  useSmoothScroll()
  // O pedido fica aqui porque aparece em dois lugares: no personalizador (hero) e no último armário.
  const [order, setOrder] = useState<Order>(product.defaults)
  return (
    <>
      <Nav />
      <main>
        <Hero order={order} onChange={setOrder} />
        <Benefits />
        <Lockers order={order} />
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
