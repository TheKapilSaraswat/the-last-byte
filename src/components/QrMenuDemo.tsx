import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MapPin, PhoneCall, QrCode } from 'lucide-react'
import { cn } from '../lib/cn'

interface Dish {
  name: string
  note: string
  price: string
}

const MENU: Record<string, Dish[]> = {
  Starters: [
    { name: 'Paneer Tikka', note: 'Charred on the grill', price: '₹280' },
    { name: 'Masala Papad', note: 'Crisp, tangy, fresh', price: '₹90' },
    { name: 'Chilli Paneer', note: 'House favourite', price: '₹260' },
    { name: 'Veg Spring Rolls', note: 'Served with dip', price: '₹190' },
  ],
  Mains: [
    { name: 'Dal Makhani', note: 'Slow-cooked overnight', price: '₹240' },
    { name: 'Wood-fired Pizza', note: 'Garden vegetables', price: '₹360' },
    { name: 'Paneer Butter Masala', note: 'Rich tomato gravy', price: '₹290' },
    { name: 'Jeera Rice', note: 'Basmati, ghee', price: '₹170' },
  ],
  Drinks: [
    { name: 'Cold Brew', note: '18-hour steep', price: '₹180' },
    { name: 'Masala Chai', note: 'House blend', price: '₹60' },
    { name: 'Fresh Lime Soda', note: 'Sweet or salted', price: '₹90' },
    { name: 'Mango Lassi', note: 'Seasonal', price: '₹140' },
  ],
}

const QR_CELLS = Array.from({ length: 49 }, (_, index) => {
  const row = Math.floor(index / 7)
  const col = index % 7
  const corner =
    (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2)
  return corner || (row * 3 + col * 5) % 4 === 0
})

/** Interactive QR-menu mockup used in the showcase section. */
export function QrMenuDemo({ className }: { className?: string }) {
  const [active, setActive] = useState('Starters')
  const reduce = useReducedMotion()
  const dishes = MENU[active]

  return (
    <div className={cn('relative mx-auto w-full max-w-[340px]', className)}>
      <div
        className="absolute -inset-6 -z-10 rounded-[3rem] border border-line"
        style={{ background: 'radial-gradient(circle at 50% 20%, rgba(198,255,94,0.12), transparent 65%)' }}
        aria-hidden="true"
      />

      {/* Phone */}
      <div className="theme-dark relative rounded-[2.6rem] border border-line-strong bg-obsidian p-2 shadow-lift">
        <div className="overflow-hidden rounded-[2.1rem] border border-line bg-surface">
          <div className="flex items-center justify-between px-5 pb-1 pt-4">
            <span className="h-1.5 w-12 rounded-full bg-line-strong" />
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-lime" />
              <span className="mono text-[11px] uppercase text-muted">Live</span>
            </span>
          </div>

          <div className="px-5 pb-6 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="mono text-[11px] tracking-[0.28em] text-accent-text">SPICE ROOM</p>
                <p className="mt-1 text-lg font-semibold text-ink">Today&apos;s menu</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-2">
                <QrCode size={16} className="text-accent-text" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Menu categories">
              {Object.keys(MENU).map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active === category}
                  onClick={() => setActive(category)}
                  className={cn(
                    'inline-flex min-h-[2.5rem] items-center justify-center rounded-full px-3 py-2 text-[11px] font-medium transition-colors duration-300',
                    active === category
                      ? 'bg-lime text-obsidian'
                      : 'border border-line text-ink2 hover:border-lime-deep',
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative mt-4 overflow-hidden">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 animate-qr-scan"
                style={{
                  background:
                    'linear-gradient(to bottom, transparent, rgba(198,255,94,0.22), transparent)',
                }}
                aria-hidden="true"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2"
                >
                  {dishes.map((dish) => (
                    <li
                      key={dish.name}
                      className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-b-0"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[12px] font-medium text-ink">
                          {dish.name}
                        </span>
                        <span className="block truncate text-[11px] text-muted">{dish.note}</span>
                      </span>
                      <span className="mono shrink-0 text-[11px] text-accent-text">{dish.price}</span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <span className="flex items-center justify-center gap-1.5 rounded-full border border-line py-2 text-[11px] text-ink2">
                <PhoneCall size={11} aria-hidden="true" /> Call
              </span>
              <span className="flex items-center justify-center gap-1.5 rounded-full bg-lime py-2 text-[11px] font-semibold text-obsidian">
                <MapPin size={11} aria-hidden="true" /> Directions
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating QR chip */}
      <div
        aria-hidden="true"
        className="absolute -left-4 bottom-14 hidden rounded-2xl border border-line bg-surface p-3 shadow-lift sm:block"
      >
        <div className="grid grid-cols-7 gap-[2px]" aria-hidden="true">
          {QR_CELLS.map((filled, index) => (
            <span
              key={index}
              className={cn('h-[3px] w-[3px] rounded-[1px]', filled ? 'bg-ink' : 'bg-transparent')}
            />
          ))}
        </div>
        <p className="mono mt-2 text-[7px] uppercase tracking-[0.18em] text-muted">Scan me</p>
      </div>
    </div>
  )
}
