import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { processSteps } from '../data/process'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'
import { hasWhatsApp, whatsappLink } from '../config/site'

export function Process() {
  const { openEnquiry } = useEnquiry()
  const wa = whatsappLink('Hi The Last Byte — I would like to know how to get started.')

  return (
    <section id="process" className="section relative">
      <div className="shell">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                05
              </span>
              <span className="mono text-2xs uppercase text-muted">How it works</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.02]">
                Four simple steps, <span className="accent-serif text-lime-deep">no surprises.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink2 sm:text-lg">
                You share a few details. We explain the options and a clear price. You approve the
                plan, we build it, and you check everything before handover.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute left-5 right-5 top-6 hidden h-px md:block"
            style={{ background: 'var(--c-line-strong)' }}
          />
          <ol className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} as="li" delay={index * 0.07}>
                <div className="relative h-full rounded-[var(--radius-lg)] border border-line bg-surface p-6 shadow-soft transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-lime-24">
                  <span
                    className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-obsidian"
                    style={{ background: 'var(--c-lime)' }}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg sm:text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink2">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-4 rounded-[var(--radius-lg)] border border-line bg-surface-2 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink2">
              <span className="font-semibold text-ink">Ready to start with step one?</span> A couple
              of sentences is enough — we will take it from there.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => openEnquiry()} className="btn btn-primary">
                Start a project
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              {hasWhatsApp && wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp us
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
