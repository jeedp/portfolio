import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Plus, X } from 'lucide-react'
import { projects, type Project } from '../data/profile'
import { SectionTitle } from '../components/Chrome'
import { Shots } from '../components/Shots'
import { TechBadge } from '../components/TechBadge'
import { Reveal } from '../components/Reveal'

const label = (p: Project) => [p.kind, p.year, p.status].filter(Boolean).join(' · ')

/** The full case study, in a native dialog. */
function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [onClose])

  const List = ({ items }: { items: string[] }) => (
    <ul className="mt-3 space-y-2">
      {items.map(t => <li key={t} className="flex gap-3"><span aria-hidden="true" className="mt-[12px] h-[2px] w-3 shrink-0 bg-accent" />{t}</li>)}
    </ul>
  )

  return (
    <dialog
      ref={ref}
      aria-labelledby={`cs-${project.id}`}
      onClick={e => { if (e.target === ref.current) ref.current?.close() }}
      className="m-auto max-h-[88dvh] w-[min(920px,calc(100%-2rem))] overflow-y-auto rounded-[24px] bg-sheet p-0 text-body shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-sheet/95 px-6 py-5 backdrop-blur sm:px-10">
        <div>
          <p className="eyebrow">{label(project)}</p>
          <h3 id={`cs-${project.id}`} className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{project.title}</h3>
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close case study" className="grid size-10 shrink-0 place-items-center rounded-full bg-panel text-ink transition-transform active:scale-95">
          <X className="size-4" />
        </button>
      </div>
      <div className="grid gap-10 px-6 py-8 sm:px-10 md:grid-cols-2">
        <div className="space-y-8">
          <div><h4 className="eyebrow">Problem</h4><p className="mt-3 text-ink">{project.problem}</p></div>
          <div><h4 className="eyebrow">Key features</h4><List items={project.features} /></div>
        </div>
        <div className="space-y-8">
          {project.challenges && (
            <div>
              <h4 className="eyebrow">Challenges and solutions</h4>
              <ol className="mt-3 space-y-5">
                {project.challenges.map(c => (
                  <li key={c.challenge} className="border-l-2 border-accent/60 pl-4">
                    <p className="text-ink">{c.challenge}</p>
                    <p className="mt-1 text-[15px]">{c.solution}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <div><h4 className="eyebrow">Status</h4><p className="mt-3 text-ink">{project.availability}</p></div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">{project.tech.map(t => <TechBadge key={t} name={t} size="sm" />)}</div>
        </div>
      </div>
    </dialog>
  )
}

/** One project: its real screenshots on top, then what it is, what I did, the result, the stack and the links. */
function ProjectEntry({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article id={project.id} aria-labelledby={`t-${project.id}`} className="scroll-mt-10">
      <Reveal>
        <Shots project={project} />
      </Reveal>
      <p className="eyebrow mt-8">{label(project)}</p>
      <h3 id={`t-${project.id}`} className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.02em] sm:text-[32px]">{project.title}</h3>
      <p className="mt-4 max-w-[62ch] leading-relaxed">{project.summary}</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <h4 className="eyebrow">What I did</h4>
          <ul className="mt-4 space-y-2.5 text-[16px] text-ink">
            {project.contributions.map(c => <li key={c} className="flex gap-3"><span aria-hidden="true" className="mt-[12px] h-[2px] w-3 shrink-0 bg-accent" />{c}</li>)}
          </ul>
        </div>
        <div>
          {project.result && (
            <p className="flex items-baseline gap-3 border-b border-line pb-5">
              <span className="tabular shrink-0 text-[26px] font-bold tracking-tight text-accent-text">{project.result.value}</span>
              <span className="text-[14px] leading-snug text-muted">{project.result.label}</span>
            </p>
          )}
          <div className={`flex flex-wrap gap-x-5 gap-y-2 ${project.result ? 'mt-5' : ''}`}>{project.tech.map(t => <TechBadge key={t} name={t} size="sm" />)}</div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={onOpen} aria-haspopup="dialog" className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-sheet transition-[opacity,transform] hover:opacity-90 active:scale-[.97]">
              <Plus className="size-4" aria-hidden="true" /> Case study
            </button>
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[15px] font-medium text-ink transition-[background-color,transform] hover:bg-panel active:scale-[.97]">
                {project.repo.includes('github.com/jeedp/') ? 'Source on GitHub' : 'Team repository'} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

/**
 * The projects stacked one after another. On wide screens a numbered index stays pinned on the left
 * and marks the project being read; clicking a name jumps to it.
 */
export function Work() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])

  // The project in the middle band of the screen is the one being read.
  useEffect(() => {
    const els = projects.map(p => document.getElementById(p.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(projects.findIndex(p => p.id === e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  // A link like #parking opens the page on that project (the page renders after the browser looks for the anchor).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!projects.some(p => p.id === id)) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 400)
    return () => clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="projects" className="py-20 md:py-28">
      <SectionTitle id="projects" title="Selected Projects" subtitle="Four projects I’ve built, alone and in teams." />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="Projects" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 border-t border-line">
            {projects.map((p, i) => (
              <li key={p.id} className="border-b border-line">
                <a href={`#${p.id}`} aria-current={i === active ? 'true' : undefined} className="group flex gap-4 py-4">
                  <span className={`tabular pt-0.5 font-mono text-[12px] transition-colors ${i === active ? 'text-accent-text' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className={`block text-[15px] font-medium leading-snug transition-colors ${i === active ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>{p.short}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{p.kind} · {p.year}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-20 md:space-y-28 lg:col-span-9">
          {projects.map((p, i) => <ProjectEntry key={p.id} project={p} onOpen={() => setOpen(i)} />)}
        </div>
      </div>

      {open !== null && <CaseStudy project={projects[open]} onClose={close} />}
    </section>
  )
}
