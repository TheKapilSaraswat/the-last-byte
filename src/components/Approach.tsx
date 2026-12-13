import {
  ArrowUpRight,
  IndianRupee,
  MessageSquareText,
  Smartphone,
  Store,
  UserRoundCheck,
  type LucideIcon,
} from 'lucide-react'
import { principles } from '../data/principles'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'
import { siteConfig } from '../config/site'

const ICONS: LucideIcon[] = [
  MessageSquareText,
  Store,
  Smartphone,
  IndianRupee,
  UserRoundCheck,
]

export function Approach() {
  const { openEnquiry } = useEnquiry()

  return (
    <section id="why" className="section theme-dark relative overflow-hidden bg-obsidian">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-25" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 90% 10%, rgba(198,255,94,0.12) 0%, transparent 55%), radial-gradient(60% 50% at 0% 100%, rgba(198,255,94,0.07) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="shell relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="mb-5 flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                06
              </span>
              <span className="mono text-2xs uppercase text-muted">Why choose us</span>
            </div>
            <Reveal>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
                Big-agency polish.{' '}
                <span className="accent-serif text-lime">Small-team honesty.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink2">
                We are a small independent studio. You talk directly to the people doing the work —
                no account managers, no hand-offs, no confusing invoices.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 rounded-[var(--radius-lg)] border border-line bg-surface p-5">
                <p className="mono text-2xs uppercase text-muted">At a glance</p>
                <dl className="mt-4 space-y-3">
                  {[
                    ['Based in', `${siteConfig.location.city}, India`],
                    ['Works with', 'Shops, restaurants, coaching centres, salons'],
                    ['How we work', 'Directly with you'],
                  ].map(([key, value]) => (
                    <div key={key} className="flex items-baseline justify-between gap-4 text-sm">
                      <dt className="text-muted">{key}</dt>
                      <dd className="text-right text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn btn-primary mt-6"
              >
                Talk to us directly
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => {
              const Icon = ICONS[index % ICONS.length]
              return (
                <Reveal key={principle.number} delay={(index % 2) * 0.06}>
                  <article className="group h-full rounded-[var(--radius-lg)] border border-line bg-surface p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-lime-24">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-line bg-surface-2">
                        <Icon size={17} style={{ color: 'var(--c-accent-text)' }} aria-hidden="true" />
                      </span>
                      <span className="mono text-2xs text-muted">{principle.number}</span>
                    </div>
                    <h3 className="mt-5 text-lg transition-colors duration-300 group-hover:text-lime sm:text-xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink2">{principle.body}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
