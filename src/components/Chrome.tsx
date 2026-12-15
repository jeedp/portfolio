import { useEffect, useState } from 'react'
import { Briefcase, FileText, Mail, Milestone, Moon, Sun, User } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

// ?v= changes whenever the PDF does, so a browser never shows a stale cached résumé.
export const resumeHref = `${import.meta.env.BASE_URL}${profile.resume}?v=${__RESUME_VERSION__}`

/** The JP mark: two letters and an accent square. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" aria-label={`${profile.name}, back to top`} className={`inline-flex items-baseline gap-[3px] text-[22px] font-black leading-none tracking-[-0.04em] text-ink ${className}`}>
      JP<span aria-hidden="true" className="inline-block size-[7px] rounded-[1px] bg-accent" />
    </a>
  )
}

/** A section heading: title, subtitle and a short accent rule. */
export function SectionTitle({ id, title, subtitle }: { id: string; title: string; subtitle: string }) {
  return (
    <header className="mb-14 md:mb-20">
      <h2 id={id} className="text-[32px] font-bold leading-tight tracking-[-0.02em] md:text-[40px]">{title}</h2>
      <p className="mt-1 text-[17px] text-muted">{subtitle}</p>
      <span aria-hidden="true" className="mt-4 block h-[2px] w-16 bg-accent" />
    </header>
  )
}

const navIcons = { projects: Briefcase, about: User, experience: Milestone, contact: Mail }

const sections = ['projects', 'about', 'experience', 'contact'] as const

/**
 * The top bar. It stays pinned while the page scrolls: once the page has moved it slims down and gets a hairline,
 * and the link for the section being read turns dark with a short accent rule under it.
 */
export function Header({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState<string | null>(null)
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8)
      // The section whose heading has passed just under the bar; the last one once the page bottom is reached.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let found: string | null = null
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) found = id
      }
      setCurrent(atBottom ? 'contact' : found)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return (
    // At the top it blends into the card; once the page moves it floats: inset, frosted, with a soft shadow.
    <header className={`sticky top-0 z-30 transition-[padding] duration-300 ${scrolled ? 'px-2 pt-2 sm:px-4 sm:pt-3' : 'px-0 pt-0'}`}>
      <div className={`flex items-center justify-between gap-4 border transition-[padding,background-color,border-color,box-shadow,border-radius] duration-300 ${scrolled
        ? 'rounded-[12px] border-line bg-sheet/80 px-3 py-1.5 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.35)] backdrop-blur-xl backdrop-saturate-150 sm:px-4 md:py-2'
        : 'border-transparent bg-sheet px-5 pb-3 pt-4 sm:rounded-t-[8px] sm:px-8 md:px-12 md:pb-4 md:pt-6 xl:px-8'}`}>
      <div className="flex items-center gap-6 md:gap-12">
        <Logo />
        <a href={`mailto:${profile.email}`} className="hidden items-center gap-2 text-[14px] font-medium text-body transition-colors hover:text-ink lg:inline-flex">
          <Mail className="size-4" aria-hidden="true" /> {profile.email}
        </a>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="grid size-9 place-items-center rounded-[8px] text-body transition-[background-color,color,transform] hover:bg-panel hover:text-ink active:scale-95"
        >
          {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </button>
      </div>
      <nav aria-label="Main">
        <ul className="flex items-center gap-1 sm:gap-2">
          {sections.map(id => {
            const Icon = navIcons[id]
            const on = current === id
            return (
              <li key={id}>
                <a href={`#${id}`} aria-current={on ? 'location' : undefined} className={`relative inline-flex h-10 items-center gap-2 rounded-[8px] px-3 text-[15px] transition-colors hover:bg-panel hover:text-ink ${on ? 'text-ink' : 'text-body'}`}>
                  <span aria-hidden="true" className={`absolute bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-accent transition-[width,opacity] duration-300 ${on ? 'w-4 opacity-100' : 'w-0 opacity-0'}`} />
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="hidden capitalize lg:inline">{id}</span>
                  <span className="sr-only lg:hidden">{id}</span>
                </a>
              </li>
            )
          })}
          <li>
            <a href={resumeHref} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-2 rounded-[8px] px-3 text-[15px] text-body transition-colors hover:bg-panel hover:text-ink">
              <FileText className="size-4" aria-hidden="true" />
              <span className="hidden lg:inline">Résumé</span>
              <span className="sr-only lg:hidden">Résumé</span>
            </a>
          </li>
        </ul>
      </nav>
      </div>
    </header>
  )
}

const socials = [
  { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
  { href: profile.github, label: 'GitHub', Icon: GitHubIcon },
]

/** The vertical rail of social links that follows the page on wide screens. */
export function SideRail() {
  return (
    <aside aria-label="Profiles" className="fixed top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex" style={{ left: 'max(1.25rem, calc((100vw - 1152px) / 2 + 1.5rem))' }}>
      {socials.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="grid size-9 place-items-center rounded-full text-muted transition-[color,transform] hover:-translate-y-0.5 hover:text-accent">
          <Icon className="size-5" />
        </a>
      ))}
      <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-9 place-items-center rounded-full text-muted transition-[color,transform] hover:-translate-y-0.5 hover:text-accent">
        <Mail className="size-5" />
      </a>
      <span aria-hidden="true" className="mt-1 h-16 w-px bg-line-strong" />
    </aside>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {socials.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="grid size-10 place-items-center rounded-full text-body transition-colors hover:bg-panel hover:text-accent">
          <Icon className="size-5" />
        </a>
      ))}
    </div>
  )
}
