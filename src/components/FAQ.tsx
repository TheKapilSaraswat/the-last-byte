import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'

const FAQS = [
  {
    question: 'I don’t know anything about websites. Can you still help?',
    answer:
      'Yes — most of our customers are not technical. We explain everything in plain English, handle the setup, and show you how it works before handover. You do not need to know about hosting, domains or code.',
  },
  {
    question: 'How much will my website cost?',
    answer:
      'Business websites start at ₹4,999 and QR menus at ₹999. Those are starting prices, not a final quote. After we understand what you need, we confirm the exact price in writing before any work begins.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on the size of the project and how quickly we receive your content and feedback. A simple QR menu is usually quicker than a multi-page website. We agree a realistic timeline with you before starting.',
  },
  {
    question: 'Do I need to buy a domain and hosting myself?',
    answer:
      'You can, or we can guide you through it. Domain and hosting are charged separately unless we agree otherwise. We will explain the yearly cost clearly so there are no surprises.',
  },
  {
    question: 'Can I update my menu or prices later?',
    answer:
      'Yes. Depending on the package, we can set up a simple way for you to update content, or you can ask us to make changes for you. We will explain the options before you choose.',
  },
  {
    question: 'Do you provide maintenance and updates after launch?',
    answer:
      'We do not hide maintenance inside the starting price. After launch you can make small updates yourself where we have set up a simple way to do that, or ask us to make changes for you. Ongoing maintenance and updates are agreed separately and quoted before any work begins.',
  },
  {
    question: 'Can you build a custom tool for my business?',
    answer:
      'Yes — custom business tools start from ₹5,999, depending on what you need. Typical examples are enquiry tracking, simple record keeping and basic reports. We listen to how you work, suggest the smallest useful version, and confirm the price in writing first.',
  },
  {
    question: 'Do you only work with businesses in Mathura?',
    answer:
      'We are based in Mathura but work with businesses across India. Most of the process happens over WhatsApp, phone calls and email, so distance is not a problem.',
  },
  {
    question: 'I already have a website. Can you improve it?',
    answer:
      'Often, yes. We can review what you have, suggest what to keep and what to fix, and either improve it or rebuild it with a clearer structure. We will give you an honest recommendation first.',
  },
  {
    question: 'How do we start?',
    answer:
      'Send a short enquiry or message us on WhatsApp. Tell us what your business does and what you need. We will reply with next steps and a free quote — no pressure and no obligation.',
  },
  {
    question: 'What happens after I send an enquiry?',
    answer:
      'We respond to enquiries within 24 hours. We suggest the simplest option with a clear price, agree the scope in writing and share a timeline before any work begins. There is no obligation to proceed.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()
  const { openEnquiry } = useEnquiry()

  return (
    <section id="faq" className="section relative" style={{ background: 'var(--c-surface-2)' }}>
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="mb-5 flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                08
              </span>
              <span className="mono text-2xs uppercase text-muted">Questions</span>
            </div>
            <Reveal>
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
                Straight answers, <span className="accent-serif text-lime-deep">no jargon.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink2">
                Still unsure about something? Ask us directly. We are happy to explain before you
                decide anything.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="btn btn-primary mt-6"
              >
                Ask a question
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface">
            {FAQS.map((faq, index) => {
              const isOpen = open === index
              return (
                <Reveal key={faq.question} delay={index * 0.035}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors duration-300 hover:bg-surface-2 sm:px-6"
                    >
                      <span className="text-base font-semibold text-ink sm:text-lg">
                        {faq.question}
                      </span>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300"
                        style={{
                          background: isOpen ? 'var(--c-lime)' : 'transparent',
                          color: isOpen ? 'var(--c-obsidian)' : 'var(--c-ink-2)',
                        }}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${index}`}
                          role="region"
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-prose px-5 pb-6 text-sm leading-relaxed text-ink2 sm:px-6 sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
