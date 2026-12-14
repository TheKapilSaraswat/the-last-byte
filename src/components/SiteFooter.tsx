import { ArrowUp, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { Wordmark } from './ui/BrandMark'
import {
  hasEmail,
  hasWhatsApp,
  mailtoLink,
  siteConfig,
  whatsappLink,
} from '../config/site'
import { useEnquiry } from './enquiry/EnquiryContext'

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Our work', href: '#work' },
  { label: 'How it works', href: '#process' },
  { label: 'Why us', href: '#why' },
  { label: 'FAQ', href: '#faq' },
]

const SERVICES = [
  { label: 'Business websites', href: '#services' },
  { label: 'QR menus', href: '#services' },
  { label: 'Custom business tools', href: '#services' },
  { label: 'Business automation', href: '#services' },
]

export function SiteFooter() {
  const { openEnquiry } = useEnquiry()
  const year = new Date().getFullYear()
  const wa = whatsappLink('Hi The Last Byte — I would like to discuss a project.')
  const email = mailtoLink('Project enquiry — The Last Byte')

  return (
    <footer
      className="theme-dark relative overflow-hidden border-t border-line bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
        style={{ background: 'rgba(198,255,94,0.08)' }}
      />
      <div className="shell relative py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#top"
              aria-label="The Last Byte — back to top"
              className="inline-flex items-center py-1.5"
            >
              <Wordmark size={34} />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink2">
              An independent studio in {siteConfig.location.city} helping local businesses get
              found online and run smoother — with websites, QR menus, business tools and automation.
            </p>

            <button
              type="button"
              onClick={() => openEnquiry()}
              className="btn btn-primary mt-6"
            >
              Start a project
            </button>

            <p className="mono mt-6 flex items-center gap-2 text-2xs uppercase text-muted">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
              {siteConfig.location.city}, {siteConfig.location.region}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="mono text-2xs uppercase text-muted">Navigate</h2>
            <ul className="mt-5 space-y-1 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline min-w-[2rem] py-1.5 text-ink2 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/privacy"
                  className="link-underline py-1.5 text-ink2 hover:text-ink"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="mono text-2xs uppercase text-muted">Services</h2>
            <ul className="mt-5 space-y-1 text-sm">
              {SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="link-underline min-w-[2rem] py-1.5 text-ink2 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mono text-2xs uppercase text-muted">Contact</h2>
            <ul className="mt-5 space-y-1 text-sm">
              {hasWhatsApp && wa ? (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[2.5rem] items-center gap-2 py-1.5 text-ink2 hover:text-ink"
                  >
                    <MessageCircle size={15} aria-hidden="true" /> WhatsApp
                  </a>
                </li>
              ) : null}
              {hasEmail && email ? (
                <li>
                  <a
                    href={email}
                    className="link-underline inline-flex items-center gap-2 py-1.5 text-ink2 hover:text-ink"
                  >
                    <Mail size={15} aria-hidden="true" /> Email
                  </a>
                </li>
              ) : null}

              {siteConfig.social.instagram ? (
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-2 py-1.5 text-ink2 hover:text-ink"
                  >
                    <Instagram size={15} aria-hidden="true" /> Instagram
                  </a>
                </li>
              ) : null}
              {siteConfig.social.linkedin ? (
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-2 py-1.5 text-ink2 hover:text-ink"
                  >
                    <Linkedin size={15} aria-hidden="true" /> LinkedIn
                  </a>
                </li>
              ) : null}

              {!hasWhatsApp && !hasEmail && !siteConfig.social.instagram && !siteConfig.social.linkedin ? (
                <li className="text-xs leading-relaxed text-muted">
                  Public contact details are not configured yet. Update{' '}
                  <code className="mono text-ink2">src/config/site.ts</code> to publish email,
                  WhatsApp or social links.
                </li>
              ) : null}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">{siteConfig.responseTime}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-2xs uppercase text-muted">
            © {year} {siteConfig.name} · All rights reserved
          </p>

          <div className="flex items-center gap-5">
            <p className="mono hidden text-2xs uppercase text-muted sm:block">
              Made in {siteConfig.location.city}, for businesses across India
            </p>
            <a
              href="#top"
              className="link-underline inline-flex items-center gap-2 py-2 text-2xs uppercase text-ink2 hover:text-lime mono"
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
