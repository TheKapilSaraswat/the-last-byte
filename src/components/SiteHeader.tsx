import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react'
import { Wordmark } from './ui/BrandMark'
import { useEnquiry } from './enquiry/EnquiryContext'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { cn } from '../lib/cn'
import { track } from '../analytics/analytics'
import { hasWhatsApp, siteConfig, whatsappLink } from '../config/site'

const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Solutions', href: '#solutions', id: 'solutions' },
  { label: 'Our work', href: '#work', id: 'work' },
  { label: 'How it works', href: '#process', id: 'process' },
  { label: 'Why us', href: '#why', id: 'why' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
]

const SECTION_IDS = ['services', 'solutions', 'work', 'process', 'why', 'faq']

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const restoreMenuFocusRef = useRef(true)
  const { openEnquiry } = useEnquiry()
  const reduce = useReducedMotion()
  const activeId = useScrollSpy(SECTION_IDS)
  const wa = whatsappLink(
    'Hi The Last Byte — I would like to discuss a website, QR menu or simple business tool.',
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    restoreMenuFocusRef.current = true
    const panel = menuPanelRef.current
    const menuButton = menuButtonRef.current
    const focusableSelector =
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
    panel?.querySelectorAll<HTMLElement>(focusableSelector)[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        restoreMenuFocusRef.current = true
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusables = panel?.querySelectorAll<HTMLElement>(focusableSelector)
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (!panel?.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
        return
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        restoreMenuFocusRef.current = false
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      const buttonHidden = menuButton ? window.getComputedStyle(menuButton).display === 'none' : true
      if (restoreMenuFocusRef.current && !buttonHidden && window.innerWidth < 1024) menuButton?.focus()
    }
  }, [menuOpen])

  const handleEnquiry = () => {
    restoreMenuFocusRef.current = false
    setMenuOpen(false)
    track('cta_click')
    openEnquiry()
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
      )}
      style={{
        backgroundColor: scrolled ? 'rgba(244,236,219,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: `1px solid ${scrolled ? 'var(--c-line)' : 'transparent'}`,
      }}
    >
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center py-1.5"
          aria-label="The Last Byte — back to top"
          onClick={() => {
            restoreMenuFocusRef.current = false
            setMenuOpen(false)
            window.setTimeout(() => {
              document.getElementById('main')?.focus({ preventScroll: true })
            }, 0)
          }}
        >
          <Wordmark size={32} />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => track('nav_click')}
                aria-current={isActive ? 'true' : undefined}
                className="relative rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors duration-300 hover:text-ink"
                style={{ color: isActive ? 'var(--c-ink)' : 'var(--c-ink-2)' }}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 bottom-0.5 h-[2px] origin-left rounded-full transition-transform duration-300"
                  style={{
                    background: 'var(--c-lime-deep)',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 xl:flex" aria-hidden="true">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--c-lime-deep)', animation: 'pulse-node 2.6s ease-in-out infinite' }}
            />
            <span className="eyebrow" style={{ color: 'var(--c-muted)', fontSize: '0.625rem' }}>
              Available for projects
            </span>
          </span>

          {hasWhatsApp && wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="btn btn-primary px-3 py-2.5 lg:hidden"
              onClick={() => track('cta_click')}
            >
              <MessageCircle size={18} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={handleEnquiry}
            className="btn btn-primary hidden px-4 py-2.5 text-[13px] sm:inline-flex"
          >
            Get a free quote
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="btn btn-ghost px-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuPanelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 top-[68px] bottom-0 lg:hidden"
            style={{ background: 'var(--c-cream)' }}
            initial={reduce ? undefined : { opacity: 0, y: -12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="shell flex h-full flex-col overflow-y-auto py-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      restoreMenuFocusRef.current = false
                      track('nav_click')
                      setMenuOpen(false)
                      window.setTimeout(() => {
                        document.getElementById('main')?.focus({ preventScroll: true })
                      }, 0)
                    }}
                    className="group flex items-center justify-between gap-4 border-b py-4"
                    style={{ borderColor: 'var(--c-line)' }}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="mono text-2xs" style={{ color: 'var(--c-muted)' }}>
                        0{index + 1}
                      </span>
                      <span
                        className="text-2xl transition-colors duration-300 group-hover:text-lime-deep"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <button type="button" onClick={handleEnquiry} className="btn btn-primary mt-8 w-full">
                Get a free quote
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              {hasWhatsApp && wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline mt-3 w-full"
                  onClick={() => track('cta_click')}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Message us on WhatsApp
                </a>
              )}

              <div className="mt-auto pt-8">
                <p className="mono text-2xs uppercase" style={{ color: 'var(--c-muted)' }}>
                  Based in {siteConfig.location.city}, India
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
