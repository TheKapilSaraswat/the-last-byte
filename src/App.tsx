import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Menu, MessageCircle, Sparkles, X } from 'lucide-react'
import { Wordmark } from './components/ui/BrandMark'
import { EnquiryDialog } from './components/enquiry/EnquiryDialog'
import { EnquiryProvider, useEnquiry } from './components/enquiry/EnquiryContext'
import { hasWhatsApp, siteConfig, whatsappLink } from './config/site'

const SERVICES = [
  {
    number: '01',
    title: 'Business websites',
    copy: 'A clean, professional home for your business that works beautifully on every phone.',
    tag: 'Most popular',
  },
  {
    number: '02',
    title: 'QR menus & pages',
    copy: 'Help customers find your menu, services, prices and location in one quick scan.',
    tag: 'Easy to update',
  },
  {
    number: '03',
    title: 'Simple digital tools',
    copy: 'Useful custom tools for bookings, enquiries, listings and the everyday work of your team.',
    tag: 'Built around you',
  },
]

const STEPS = [
  ['01', 'Tell us what you need', 'A short conversation is enough. No technical language required.'],
  ['02', 'See it before you decide', 'We show you a clear direction and explain the price upfront.'],
  ['03', 'Go live with confidence', 'We build, test and help you understand everything we hand over.'],
]

function LivePreview() {
  const [business, setBusiness] = useState('')
  const [owner, setOwner] = useState('')
  const [category, setCategory] = useState('Restaurant')
  const [phone, setPhone] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    document.getElementById('preview-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const displayName = business.trim() || 'Your business name'
  const displayOwner = owner.trim() || 'Your name'

  return (
    <section id="preview" className="preview-section">
      <div className="section-shell preview-layout">
        <div className="section-intro">
          <p className="eyebrow lime-label">Try it yourself</p>
          <h2>See your business <em>online.</em></h2>
          <p className="section-copy">Enter a few details. We&apos;ll turn them into a tiny preview of how your new website could feel.</p>
          <div className="preview-note"><Sparkles size={16} /><span>No commitment. Just a quick idea.</span></div>
        </div>

        <div className="preview-card">
          <form className="preview-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>01 / YOUR DETAILS</span><span>TAKES 30 SEC</span></div>
            <label>Business name<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="e.g. Sharma Sweets" required /></label>
            <div className="form-row">
              <label>Your name<input value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="e.g. Rahul Sharma" required /></label>
              <label>What do you do?<select value={category} onChange={(event) => setCategory(event.target.value)}><option>Restaurant</option><option>Retail shop</option><option>Coaching centre</option><option>Local service</option><option>Other business</option></select></label>
            </div>
            <label>WhatsApp number <span className="optional">optional</span><input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="We&apos;ll send your idea here" inputMode="tel" /></label>
            <button className="lime-button" type="submit">Create my preview <ArrowRight size={17} /></button>
          </form>

          <div className="website-preview" id="preview-result">
            <div className="browser-bar"><span /><span /><span /><small>yourbusiness.in</small></div>
            <div className="website-preview-body">
              <div className="mini-nav"><strong>{displayName}</strong><span>Menu&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div>
              <div className="mini-hero"><p>{category.toUpperCase()} · MATHURA</p><h3>Good things,<br /><i>made with care.</i></h3><span className="mini-button">Visit us <ArrowRight size={11} /></span></div>
              <div className="mini-footer"><span>Hi, I&apos;m {displayOwner}.</span><span>{phone || 'Your WhatsApp'}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Home() {
  const { openEnquiry } = useEnquiry()
  const [menuOpen, setMenuOpen] = useState(false)
  const wa = whatsappLink('Hi The Last Byte — I would like to discuss a website for my business.')

  return (
    <div className="dark-site">
      <header className="site-nav"><div className="section-shell nav-inner"><a href="#top" aria-label="The Last Byte home"><Wordmark size={38} /></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'}><a href="#services" onClick={() => setMenuOpen(false)}>What we do</a><a href="#process" onClick={() => setMenuOpen(false)}>How it works</a><a href="#preview" onClick={() => setMenuOpen(false)}>Try a preview</a><button className="nav-cta" onClick={() => openEnquiry()}>Talk to us <ArrowRight size={14} /></button></nav><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button></div></header>

      <main id="top">
        <section className="hero-section"><div className="hero-orb" /><div className="section-shell hero-grid"><div className="hero-copy"><p className="eyebrow lime-label"><span className="live-dot" /> Digital help for real businesses</p><h1>Your business<br />deserves a <em>better</em><br />first impression.</h1><p className="hero-subcopy">Simple websites, QR menus and digital tools for businesses that want to look professional and get more customers.</p><div className="hero-actions"><a className="lime-button" href="#services">See what we do <ArrowRight size={17} /></a><button className="text-button" onClick={() => openEnquiry()}>Start a conversation <span>↗</span></button></div><div className="hero-trust"><span><Check size={15} /> Clear pricing</span><span><Check size={15} /> No confusing tech</span><span><Check size={15} /> Built for your phone</span></div></div><div className="hero-art" aria-label="A preview of a business website"><div className="art-label">YOUR NEXT WEBSITE <span>● LIVE CONCEPT</span></div><div className="art-window"><div className="art-window-top"><span>thelastbyte.in</span><span>↗</span></div><div className="art-content"><div className="art-side-text">EST. 2024<br />MATHURA, INDIA</div><div><p>MAKE YOUR<br /><strong>MARK.</strong></p><div className="art-line" /><small>Good businesses deserve good digital experiences.</small></div><div className="art-corner">TLB<br />01</div></div></div><div className="art-float">We make it easy <ArrowRight size={15} /></div></div></div></section>

        <section className="marquee-strip"><div>WEBSITES <span>✦</span> QR MENUS <span>✦</span> DIGITAL TOOLS <span>✦</span> CLEAR PRICES <span>✦</span> WEBSITES <span>✦</span> QR MENUS <span>✦</span></div></section>

        <section id="services" className="services-section"><div className="section-shell"><div className="section-heading"><div><p className="eyebrow">What we can do for you</p><h2>Everything you need<br /><em>to get noticed.</em></h2></div><p className="section-copy">No giant packages. No things you don&apos;t need. Just practical digital work that helps your business move forward.</p></div><div className="service-grid">{SERVICES.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span className="service-number">{service.number}</span><span className="service-tag">{service.tag}</span></div><h3>{service.title}</h3><p>{service.copy}</p><button onClick={() => openEnquiry({ service: service.title })}>Let&apos;s talk <ArrowRight size={15} /></button></article>)}</div></div></section>

        <LivePreview />

        <section id="process" className="process-section"><div className="section-shell"><div className="section-heading process-heading"><div><p className="eyebrow lime-label">How it works</p><h2>Easy from<br /><em>start to finish.</em></h2></div><p className="section-copy">You don&apos;t need to know what to ask for. That&apos;s our job. We&apos;ll guide you through it in plain English.</p></div><div className="steps-grid">{STEPS.map(([number, title, copy]) => <div className="step" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section>

        <section className="final-cta"><div className="section-shell final-cta-inner"><p className="eyebrow">Have an idea?</p><h2>Let&apos;s make it<br /><em>real.</em></h2><p>Tell us what you&apos;re working on. We&apos;ll tell you what&apos;s possible, what it costs and what happens next.</p><div><button className="lime-button" onClick={() => openEnquiry()}>Start a conversation <ArrowRight size={17} /></button>{hasWhatsApp && wa && <a className="text-button" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp us</a>}</div></div></section>
      </main>
      <footer className="site-footer"><div className="section-shell footer-inner"><Wordmark size={32} /><span>Websites & digital tools for ambitious local businesses.</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><span>© {new Date().getFullYear()} The Last Byte</span></div></footer>
    </div>
  )
}

export default function App() {
  return <EnquiryProvider><Home /><EnquiryDialog /></EnquiryProvider>
}
