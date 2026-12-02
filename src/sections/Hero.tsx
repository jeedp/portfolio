import { ArrowDown, ArrowRight, FileText, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile, projects } from '../data/profile'
import { FadeImg } from '../components/FadeImg'
import { resumeHref } from '../components/Chrome'
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons'

const ease = [0.16, 1, 0.3, 1] as const
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

/** A screenshot in a thin window frame. */
function Frame({ src, alt, className = '', style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div style={style} className={`overflow-hidden rounded-[8px] border border-line bg-sheet shadow-[0_24px_50px_-22px_rgb(0_0_0/0.45)] ${className}`}>
      <div aria-hidden="true" className="flex h-4 items-center gap-1 border-b border-line px-2">
        <span className="size-1 rounded-full bg-line-strong" /><span className="size-1 rounded-full bg-line-strong" /><span className="size-1 rounded-full bg-line-strong" />
      </div>
      <FadeImg src={asset(src)} alt={alt} fetchPriority="high" className="block w-full" />
    </div>
  )
}

/** A cropped piece of a real screen (a dialog, a panel, a phone screen) as a small card. */
function Card({ src, alt, className = '', radius = 'rounded-[10px]' }: { src: string; alt: string; className?: string; radius?: string }) {
  return (
    <div className={`absolute transition-transform duration-700 ease-out-expo ${className}`}>
      <FadeImg src={asset(src)} alt={alt} className={`block w-full border border-line shadow-[0_22px_45px_-18px_rgb(0_0_0/0.5)] ${radius}`} />
    </div>
  )
}

/** Holds one piece of the collage: on load it starts small at the centre of the panel and grows out to its place. */
function Spread({ i, ready, children }: { i: number; ready: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      initial={{ scale: 0.15, opacity: 0 }}
      animate={ready ? { scale: 1, opacity: 1 } : undefined}
      transition={{ delay: 0.75 + i * 0.06, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * All four projects in one crowded composition, every piece a real screen: the kiosk's home screen, a route and
 * its QR hand-off; the flood-rerouting road graph; the parking dashboard and its Bluetooth controls; TrainSMART's
 * login, profile chart and a workout in progress. On load the pieces spread out from the centre; they sit at angles,
 * spill over the panel's edges and fan out a little more on hover. Links to Selected Work.
 */
function Collage({ ready }: { ready: boolean }) {
  const byId = (id: string) => projects.find(p => p.id === id)!
  const [kiosk, jeepney, parking, trainsmart] = [byId('wayfinding'), byId('jeepney'), byId('parking'), byId('trainsmart')]
  const piece = 'absolute transition-transform duration-700 ease-out-expo'
  return (
    <a href="#work" className="group block" aria-label={`Selected work: ${projects.length} projects. Go to the projects.`}>
      {/* The panel is only a backdrop: the screens crowd it and spill over its edges. */}
      <div className="relative aspect-[5/4] rounded-[8px] bg-panel">
        {/* Back layer */}
        <Spread i={0} ready={ready}>
          <Frame
            src={kiosk.shots[0].src}
            alt={kiosk.shots[0].alt}
            className={`${piece} -left-[9%] -top-[7%] w-[60%] -rotate-[6deg] group-hover:-translate-x-3 group-hover:-translate-y-2 group-hover:-rotate-[8deg]`}
          />
        </Spread>
        <Spread i={1} ready={ready}>
          <div className={`${piece} -right-[7%] -top-[9%] w-[40%] rotate-[7deg] group-hover:translate-x-3 group-hover:-translate-y-3 group-hover:rotate-[9deg]`}>
            <div className="overflow-hidden rounded-[8px] border border-line bg-sheet p-1.5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)]">
              <FadeImg src={asset(jeepney.shots[0].src)} alt={jeepney.shots[0].alt} className="aspect-square w-full rounded-[5px] object-cover" />
            </div>
          </div>
        </Spread>
        <Spread i={2} ready={ready}>
          <Card
            src="projects/hero-parking-ble.webp"
            alt="The parking dashboard's Bluetooth control panel: connect, open gate, close gate"
            className="-right-[8%] top-[24%] w-[19%] rotate-[11deg] group-hover:translate-x-3 group-hover:rotate-[13deg]"
          />
        </Spread>
        <Spread i={3} ready={ready}>
          <Card
            src={trainsmart.shots[0].src}
            alt={trainsmart.shots[0].alt}
            className="-bottom-[10%] -left-[6%] w-[16%] -rotate-[15deg] group-hover:-translate-x-3 group-hover:translate-y-2 group-hover:-rotate-[18deg]"
          />
        </Spread>
        {/* Middle layer: the kiosk with a walking route, and its QR hand-off dialog. */}
        <Spread i={4} ready={ready}>
          <Frame
            src="projects/wayfinding-route.webp"
            alt="The SLSU campus kiosk showing a 2-minute walking route to the Library"
            className={`${piece} left-[9%] top-[13%] w-[72%] -rotate-[2deg] group-hover:-translate-y-1.5 group-hover:-rotate-[3deg]`}
          />
        </Spread>
        <Spread i={5} ready={ready}>
          <Card
            src="projects/hero-kiosk-qr.webp"
            alt="The kiosk's QR dialog for taking the directions to the Library on a phone"
            className="-top-[6%] left-[53%] w-[18%] rotate-[5deg] group-hover:-translate-y-3 group-hover:rotate-[7deg]"
          />
        </Spread>
        {/* Front layer */}
        <Spread i={6} ready={ready}>
          <Frame
            src={parking.shots[0].src}
            alt={parking.shots[0].alt}
            className={`${piece} -bottom-[9%] -right-[7%] w-[52%] rotate-[4deg] group-hover:translate-x-3 group-hover:translate-y-3 group-hover:rotate-[5deg]`}
          />
        </Spread>
        <Spread i={7} ready={ready}>
          <Card
            src="projects/hero-trainsmart-profile.webp"
            alt="TrainSMART's profile: 26 workouts and a chart of workouts per week"
            className="-bottom-[6%] left-[7%] w-[16%] -rotate-[6deg] group-hover:-translate-x-1 group-hover:translate-y-2 group-hover:-rotate-[8deg]"
          />
        </Spread>
        <Spread i={8} ready={ready}>
          <Card
            src="projects/hero-trainsmart-workout.webp"
            alt="TrainSMART with a Legs workout in progress: the timer running and sets for barbell squats"
            className="-bottom-[12%] left-[21%] w-[16%] rotate-[4deg] group-hover:translate-y-3 group-hover:rotate-[6deg]"
          />
        </Spread>
      </div>
      <div className="mt-14 flex items-end justify-between gap-6 px-1">
        <p className="eyebrow"><span aria-hidden="true" className="mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" />Selected work · {projects.length} projects</p>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-accent-text">
          See all <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  )
}

/** True once the loading screen in index.html has finished, so the entrance plays where people can see it. */
function useAppReady() {
  const [ready, setReady] = useState(() => typeof window === 'undefined' || Boolean((window as { __appReady?: boolean }).__appReady))
  useEffect(() => {
    if (ready) return
    const go = () => setReady(true)
    window.addEventListener('app:ready', go)
    const fallback = setTimeout(go, 7000)
    return () => { window.removeEventListener('app:ready', go); clearTimeout(fallback) }
  }, [ready])
  return ready
}

/** Fades and lifts one part of the hero in, `at` seconds after the loading screen clears. */
function In({ at, ready, y = 14, className = '', children }: { at: number; ready: boolean; y?: number; className?: string; children: React.ReactNode }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: at, ease }}>
      {children}
    </motion.div>
  )
}

/** The name on two big lines with the pitch below it; a collage of all four projects beside it. */
export function Hero() {
  const ready = useAppReady()
  const still = useReducedMotion()
  const cut = profile.name.lastIndexOf(' ')
  const [first, last] = [profile.name.slice(0, cut), profile.name.slice(cut + 1)]
  const line = (text: string, at: number) => (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span className="block" initial={{ y: '105%' }} animate={ready ? { y: 0 } : undefined} transition={{ duration: 0.9, delay: at, ease }}>{text}</motion.span>
    </span>
  )

  return (
    <section aria-labelledby="hero-title" className="grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-16 lg:pb-20">
      <div className="lg:col-span-6">
        <div className="flex items-center gap-4">
          <motion.img
            src={asset(profile.photo)} alt={profile.name} width={64} height={64}
            className="size-16 rounded-full object-cover object-top ring-4 ring-panel"
            initial={{ opacity: 0, scale: 0.85 }} animate={ready ? { opacity: 1, scale: 1 } : undefined} transition={{ duration: 0.6, ease }}
          />
          {/* The chat bubble: the photo says hello. */}
          <motion.p
            className="relative rounded-[5px] bg-ink px-3 py-1.5 text-[13px] font-medium text-sheet"
            style={{ transformOrigin: 'left center' }}
            initial={{ opacity: 0, scale: 0.6, x: -6 }} animate={ready ? { opacity: 1, scale: 1, x: 0 } : undefined}
            transition={{ type: 'spring', stiffness: 420, damping: 22, delay: 0.2 }}
          >
            <span aria-hidden="true" className="absolute -left-[4px] top-1/2 size-2.5 -translate-y-1/2 rotate-45 rounded-[1px] bg-ink" />
            <span className="relative">Hello, it’s me</span>
          </motion.p>
        </div>

        {/* Name first in the markup (so it reads "Jed B. Padro Computer Engineering Student"), title shown on top. */}
        <h1 id="hero-title" className="mt-8 flex flex-col-reverse">
          <span className="mt-4 block text-[64px] font-black uppercase leading-[0.9] tracking-[-0.035em] sm:text-[88px] xl:text-[100px]">
            {line(first, 0.45)}{' '}
            {line(last, 0.55)}
          </span>{' '}
          <motion.span
            className="spaced block text-[13px] font-medium uppercase tracking-[0.3em] text-ink sm:text-[14px] sm:tracking-[0.34em]"
            initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 0.7, delay: 0.35, ease }}
          >{profile.title}</motion.span>
        </h1>

        <In at={0.8} ready={ready}>
          <p className="mt-7 max-w-[46ch] text-[17px] leading-relaxed">
            I build software for the web, IoT devices and the desktop. I’ve interned as a web developer and I’m now
            working on my undergraduate thesis.
          </p>
        </In>

        <In at={0.95} ready={ready}>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-muted">
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" aria-hidden="true" />{profile.location}</span>
            <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-accent" />{profile.availability}</span>
          </p>
        </In>

        <div className="mt-8 flex flex-wrap gap-3">
          {/* "Let's talk" pops in and sends out one ripple. */}
          <motion.span
            className="relative inline-flex"
            initial={{ opacity: 0, scale: 0.4 }} animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 1.1 }}
          >
            {!still && ready && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-accent"
                initial={{ opacity: 0.35, scale: 1 }}
                animate={{ opacity: 0, scale: 1.9 }}
                transition={{ duration: 1.4, delay: 1.35, ease: 'easeOut' }}
              />
            )}
            <a href={`mailto:${profile.email}`} className="relative inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-on-accent shadow-[0_10px_24px_-10px_var(--accent)] transition-[filter,transform] hover:brightness-110 active:scale-[.97]">
              Let’s talk <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </motion.span>
          <motion.span
            className="inline-flex"
            initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, delay: 1.2, ease }}
          >
            <a href={resumeHref} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] font-medium text-ink transition-[background-color,transform] hover:bg-panel active:scale-[.97]">
              <FileText className="size-4" aria-hidden="true" /> Résumé
            </a>
          </motion.span>
          <motion.span
            className="inline-flex gap-3"
            initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, delay: 1.3, ease }}
          >
            {[{ href: profile.github, label: 'GitHub', Icon: GitHubIcon }, { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedInIcon }].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} title={label} className="grid size-12 place-items-center rounded-full border border-line-strong text-ink transition-[background-color,color,transform] hover:bg-panel hover:text-accent active:scale-[.97]">
                <Icon className="size-5" />
              </a>
            ))}
          </motion.span>
        </div>
      </div>

      {/* Hidden on phones: the project slides follow right after. */}
      <In at={0.6} ready={ready} y={24} className="hidden sm:block lg:col-span-6">
        <Collage ready={ready} />
      </In>
    </section>
  )
}
