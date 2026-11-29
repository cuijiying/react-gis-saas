import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustedBy } from './components/TrustedBy'
import { Features } from './components/Features'
import { Studio } from './components/Studio'
import { Developers } from './components/Developers'
import { Stats } from './components/Stats'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-geo-void text-geo-text">
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <Studio />
        <Developers />
        <Stats />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
