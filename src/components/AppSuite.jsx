import { useEffect, useState } from 'react'
import { LuBell, LuHouse, LuMessagesSquare, LuUser } from 'react-icons/lu'
import { SiFlutter } from 'react-icons/si'
import { schoolAppStack, schoolApps } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const ROTATE_MS = 6000

function PhoneScreen({ app }) {
  const { icon: RoleIcon, features, screen } = app
  return (
    <div key={app.id} className="flex h-full animate-screen-in flex-col px-5 pt-12 pb-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-wide text-slate-500">Good morning</p>
          <p className="text-[15px] font-semibold text-white">{app.label} App</p>
        </div>
        <span className="grid size-9 place-items-center rounded-full bg-brand-500/20 text-brand-200">
          <RoleIcon />
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 p-4 shadow-lg shadow-brand-700/30">
        <p className="text-[10px] font-medium text-white/75">{screen.highlight.label}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight text-white">{screen.highlight.value}</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-3/4 rounded-full bg-white/80" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {features.slice(0, 4).map(({ icon: Icon, short }) => (
          <div key={short} className="rounded-xl border border-white/6 bg-white/4 p-3">
            <Icon className="text-base text-brand-300" />
            <p className="mt-2 text-[11px] font-medium text-slate-200">{short}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Up next</p>
      <ul className="mt-2 space-y-1.5">
        {screen.list.map((item) => (
          <li key={item} className="flex items-center gap-2 rounded-lg bg-white/3 px-2.5 py-2 text-[10.5px] text-slate-300">
            <span className="size-1.5 shrink-0 rounded-full bg-brand-400" />
            <span className="truncate">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-around rounded-2xl border border-white/6 bg-white/4 py-2.5 text-slate-500">
        <LuHouse className="text-brand-300" />
        <LuBell />
        <LuMessagesSquare />
        <LuUser />
      </div>
    </div>
  )
}

function AppSuite() {
  const [activeIndex, setActiveIndex] = useState(0)
  // Cycle through the apps until the visitor picks one (never when reduced motion is requested).
  const [autoPlay, setAutoPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const active = schoolApps[activeIndex]

  useEffect(() => {
    if (!autoPlay) return undefined
    const timer = setTimeout(() => setActiveIndex((i) => (i + 1) % schoolApps.length), ROTATE_MS)
    return () => clearTimeout(timer)
  }, [autoPlay, activeIndex])

  const select = (index) => {
    setAutoPlay(false)
    setActiveIndex(index)
  }

  const onTabKey = (event) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (activeIndex + step + schoolApps.length) % schoolApps.length
    select(next)
    document.getElementById(`app-tab-${schoolApps[next].id}`)?.focus()
  }

  return (
    <section id="apps" className="relative overflow-hidden py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          align="center"
          eyebrow="Featured · Flutter"
          title={
            <>
              One platform. <em>Four apps</em>
              <br className="hidden sm:block" /> for modern schools.
            </>
          }
          description="A connected suite of Flutter apps for students, parents, teachers and administrators. Each role gets an app built around what it actually does every day, all developed with Claude."
        />

        <Reveal delay={100} className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="School apps"
            onKeyDown={onTabKey}
            className="inline-grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/3 p-1.5 sm:grid-cols-4 sm:rounded-full"
          >
            {schoolApps.map((app, index) => {
              const selected = index === activeIndex
              const Icon = app.icon
              return (
                <button
                  key={app.id}
                  id={`app-tab-${app.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="app-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  className={`relative flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors duration-300 sm:rounded-full ${
                    selected ? 'bg-white text-ink-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="text-base" />
                  {app.label}
                  {selected && autoPlay && (
                    <span
                      key={`progress-${app.id}`}
                      aria-hidden
                      style={{ '--progress-duration': `${ROTATE_MS}ms` }}
                      className="absolute inset-x-3 bottom-0.5 h-0.5 origin-left animate-progress rounded-full bg-brand-500"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <Reveal
            id="app-panel"
            role="tabpanel"
            aria-labelledby={`app-tab-${active.id}`}
            className="order-2 lg:order-1"
          >
            <div key={active.id} className="animate-screen-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-200">
                <SiFlutter /> {active.label} App
              </span>
              <h3 className="mt-5 text-3xl leading-tight font-semibold sm:text-4xl">{active.tagline}</h3>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {active.features.map(({ icon: Icon, text }) => (
                  <li key={text} className="card flex items-center gap-3.5 rounded-2xl px-4 py-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-500/12 text-brand-300">
                      <Icon />
                    </span>
                    <span className="text-sm text-slate-200">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Stack</span>
              {schoolAppStack.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <div aria-hidden className="absolute -inset-10 rounded-full bg-brand-500/25 blur-[90px]" />
              <div className="relative w-[270px] rounded-[3rem] border border-white/15 bg-linear-to-b from-ink-700 to-ink-900 p-2.5 shadow-[0_50px_120px_-30px_rgb(31_134_245/0.55)] sm:w-[300px]">
                <div className="relative aspect-[9/19] overflow-hidden rounded-[2.5rem] bg-ink-950">
                  <div aria-hidden className="absolute top-2.5 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
                  <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-brand-600/20 to-transparent" />
                  <div className="relative h-full" aria-hidden>
                    <PhoneScreen app={active} />
                  </div>
                </div>
              </div>
              <p className="mt-6 text-center text-xs text-slate-500">Illustrative preview of the {active.label.toLowerCase()} experience</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default AppSuite
