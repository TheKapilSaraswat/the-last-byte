import { useEffect } from 'react'
import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Showcase } from './components/Showcase'
import { BrandStatement } from './components/BrandStatement'
import { Services } from './components/Services'
import { Solutions } from './components/Solutions'
import { Process } from './components/Process'
import { Work } from './components/Work'
import { Approach } from './components/Approach'
import { FAQ } from './components/FAQ'
import { ConversionCTA } from './components/ConversionCTA'
import { SiteFooter } from './components/SiteFooter'
import { EnquiryProvider } from './components/enquiry/EnquiryContext'
import { EnquiryDialog } from './components/enquiry/EnquiryDialog'
import { analytics } from './analytics/analytics'

const CAPABILITIES = [
  'Restaurants & cafés',
  'Retail shops',
  'Coaching centres',
  'Hotels & stays',
  'Local service providers',
  'Business websites',
  'QR menus',
  'Simple business tools',
  'Clear pricing',
]

export default function App() {
  useEffect(() => {
    analytics().trackPageView()
  }, [])

  return (
    <EnquiryProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:px-4 focus:py-2"
        style={{ background: 'var(--c-lime)', color: '#080a06', fontFamily: "'JetBrains Mono', monospace" }}
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee items={CAPABILITIES} />
        <BrandStatement />
        <Showcase />
        <Services />
        <Solutions />
        <Process />
        <Approach />
        <Work />
        <FAQ />
        <ConversionCTA />
      </main>

      <SiteFooter />
      <EnquiryDialog />
    </EnquiryProvider>
  )
}
