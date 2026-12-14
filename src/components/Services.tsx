import { useEffect, useRef, type RefObject } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react'
import { services, type Service, type ServicePlan } from '../data/services'
import { serviceArt, type ServiceArtKey } from './ServiceArt'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'
import { cn } from '../lib/cn'
import { track } from '../analytics/analytics'
import { hasWhatsApp, whatsappLink } from '../config/site'
import {
  formatPaise,
  planLookupKey,
  usePublishedPricing,
  type PublishedPlan,
} from '../lib/pricing'

/** Fire a one-off `service_view` event when a card first scrolls into view. */
function useServiceView(serviceId: string, ref: RefObject<HTMLElement | null>) {
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  useEffect(() => {
    if (inView) track('service_view', { service: serviceId })
  }, [inView, serviceId])
}

function PriceLabel({
  plan,
  serviceId,
  pricing,
  pill = false,
  className = '',
}: {
  plan: ServicePlan
  serviceId: string
  pricing?: Map<string, PublishedPlan>
  pill?: boolean
  className?: string
}) {
  const live = pricing?.get(planLookupKey(serviceId, plan.planKey))

  const percent = live?.discount?.active ? live.discount.percent : null
  const discounted =
    percent !== null &&
    typeof live?.basePricePaise === 'number' &&
    typeof live?.finalPricePaise === 'number'
      ? { base: live.basePricePaise, final: live.finalPricePaise, percent }
      : null

  const content = (
    <>
      {plan.pricePrefix && (
        <span className="mono text-2xs uppercase text-muted">{plan.pricePrefix} </span>
      )}
      {discounted ? (
        <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
          <s className="mono text-muted">{formatPaise(discounted.base)}</s>
          <span className="mono" style={{ color: 'var(--c-accent-text)' }}>
            {formatPaise(discounted.final)}
          </span>
          <span className="tag tag-lime">{discounted.percent}% off</span>
        </span>
      ) : (
        <span className="mono font-medium">{plan.price}</span>
      )}
    </>
  )

  if (pill && !discounted) {
    return <span className={cn(className, 'tag tag-lime whitespace-nowrap')}>{content}</span>
  }

  return <span className={className}>{content}</span>
}

function PlanFeatures({ plan }: { plan: ServicePlan }) {
  return (
    <div>
      <p className="mono text-2xs uppercase text-muted">{plan.listLabel}</p>
      <ul className="mt-3 space-y-2">
        {plan.features.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink2">
            <CheckCircle2
              size={14}
              className="mt-[3px] shrink-0"
              style={{ color: 'var(--c-accent-text)' }}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServiceWhatsAppLink({
  service,
  className = '',
}: {
  service: Service
  className?: string
}) {
  if (!hasWhatsApp) return null
  const wa = whatsappLink(service.whatsappMessage)
  if (!wa) return null
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('cta_click', { service: service.id })}
      className={cn(
        'link-underline inline-flex items-center gap-2 py-2 text-sm font-semibold',
        className,
      )}
      style={{ color: 'var(--c-accent-text)' }}
    >
      <MessageCircle size={15} aria-hidden="true" />
      Or WhatsApp about this
    </a>
  )
}

function ExclusionNote({ text }: { text: string }) {
  return (
    <details className="group/details text-xs">
      <summary className="cursor-pointer list-none text-muted transition-colors duration-300 hover:text-ink">
        <span className="mono text-2xs uppercase text-ink2">Not included · </span>
        What depends on the package
      </summary>
      <p className="mt-2 max-w-xl leading-relaxed text-muted">{text}</p>
    </details>
  )
}

function WebsiteCard({
  service,
  pricing,
}: {
  service: Service
  pricing: Map<string, PublishedPlan>
}) {
  const { openEnquiry } = useEnquiry()
  const Art = serviceArt[service.id as ServiceArtKey]
  const Icon = service.icon
  const cardRef = useRef<HTMLElement>(null)
  useServiceView(service.id, cardRef)

  return (
    <Reveal className="h-full">
      <article ref={cardRef} className="card card-interactive group overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="p-6 sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-2xl"
                style={{ background: 'var(--c-lime)', color: 'var(--c-obsidian)' }}
              >
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="mono text-xs text-muted">{service.number}</span>
              <span className="tag tag-lime">Two options</span>
            </div>

            <h3 className="mt-5 text-2xl transition-colors duration-300 group-hover:text-lime-deep sm:text-3xl">
              {service.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink2">{service.summary}</p>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted">{service.examples}</p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.plans.map((plan) => (
                <div
                  key={plan.name}
                  className="rounded-2xl border border-line p-5"
                  style={{ background: 'var(--c-surface-2)' }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 className="text-lg transition-colors duration-300 group-hover:text-lime-deep">
                      {plan.name}
                    </h4>
                  </div>
                  <PriceLabel
                    plan={plan}
                    serviceId={service.id}
                    pricing={pricing}
                    className="mt-1 block text-sm"
                  />
                  <div className="mt-4">
                    <PlanFeatures plan={plan} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <ExclusionNote text={service.excludes} />
              <div className="flex flex-col gap-3 sm:items-end">
                <button
                  type="button"
                  onClick={() => {
                    track('cta_click', { service: service.id })
                    openEnquiry({ service: service.title })
                  }}
                  className="btn btn-primary shrink-0"
                >
                  Get a free quote
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <ServiceWhatsAppLink service={service} />
              </div>
            </div>
          </div>

          <div className="theme-dark relative overflow-hidden border-t border-line bg-obsidian lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 60% at 60% 20%, rgba(198,255,94,0.14) 0%, transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div className="relative flex h-full min-h-[260px] items-center justify-center p-8 sm:p-10">
              <Art />
            </div>
            <span className="mono absolute bottom-5 left-6 text-2xs uppercase tracking-[0.2em] text-muted">
              Built for real enquiries
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function ServiceCard({
  service,
  index,
  pricing,
}: {
  service: Service
  index: number
  pricing: Map<string, PublishedPlan>
}) {
  const { openEnquiry } = useEnquiry()
  const Art = serviceArt[service.id as ServiceArtKey]
  const Icon = service.icon
  const plan = service.plans[0]
  const cardRef = useRef<HTMLElement>(null)
  useServiceView(service.id, cardRef)

  return (
    <Reveal delay={(index % 3) * 0.07} className="h-full">
      <article ref={cardRef} className="card card-interactive group flex h-full flex-col overflow-hidden">
        <div className="theme-dark relative overflow-hidden border-b border-line bg-obsidian">
          <div className="bg-dots absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative h-40">
            <Art />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ background: 'var(--c-lime)', color: 'var(--c-obsidian)' }}
              >
                <Icon size={17} aria-hidden="true" />
              </span>
              <span className="mono text-xs text-muted">{service.number}</span>
            </div>
            <PriceLabel plan={plan} serviceId={service.id} pricing={pricing} pill />
          </div>

          <h3 className="mt-5 text-xl transition-colors duration-300 group-hover:text-lime-deep sm:text-2xl">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink2">{service.summary}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">{service.examples}</p>

          <div className="mt-5">
            <PlanFeatures plan={plan} />
          </div>

          <div className="mt-5">
            <ExclusionNote text={service.excludes} />
          </div>

          <div className="mt-auto space-y-3 pt-6">
            <button
              type="button"
              onClick={() => openEnquiry({ service: service.title })}
              className="btn btn-outline w-full"
            >
              Get a free quote
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <ServiceWhatsAppLink service={service} className="w-full justify-center" />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Services() {
  const [websites, ...rest] = services
  const pricing = usePublishedPricing()

  return (
    <section id="services" className="section relative">
      <div className="shell">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                03
              </span>
              <span className="mono text-2xs uppercase text-muted">Services &amp; pricing</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.02]">
                Clear help, <span className="accent-serif text-lime-deep">clear prices.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink2 sm:text-lg">
                Four simple ways we help local businesses. Every project starts with a free quote
                and a written plan — so you always know what you are paying for.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-3">
            <WebsiteCard service={websites} pricing={pricing} />
          </div>
          {rest.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} pricing={pricing} />
          ))}
        </div>

        <Reveal delay={0.08}>
          <div
            className="mt-8 flex flex-col gap-4 rounded-[var(--radius-lg)] border border-line p-5 sm:flex-row sm:items-start sm:p-6"
            style={{ background: 'var(--c-surface-2)' }}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-lime text-obsidian"
              aria-hidden="true"
            >
              <Sparkles size={18} />
            </span>
            <div>
              <p className="eyebrow" style={{ color: 'var(--c-accent-text)' }}>
                About pricing
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink2">
                These are starting prices and a guide only — not a final quote. Your final price
                depends on what you need. Domain, hosting, ongoing maintenance and any paid
                third-party tools are charged separately unless we agree otherwise. We&apos;ll confirm
                everything with you in writing before any work begins.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
