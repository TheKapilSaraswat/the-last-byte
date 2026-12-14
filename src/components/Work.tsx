import { useState } from 'react'
import { ArrowUpRight, Eye, Info } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { ProjectPreview } from './ProjectPreview'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './ui/Reveal'
import { useEnquiry } from './enquiry/EnquiryContext'

const sizeClasses: Record<Project['size'], { span: string; aspect: string }> = {
  large: { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
  medium: { span: 'lg:col-span-5', aspect: 'aspect-[4/3]' },
  small: { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
}

export function Work() {
  const [selected, setSelected] = useState<Project | null>(null)
  const { openEnquiry } = useEnquiry()

  return (
    <section id="work" className="section relative">
      <div className="shell">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                07
              </span>
              <span className="mono text-2xs uppercase text-muted">Selected work</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.02]">
                A look at <span className="accent-serif text-lime-deep">what we can build.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink2 sm:text-lg">
                Self-initiated concept projects that show how we approach different kinds of
                businesses. They are{' '}
                <span className="font-semibold text-ink">honest explorations, not client work</span>{' '}
                — no invented logos or testimonials.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-6">
          {projects.map((project, index) => {
            const { span, aspect } = sizeClasses[project.size]
            return (
              <Reveal key={project.id} delay={(index % 2) * 0.07} className={`${span} h-full`}>
                <article className="group flex h-full flex-col">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Open preview: ${project.title}`}
                    className="relative block w-full overflow-hidden rounded-[var(--radius-lg)] border border-line text-left shadow-soft transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-lime-24 hover:shadow-lift"
                  >
                    <div className={`${aspect} theme-dark`}>
                      <ProjectPreview kind={project.preview} />
                    </div>
                    <span
                      className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-[var(--radius-lg)] p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                      style={{
                        background: 'linear-gradient(to top, rgba(5,7,5,0.82), transparent 60%)',
                      }}
                    >
                      <span
                        className="mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-2xs uppercase"
                        style={{ color: 'var(--c-lime)', background: 'rgba(8,10,7,0.82)' }}
                      >
                        <Eye size={13} aria-hidden="true" />
                        View preview
                      </span>
                    </span>
                    <span className="absolute left-4 top-4">
                      <span className="tag tag-lime">{project.status}</span>
                    </span>
                  </button>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center gap-3">
                      <span className="mono text-2xs" style={{ color: 'var(--c-accent-text)' }}>
                        {project.number}
                      </span>
                      <span className="mono text-2xs uppercase text-muted">{project.category}</span>
                    </div>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <h3 className="text-xl transition-colors duration-300 group-hover:text-lime-deep sm:text-2xl">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        aria-label={`Open preview: ${project.title}`}
                        className="mt-1 inline-flex h-10 w-10 shrink-0 -m-2 items-center justify-center transition-colors duration-300 hover:text-lime-deep"
                      >
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink2">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2 pt-0.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-line bg-surface-2 p-5 sm:flex-row sm:items-center sm:p-6">
            <p className="flex max-w-2xl items-start gap-2 text-sm text-ink2">
              <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              These are studio concepts. Your project will be built around your business, your
              content and your customers.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="btn btn-primary shrink-0"
            >
              Build something like this
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
