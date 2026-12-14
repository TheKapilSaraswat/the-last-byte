import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { HeroShowcase } from './HeroShowcase'
import { useEnquiry } from './enquiry/EnquiryContext'
import { hasWhatsApp, siteConfig, whatsappLink } from '../config/site'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}

const wordVariant = {
  hidden: { opacity: 0, y: '0.65em' },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const TRUST = ['No jargon', 'Clear pricing', 'Mobile-first', 'You talk to the builder']

function Words({
  words,
  accentIndex,
}: {
  words: string[]
  accentIndex?: number
}) {
  return (
    <>
      {words.map((word, index) => (
        <motion.span key={`${word}-${index}`} variants={wordVariant} className="mr-[0.22em] inline-block">
          {index === accentIndex ? (
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-6%] bottom-[10%] -z-10 h-[30%] rounded-full"
                style={{ background: 'var(--c-lime)' }}
              />
              <span className="accent-serif relative" style={{ color: 'var(--c-obsidian)' }}>
                {word}
              </span>
            </span>
          ) : (
            word
          )}
        </motion.span>
      ))}
    </>
  )
}

export function Hero() {
  const { openEnquiry } = useEnquiry()
  const reduce = useReducedMotion()
  const wa = whatsappLink(
    'Hi The Last Byte — I would like to know how to get started.',
  )

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      {/* Warm backdrop with soft lime light */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 70% at 82% 8%, rgba(198,255,94,0.32) 0%, transparent 50%), radial-gradient(70% 60% at 4% 90%, rgba(198,255,94,0.14) 0%, transparent 55%), linear-gradient(180deg, rgba(244,236,219,0) 45%, var(--c-cream) 100%)',
          }}
        />
      </div>

      <div className="shell grid grid-cols-1 items-center gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="tag tag-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" aria-hidden="true" />
              For local businesses in Mathura &amp; beyond
            </span>
            <span className="mono text-2xs uppercase text-muted">Websites · QR menus · Simple tools</span>
          </motion.div>

          <motion.h1
            variants={container}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="display-tight text-[clamp(2.6rem,6.6vw,4.9rem)]"
            style={{ fontWeight: 600 }}
          >
            <span className="block">
              <Words words={['Your', 'business,']} />
            </span>
            <span className="block">
              <Words words={['easy', 'to', 'find', 'online.']} accentIndex={2} />
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink2 sm:text-lg"
          >
            We build websites, QR menus and simple digital tools for restaurants, shops, coaching
            centres and local services — in plain English, at clear prices.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#showcase" className="btn btn-primary">
              See what we build
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <button type="button" onClick={() => openEnquiry()} className="btn btn-outline">
              Get a free quote
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </motion.div>

          {hasWhatsApp && wa && (
            <motion.a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.72 }}
              className="link-underline mt-4 inline-flex items-center gap-2 py-2 text-sm font-semibold"
              style={{ color: 'var(--c-accent-text)' }}
            >
              <MessageCircle size={15} aria-hidden="true" />
              Prefer WhatsApp? Message us directly
            </motion.a>
          )}

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5"
          >
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-ink2">
                <Check size={14} strokeWidth={2.6} style={{ color: 'var(--c-accent-text)' }} aria-hidden="true" />
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-6 text-xs text-muted"
          >
            Based in {siteConfig.location.city}, helping businesses here and across India. No
            pressure, no obligation.
          </motion.p>
        </div>

        <div className="lg:col-span-6">
          <HeroShowcase />
        </div>
      </div>

      <div className="shell">
        <div className="hairline" />
      </div>
    </section>
  )
}
