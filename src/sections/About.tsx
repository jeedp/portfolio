import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { about, certificates, type Certificate, education, profile, scholarship, seniorHigh, skills, timeline } from '../data/profile'
import { SectionTitle } from '../components/Chrome'
import { BrandIcon } from '../components/BrandIcon'
import { Reveal } from '../components/Reveal'

function Sub({ children, id }: { children: string; id: string }) {
  return (
    <h3 id={id} className="text-[22px] font-bold tracking-[-0.01em] text-ink">{children}</h3>
  )
}

const isCisco = (c: Certificate) => c.issuer.startsWith('Cisco')

/** One certificate: title and issuer, with its date; opens the certificate or its verification page. */
function CertRow({ c, small = false }: { c: Certificate; small?: boolean }) {
  return (
    <a href={c.url ?? (c.file ? `${import.meta.env.BASE_URL}${c.file}` : undefined)} target="_blank" rel="noopener" className={`group flex items-center justify-between gap-6 ${small ? 'py-3' : 'py-5'}`}>
      <span>
        <span className={`block font-medium text-ink transition-colors group-hover:text-accent-text ${small ? 'text-[15px]' : 'text-[16px]'}`}>{c.title}</span>
        {!small && <span className="mt-0.5 block text-[14px] text-muted">{c.issuer.replace(' · DICT-ITU DTC Initiative', '')}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-3 text-[14px] text-muted">
        <span className="tabular">{c.date}</span>
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </a>
  )
}

export function About() {
  const experience = timeline.filter(t => !t.placeholder && t.type !== 'education')
  const degree = timeline.find(t => t.type === 'education')
  const certs = certificates.filter(c => !c.placeholder)
  const cisco = certs.filter(isCisco)
  return (
    <section aria-labelledby="about" className="py-20 md:py-28">
      <SectionTitle id="about" title="About Me" subtitle="My background and experience." />

      {/* Bio and portrait */}
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="space-y-5 text-[17px] leading-relaxed lg:col-span-7">
          {about.paragraphs.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[400px]">
            <span aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[24px] bg-accent-soft ring-1 ring-accent/30" />
            <img
              src={`${import.meta.env.BASE_URL}${profile.photo}`}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[24px] object-cover object-top"
            />
          </figure>
        </Reveal>
      </div>

      {/* Education */}
      <div className="mt-20 md:mt-32 grid gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby="edu-title">
        <div className="lg:col-span-4">
          <Sub id="edu-title">Education</Sub>
          <p className="mt-4 max-w-[34ch] text-muted">Where I’ve studied.</p>
        </div>
        <div className="border-y border-line lg:col-span-8">
          <Reveal>
            <div className="grid gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-8">
              <p className="tabular text-[14px] text-muted sm:pt-1">{degree?.period ?? education.period}<span className="block text-accent-text">Expected</span></p>
              <div>
                <p className="text-[19px] font-bold text-ink">{education.degree}</p>
                <p className="text-[15px] text-muted">{education.school}, {education.location}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-accent-text">{scholarship.name} ({scholarship.law}) · {scholarship.period}</p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid gap-2 border-t border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-8">
              <p className="tabular text-[14px] text-muted sm:pt-1">{seniorHigh.period}</p>
              <div>
                <p className="text-[19px] font-bold text-ink">{seniorHigh.level}</p>
                <p className="text-[15px] text-muted">{seniorHigh.school}, {seniorHigh.location}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-accent-text">{seniorHigh.honors}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Experience */}
      <div id="experience" className="mt-20 md:mt-32 grid scroll-mt-8 gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby="exp-title">
        <div className="lg:col-span-4">
          <Sub id="exp-title">Experience</Sub>
          <p className="mt-4 max-w-[34ch] text-muted">My thesis and internship, newest first.</p>
        </div>
        <ol className="divide-y divide-line border-y border-line lg:col-span-8">
          {experience.map(t => (
            <Reveal key={t.title}>
              <li className="grid gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-8">
                <p className="tabular text-[14px] text-muted sm:pt-1">{t.period}</p>
                <div>
                  <p className="text-[19px] font-bold text-ink">{t.title}</p>
                  <p className="text-[15px] text-muted">{t.org}</p>
                  {t.description && <p className="mt-2 text-[16px]">{t.description}</p>}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Toolkit */}
      <div className="mt-20 md:mt-32 grid gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby="tools-title">
        <div className="lg:col-span-4">
          <Sub id="tools-title">Toolkit</Sub>
          <p className="mt-4 max-w-[34ch] text-muted">What I’ve used in coursework, projects and my internship.</p>
        </div>
        {/* A spec sheet: each category beside a grid of its tools, separated by hairlines. */}
        <dl className="border-t border-line lg:col-span-8">
          {skills.map(g => (
            <div key={g.name} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[160px_1fr] sm:gap-8">
              <dt className="text-[15px] font-medium text-ink sm:pt-2">{g.name}</dt>
              <dd>
                <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-3">
                  {g.items.map(t => (
                    <li key={t} className="flex items-center gap-2.5 py-2 text-[15px] text-ink">
                      <BrandIcon name={t} className="size-[18px]" />{t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Certifications */}
      <div className="mt-20 md:mt-32 grid gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby="cert-title">
        <div className="lg:col-span-4">
          <Sub id="cert-title">Certifications and awards</Sub>
          <p className="mt-4 max-w-[34ch] text-muted">A data science award, and online courses from Google and Pearson (via Coursera) and Cisco Networking Academy.</p>
        </div>
        <ul className="divide-y divide-line border-y border-line lg:col-span-8">
          {certs.filter(c => !isCisco(c)).map(c => <li key={c.title}><CertRow c={c} /></li>)}
          {/* The five Cisco courses as one row that opens to list them. */}
          <li>
            <details className="group/cisco">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-[16px] font-medium text-ink">{cisco.length} online courses</span>
                  <span className="mt-0.5 block text-[14px] text-muted">Cisco Networking Academy</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-[14px] text-muted">
                  <span className="tabular">{cisco[0]?.date.split(' ')[0]} – {cisco.at(-1)?.date}</span>
                  <ChevronDown className="size-4 transition-transform group-open/cisco:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <ul className="mb-4 divide-y divide-line border-l-2 border-line pl-5">
                {cisco.map(c => <li key={c.title}><CertRow c={c} small /></li>)}
              </ul>
            </details>
          </li>
        </ul>
      </div>
    </section>
  )
}
