import { Check, Clock, Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import {
  hasEmail,
  hasWhatsApp,
  mailtoLink,
  siteConfig,
  whatsappLink,
} from '../config/site'
import { EnquiryForm } from './enquiry/EnquiryForm'
import { Reveal } from './ui/Reveal'

const ASSURANCES = [
  { icon: ShieldCheck, label: 'No pressure, no obligation' },
  { icon: Clock, label: siteConfig.responseTime },
  { icon: Check, label: 'A written quote before work begins' },
]

export function ConversionCTA() {
  const email = mailtoLink('Project enquiry — The Last Byte')
  const wa = whatsappLink(
    'Hi The Last Byte — I would like to discuss a website, QR menu or simple business tool.',
  )

  return (
    <section
      id="contact"
      className="section theme-dark relative overflow-hidden bg-obsidian"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(80% 70% at 15% 0%, rgba(198,255,94,0.18) 0%, transparent 50%), radial-gradient(70% 60% at 100% 100%, rgba(198,255,94,0.1) 0%, transparent 55%)',
          }}
        />
      </div>

      <div className="shell relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
              09
            </span>
            <span className="mono text-2xs uppercase text-muted">Start here</span>
          </div>

          <Reveal>
            <h2 className="display-tight text-[clamp(2.3rem,5.6vw,4.2rem)]">
              Tell us about{' '}
              <span className="accent-serif text-lime">your business.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink2 sm:text-lg">
              Send us a few details and we will reply with next steps and a clear price. A couple of
              sentences is enough to start.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hasWhatsApp && wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : null}
              {hasEmail && email ? (
                <a href={email} className="btn btn-outline">
                  <Mail size={15} aria-hidden="true" />
                  Email us
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3">
              {ASSURANCES.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex items-center gap-3 text-sm text-ink2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-2">
                      <Icon size={14} style={{ color: 'var(--c-accent-text)' }} aria-hidden="true" />
                    </span>
                    {item.label}
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mono mt-8 text-2xs uppercase text-muted">
              Based in {siteConfig.location.city}, {siteConfig.location.region} · Working across India
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.12}>
            <div className="theme-light rounded-[var(--radius-lg)] border border-line bg-surface p-6 shadow-lift sm:p-8">
              <p className="eyebrow" style={{ color: 'var(--c-accent-text)' }}>
                Get a free quote
              </p>
              <h3 className="mt-2 text-2xl">Send us your details.</h3>
              <p className="mt-2 text-sm text-ink2">
                Tell us what you do and what you need. We will reply personally.
              </p>
              <div className="mt-6">
                <EnquiryForm compact />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
