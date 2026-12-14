import {
  ArrowUpRight,
  BedDouble,
  GraduationCap,
  Store,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'
import { cn } from '../lib/cn'

interface Solution {
  id: string
  icon: LucideIcon
  title: string
  tagline: string
  body: string
  bullets: string[]
  service: string
  featured?: boolean
}

const SOLUTIONS: Solution[] = [
  {
    id: 'restaurants',
    icon: UtensilsCrossed,
    title: 'Restaurants & cafés',
    tagline: 'Menus that look good and stay easy to update',
    body: 'Give guests a menu that loads instantly on their phone, a website that shows your space, and one-tap ways to call or message you.',
    bullets: ['QR menu for tables', 'Website with photos and location', 'WhatsApp and call links'],
    service: 'QR Menus & Digital Pages',
    featured: true,
  },
  {
    id: 'retail',
    icon: Store,
    title: 'Retail shops',
    tagline: 'Show what you sell, even after closing time',
    body: 'A simple shop website with your products, timings and location — so people find you before they walk in.',
    bullets: ['Product highlights', 'Opening hours & map', 'Enquiry links'],
    service: 'Business Websites',
  },
  {
    id: 'coaching',
    icon: GraduationCap,
    title: 'Coaching centres',
    tagline: 'Answer parent questions before they call',
    body: 'Explain courses, timings and fees clearly, then collect admission enquiries in one place.',
    bullets: ['Course pages', 'Admission enquiry form', 'Results & faculty sections'],
    service: 'Business Websites',
  },
  {
    id: 'hotels',
    icon: BedDouble,
    title: 'Hotels & homestays',
    tagline: 'Turn lookers into direct bookings',
    body: 'A calm, photo-led site with rooms, amenities and a direct enquiry path — without paying commission on every guest.',
    bullets: ['Room & amenity pages', 'Availability enquiry', 'Location and contact'],
    service: 'Business Websites',
  },
  {
    id: 'services',
    icon: Wrench,
    title: 'Local services',
    tagline: 'Get found when people search nearby',
    body: 'For salons, repair shops, clinics and contractors — a clear page that builds trust and makes it easy to book.',
    bullets: ['Service list & prices', 'Call/WhatsApp buttons', 'Reviews you control'],
    service: 'Business Websites',
  },
]

export function Solutions() {
  const { openEnquiry } = useEnquiry()

  return (
    <section id="solutions" className="section theme-dark relative overflow-hidden bg-obsidian">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-25" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 10% 0%, rgba(198,255,94,0.12) 0%, transparent 55%), radial-gradient(60% 50% at 90% 100%, rgba(198,255,94,0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="shell relative">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                04
              </span>
              <span className="mono text-2xs uppercase text-muted">Built for your business</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.02]">
                Made for the way{' '}
                <span className="accent-serif text-lime">your business</span> actually works.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink2 sm:text-lg">
                You do not need a complicated system. You need a clear online home that helps
                customers find you and get in touch — whether you are in Mathura or further
                afield.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution, index) => {
            const Icon = solution.icon
            return (
              <Reveal
                key={solution.id}
                delay={(index % 3) * 0.06}
                className={cn('h-full', solution.featured && 'md:col-span-2 lg:col-span-2')}
              >
                <article
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-line p-6 transition-[transform,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-lime-24 sm:p-7"
                  style={{
                    background: solution.featured
                      ? 'linear-gradient(135deg, rgba(198,255,94,0.16), var(--c-surface) 55%)'
                      : 'var(--c-surface)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface-2">
                      <Icon size={19} style={{ color: 'var(--c-accent-text)' }} aria-hidden="true" />
                    </span>
                    <span className="mono text-2xs text-muted">0{index + 1}</span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl">{solution.title}</h3>
                  <p
                    className="mt-1 text-sm font-medium"
                    style={{ color: 'var(--c-accent-text)' }}
                  >
                    {solution.tagline}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink2">{solution.body}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {solution.bullets.map((bullet) => (
                      <li key={bullet} className="tag">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => openEnquiry({ service: solution.service })}
                    className="link-underline mt-auto pt-6 text-sm font-semibold transition-colors duration-300 group-hover:text-lime"
                    style={{ color: 'var(--c-ink)' }}
                  >
                    Talk about my business
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-line bg-surface-2 p-5 sm:flex-row sm:items-center sm:p-6">
            <p className="text-sm text-ink2">
              <span className="font-semibold text-ink">Not on the list?</span> Most local businesses
              fit one of these. Tell us what you do and we will suggest the simplest option.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="btn btn-primary shrink-0"
            >
              Ask us
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
