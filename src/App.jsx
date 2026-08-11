import { useSmoothScroll } from './lib/smoothScroll'
import Nav from './components/Nav'
import ScrubHero from './components/ScrubHero'
import Product from './components/Product'
import Craft from './components/Craft'
import Order from './components/Order'
import Footer from './components/Footer'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <ScrubHero />
        <Product />
        <Craft />
        <Order />
      </main>
      <Footer />
    </>
  )
}
