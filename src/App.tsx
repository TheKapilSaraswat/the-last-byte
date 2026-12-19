import { useState } from 'react'
import { ArrowRight, CalendarDays, Check, Instagram, Linkedin, Mail, Menu, MessageCircle, Phone, QrCode, Store, X } from 'lucide-react'
import { Wordmark } from './components/ui/BrandMark'
import { EnquiryForm } from './components/enquiry/EnquiryForm'
import { EnquiryProvider } from './components/enquiry/EnquiryContext'
import { hasWhatsApp, siteConfig, whatsappLink } from './config/site'

const SERVICES = [
  ['01', 'Business websites', 'A clean, professional home for your business that works beautifully on every phone.', 'Most popular'],
  ['02', 'QR menus & pages', 'Help customers find your menu, services, prices and location in one quick scan.', 'Easy to update'],
  ['03', 'Simple digital tools', 'Useful custom tools for bookings, enquiries, listings and the everyday work of your team.', 'Built around you'],
] as const

const TEMPLATES = [
  { id: 'cafe', label: 'Café website', type: 'Website', icon: Store, title: 'The Garden Room', description: 'A warm website for a café, restaurant or small hospitality brand.' },
  { id: 'menu', label: 'QR menu', type: 'QR menu', icon: QrCode, title: 'Sharma Sweets', description: 'A phone-first menu with categories, prices and a direct order button.' },
  { id: 'booking', label: 'Booking page', type: 'Bookings', icon: CalendarDays, title: 'Stay by the River', description: 'A simple enquiry and booking experience for a homestay or local service.' },
] as const

function CafeTemplate() {
  const [page, setPage] = useState<'home' | 'menu' | 'visit'>('home')
  return <div className="template-canvas template-cafe"><div className="template-site-nav"><b>THE GARDEN ROOM</b><span><button onClick={() => setPage('home')}>Home</button><button onClick={() => setPage('menu')}>Menu</button><button onClick={() => setPage('visit')}>Find us</button></span></div>{page === 'home' && <div className="template-cafe-main"><small>CAFÉ · MATHURA</small><h4>Good food.<br /><em>Good company.</em></h4><button onClick={() => setPage('menu')}>See our menu <ArrowRight size={12} /></button></div>}{page === 'menu' && <div className="template-page-content"><small>TODAY&apos;S MENU</small><h4>Made slowly.<br /><em>Served warmly.</em></h4><p>Avocado toast <b>₹220</b></p><p>House coffee <b>₹140</b></p><p>Garden breakfast <b>₹380</b></p></div>}{page === 'visit' && <div className="template-page-content"><small>COME SAY HELLO</small><h4>Open every<br /><em>morning.</em></h4><p>9:00 AM — 10:00 PM</p><p>Near Krishna Nagar, Mathura</p></div>}<div className="template-cafe-foot">Open today · 9am–10pm <span>↗ Instagram</span></div></div>
}

function MenuTemplate() {
  const [category, setCategory] = useState<'Sweets' | 'Snacks' | 'Drinks'>('Sweets')
  const items = { Sweets: [['Gulab Jamun', '₹120'], ['Kaju Katli', '₹260'], ['Rasmalai', '₹180']], Snacks: [['Samosa Plate', '₹80'], ['Kachori', '₹60'], ['Paneer Roll', '₹140']], Drinks: [['Masala Chai', '₹40'], ['Cold Coffee', '₹120'], ['Mango Lassi', '₹100']] }[category]
  return <div className="template-canvas template-menu"><div className="template-phone"><div className="template-phone-head"><b>SHARMA SWEETS</b><span>•••</span></div><div className="template-menu-banner">FRESH<br /><strong>EVERY DAY</strong></div><small>OUR MENU</small><h4>Made with care.</h4><div className="template-menu-tabs">{(['Sweets', 'Snacks', 'Drinks'] as const).map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>{items.map(([item, price]) => <p key={item}>{item}<b>{price}</b></p>)}</div><QrCode className="template-qr" size={78} /></div>
}

function BookingTemplate() {
  const [day, setDay] = useState('18')
  const [time, setTime] = useState('10:30 AM')
  const [confirmed, setConfirmed] = useState(false)
  return <div className="template-canvas template-booking"><div className="booking-site-nav"><b>STAY BY THE RIVER</b><span>Rooms&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div><div className="booking-site-main"><small>HOMESTAY · MATHURA</small><h4>Take a slower<br /><em>morning.</em></h4><div className="booking-picker"><label>Choose a date</label><div>{['16', '17', '18', '19'].map((item) => <button className={day === item ? 'active' : ''} onClick={() => { setDay(item); setConfirmed(false) }} key={item}>Jun {item}</button>)}</div><label>Choose a time</label><div>{['10:30 AM', '12:00 PM', '4:00 PM'].map((item) => <button className={time === item ? 'active' : ''} onClick={() => { setTime(item); setConfirmed(false) }} key={item}>{item}</button>)}</div><button className="booking-confirm-button" onClick={() => setConfirmed(true)}>{confirmed ? 'Request received ✓' : 'Request this time'} <ArrowRight size={12} /></button></div></div><div className="booking-site-foot">Quiet rooms · Garden breakfast · By the river</div></div>
}

function TemplatePreview({ id }: { id: (typeof TEMPLATES)[number]['id'] }) {
  if (id === 'menu') return <MenuTemplate />
  if (id === 'booking') return <BookingTemplate />
  return <CafeTemplate />
}

function TemplateShowcase() {
  const [selected, setSelected] = useState<(typeof TEMPLATES)[number]['id']>('cafe')
  const template = TEMPLATES.find((item) => item.id === selected) ?? TEMPLATES[0]
  const Icon = template.icon
  return <section id="templates" className="template-section"><div className="section-shell"><div className="section-heading"><div><p className="eyebrow lime-label">See what we make</p><h2>Real templates,<br /><em>not just pictures.</em></h2></div><p className="section-copy">Click a category to open a working visual direction. These are starting points we can shape around your business.</p></div><div className="template-tabs">{TEMPLATES.map((item) => { const TabIcon = item.icon; return <button className={selected === item.id ? 'template-tab active' : 'template-tab'} onClick={() => setSelected(item.id)} key={item.id}><TabIcon size={16} /><span>{item.label}</span></button> })}</div><div className="template-detail"><div className="template-detail-copy"><span className="template-detail-icon"><Icon size={21} /></span><p className="eyebrow">{template.type}</p><h3>{template.title}</h3><p>{template.description}</p><a href="#contact" className="template-link">Discuss this template <ArrowRight size={15} /></a></div><TemplatePreview id={template.id} /></div></div></section>
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const wa = whatsappLink('Hi The Last Byte — I would like to discuss a project.')
  return <div className="dark-site">
    <header className="site-nav"><div className="section-shell nav-inner"><a href="#top" aria-label="The Last Byte home"><Wordmark size={38} /></a><nav className={menuOpen ? 'nav-links open' : 'nav-links'}><a href="#services" onClick={closeMenu}>What we do</a><a href="#templates" onClick={closeMenu}>Templates</a><a href="#process" onClick={closeMenu}>How it works</a><a href="#contact" onClick={closeMenu}>Contact</a></nav><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button></div></header>
    <main id="top">
      <section className="hero-section"><div className="hero-orb" /><div className="section-shell hero-grid"><div className="hero-copy"><p className="eyebrow lime-label"><span className="live-dot" /> Digital help for real businesses</p><h1>Your business<br />deserves a <em>better</em><br />first impression.</h1><p className="hero-subcopy">Simple websites, QR menus and digital tools for businesses that want to look professional and get more customers.</p><div className="hero-actions"><a className="lime-button" href="#templates">See templates <ArrowRight size={17} /></a><a className="text-button" href="#contact">Start a conversation <span>↗</span></a></div><div className="hero-trust"><span><Check size={15} /> Clear pricing</span><span><Check size={15} /> No confusing tech</span><span><Check size={15} /> Built for your phone</span></div></div><div className="hero-art" aria-label="A preview of a business website"><div className="art-label">YOUR NEXT WEBSITE <span>● LIVE CONCEPT</span></div><div className="art-window"><div className="art-window-top"><span>thelastbyte.in</span><span>↗</span></div><div className="art-content"><div className="art-side-text">EST. 2024<br />MATHURA, INDIA</div><div><p>MAKE YOUR<br /><strong>MARK.</strong></p><div className="art-line" /><small>Good businesses deserve good digital experiences.</small></div><div className="art-corner">TLB<br />01</div></div></div><div className="art-float">We make it easy <ArrowRight size={15} /></div></div></div></section>
      <section className="marquee-strip"><div>WEBSITES <span>✦</span> QR MENUS <span>✦</span> BOOKING PAGES <span>✦</span> BUSINESS TOOLS <span>✦</span> CLEAR PRICES <span>✦</span></div></section>
      <section id="services" className="services-section"><div className="section-shell"><div className="section-heading"><div><p className="eyebrow">What we can do for you</p><h2>Everything you need<br /><em>to get noticed.</em></h2></div><p className="section-copy">No giant packages. No things you don&apos;t need. Just practical digital work that helps your business move forward.</p></div><div className="service-grid">{SERVICES.map(([number, title, copy, tag]) => <article className="service-card" key={number}><div className="service-top"><span className="service-number">{number}</span><span className="service-tag">{tag}</span></div><h3>{title}</h3><p>{copy}</p><a href="#contact">Tell us about it <ArrowRight size={15} /></a></article>)}</div></div></section>
      <TemplateShowcase />
      <section id="process" className="process-section"><div className="section-shell"><div className="section-heading process-heading"><div><p className="eyebrow lime-label">How it works</p><h2>Easy from<br /><em>start to finish.</em></h2></div><p className="section-copy">You don&apos;t need to know what to ask for. That&apos;s our job. We&apos;ll guide you through it in plain English.</p></div><div className="steps-grid">{[['01', 'Tell us what you need', 'A short conversation is enough. No technical language required.'], ['02', 'See it before you decide', 'We show you a clear direction and explain the price upfront.'], ['03', 'Go live with confidence', 'We build, test and help you understand everything we hand over.']].map(([number, title, copy]) => <div className="step" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section>
      <section id="contact" className="contact-section"><div className="section-shell contact-layout"><div className="contact-intro"><p className="eyebrow">Start a project</p><h2>Tell us what<br /><em>you need.</em></h2><p>Fill in whatever you know. Project details are optional. We&apos;ll reply with the next sensible step.</p><div className="contact-note"><Check size={15} /> No pressure, no technical language.</div><div className="contact-channels"><p className="eyebrow">Ways to reach us</p><div className="channel-list">{hasWhatsApp && wa && <a className="channel channel-whatsapp" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span><b>WhatsApp us</b><small>Usually the quickest reply</small></span><ArrowRight size={16} /></a>}<a className="channel channel-email" href={`mailto:${siteConfig.email}`}><Mail size={18} /><span><b>Email the studio</b><small>{siteConfig.email}</small></span><ArrowRight size={16} /></a><a className="channel" href={`tel:+${siteConfig.whatsappNumber}`}><Phone size={18} /><span><b>Call us</b><small>+91 {siteConfig.whatsappNumber.slice(2)}</small></span><ArrowRight size={16} /></a>{siteConfig.social.instagram ? <a className="channel" href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} /><span><b>Instagram</b><small>See studio updates</small></span><ArrowRight size={16} /></a> : <span className="channel channel-static"><Instagram size={18} /><span><b>Instagram</b><small>Profile link coming soon</small></span></span>}{siteConfig.social.linkedin ? <a className="channel" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /><span><b>LinkedIn</b><small>Connect professionally</small></span><ArrowRight size={16} /></a> : <span className="channel channel-static"><Linkedin size={18} /><span><b>LinkedIn</b><small>Profile link coming soon</small></span></span>}</div></div></div><div className="contact-form-card"><EnquiryForm /></div></div></section>
    </main>
    <footer className="site-footer"><div className="section-shell footer-inner"><Wordmark size={32} /><span>Websites & digital tools for ambitious local businesses.</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><span>© {new Date().getFullYear()} The Last Byte</span></div></footer>
  </div>
}

export default function App() {
  return <EnquiryProvider><Home /></EnquiryProvider>
}
