import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, QrCode, Sparkles } from 'lucide-react'
import { ProjectPreview } from './ProjectPreview'

const MENU_ITEMS = [
  ['Paneer Tikka', '₹280'],
  ['Dal Makhani', '₹240'],
  ['Cold Brew', '₹180'],
]

/**
 * Decorative hero composition — a floating website mockup plus a phone running
 * a QR menu. Everything is drawn in code (no screenshots) and marked
 * aria-hidden; the real content lives in the surrounding hero copy.
 */
export function HeroShowcase() {
  const reduce = useReducedMotion()
  const float = (distance: number, duration: number) =>
    reduce
      ? undefined
      : {
          y: [0, -distance, 0],
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
        }

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-4 w-full max-w-[560px] pb-12 sm:pb-16 lg:mt-0 lg:max-w-none"
    >
      {/* Decorative background shapes */}
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl" style={{ background: 'rgba(198,255,94,0.28)' }} />
      <div className="absolute -bottom-6 left-4 h-44 w-44 rounded-full blur-3xl" style={{ background: 'rgba(198,255,94,0.16)' }} />
      <Sparkles
        className="animate-drift absolute -left-4 top-6 h-8 w-8 text-lime-deep" style={{ opacity: 0.7 }}
        strokeWidth={1.4}
      />
      <span className="animate-float-soft absolute -right-2 top-16 hidden h-3 w-3 rounded-full bg-lime-deep sm:block" style={{ opacity: 0.6 }} />

      {/* Website mockup */}
      <motion.div
        animate={float(10, 7)}
        className="theme-dark relative z-10 ml-auto w-[94%] rounded-[28px] border border-line-strong bg-obsidian p-2 shadow-lift sm:p-3"
      >
        <div className="overflow-hidden rounded-[20px] border border-line">
          <div className="aspect-[16/11]">
            <ProjectPreview kind="hospitality" />
          </div>
        </div>
      </motion.div>

      {/* Phone mockup */}
      <motion.div
        animate={float(14, 5.6)}
        className="absolute -bottom-2 left-0 z-20 w-[142px] sm:-left-4 sm:w-[170px]"
      >
        <div className="theme-dark rounded-[2rem] border border-line-strong bg-obsidian p-1.5 shadow-2xl">
          <div className="overflow-hidden rounded-[1.6rem] border border-line bg-surface">
            <div className="flex items-center justify-between px-3 pb-1 pt-2.5">
              <span className="h-1.5 w-8 rounded-full bg-line-strong" />
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            </div>
            <div className="px-3 pb-3 pt-2">
              <p className="mono text-[8px] tracking-[0.24em] text-accent-text">SPICE ROOM</p>
              <p className="mt-1 text-[11px] font-semibold leading-tight text-ink">
                Today&apos;s menu
              </p>

              <div className="relative mt-2 flex gap-1">
                <span className="rounded-full bg-lime px-2 py-0.5 text-[7px] font-semibold text-obsidian">
                  Food
                </span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[7px] text-ink2">
                  Drinks
                </span>
              </div>

              <div className="relative mt-2.5 overflow-hidden">
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-7 animate-qr-scan"
                  style={{
                    background:
                      'linear-gradient(to bottom, transparent, rgba(198,255,94,0.25), transparent)',
                  }}
                />
                <ul className="space-y-1.5">
                  {MENU_ITEMS.map(([name, price]) => (
                    <li
                      key={name}
                      className="flex items-center justify-between border-b border-line pb-1.5 last:border-b-0"
                    >
                      <span className="text-[8px] text-ink">{name}</span>
                      <span className="mono text-[8px] text-accent-text">{price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating proof cards */}
      <motion.div
        animate={float(8, 6.4)}
        className="absolute -right-1 top-2 z-20 flex items-center gap-2.5 rounded-2xl border border-line px-3.5 py-2.5 shadow-lift backdrop-blur sm:right-2" style={{ background: 'rgba(255,253,246,0.96)' }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-obsidian">
          <Check size={15} strokeWidth={2.5} />
        </span>
        <span>
          <span className="block text-[11px] font-semibold leading-tight text-ink">Enquiry sent</span>
          <span className="block text-[10px] leading-tight text-muted">Straight to your WhatsApp</span>
        </span>
      </motion.div>

      <motion.div
        animate={float(7, 7.6)}
        className="absolute -right-2 bottom-8 z-30 flex items-center gap-2 rounded-full border border-line px-3.5 py-2 shadow-lift backdrop-blur sm:right-4 sm:bottom-10" style={{ background: 'rgba(255,253,246,0.96)' }}
      >
        <QrCode size={15} className="text-accent-text" />
        <span className="text-[11px] font-medium text-ink">Scan to view menu</span>
        <ArrowUpRight size={12} className="text-muted" />
      </motion.div>
    </div>
  )
}
