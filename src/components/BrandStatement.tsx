import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'

const PROMISES = [
  ['Get found online', 'A clear, welcoming first impression on Google and WhatsApp.'],
  ['Turn visits into enquiries', 'Every page points people to a call, message or visit.'],
  ['Save time on everyday work', 'Simple tools and menus your team can actually use.'],
]

export function BrandStatement() {
  const { openEnquiry } = useEnquiry()

  return (
    <section id="studio" className="section relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: 'rgba(198,255,94,0.18)' }}
      />
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-3 lg:sticky lg:top-28">
            <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
              01
            </span>
            <span className="mono text-2xs uppercase text-muted">Our promise</span>
          </div>
        </div>

        <div className="lg:col-span-9">
          <Reveal>
            <h2 className="text-[clamp(2rem,5.2vw,4.1rem)] leading-[1.02]">
              We help local businesses{' '}
              <span className="accent-serif text-lime-deep">get online</span>, attract customers,
              and make everyday work easier.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink2">
              No jargon. No pressure. Just practical digital tools built around the way your
              business already runs — here in Mathura and beyond.
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PROMISES.map(([title, body], index) => (
              <Reveal key={title} delay={0.12 + index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-surface p-5 shadow-soft">
                  <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-base font-semibold text-ink">{title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink2">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="link-underline mt-7 inline-flex items-center gap-1 py-2 text-sm font-semibold"
              style={{ color: 'var(--c-accent-text)' }}
            >
              Tell us what you need
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
