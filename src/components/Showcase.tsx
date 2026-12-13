import { ArrowUpRight, MousePointerClick, PhoneCall, ScanLine } from 'lucide-react'
import { QrMenuDemo } from './QrMenuDemo'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'

const STEPS = [
  {
    icon: ScanLine,
    title: 'They scan your QR code',
    body: 'On the table, on a poster, on a shop window — no app to download, no typing a long address.',
  },
  {
    icon: MousePointerClick,
    title: 'They browse in seconds',
    body: 'Your menu, services or latest offers load instantly on any ordinary phone.',
  },
  {
    icon: PhoneCall,
    title: 'They call or message you',
    body: 'One tap to call, chat on WhatsApp or get directions. Fewer missed customers.',
  },
]

export function Showcase() {
  const { openEnquiry } = useEnquiry()

  return (
    <section
      id="showcase"
      className="section theme-dark relative overflow-hidden bg-obsidian"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 78% 20%, rgba(198,255,94,0.14) 0%, transparent 55%), radial-gradient(60% 50% at 10% 100%, rgba(198,255,94,0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="shell relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
              02
            </span>
            <span className="mono text-2xs uppercase text-muted">See it in action</span>
          </div>

          <Reveal>
            <h2 className="text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.02]">
              One scan. Your menu, your details, your{' '}
              <span className="accent-serif text-lime">next customer.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink2 sm:text-lg">
              This is a working demo of the QR menus and digital pages we build. Try the tabs — it
              works exactly like the real thing on a customer&apos;s phone.
            </p>
          </Reveal>

          <ol className="mt-8 space-y-5">
            {STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={step.title} as="li" delay={0.12 + index * 0.06}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface-2">
                      <Icon size={17} style={{ color: 'var(--c-accent-text)' }} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-base font-semibold text-ink">{step.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink2">{step.body}</span>
                    </span>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openEnquiry({ service: 'QR Menus & Digital Pages' })}
                className="btn btn-primary"
              >
                Get a QR menu
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <a href="#work" className="btn btn-outline">
                See our work
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <p className="mono mb-6 text-center text-2xs uppercase tracking-[0.2em] text-muted lg:text-right">
            Interactive demo · tap a category
          </p>
          <QrMenuDemo />
        </div>
      </div>
    </section>
  )
}
