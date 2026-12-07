import { LuArrowRight, LuUsers } from 'react-icons/lu'
import { SiClaude, SiFlutter, SiNextdotjs, SiNodedotjs, SiReact } from 'react-icons/si'
import { assets, heroStats, profile } from '../data/portfolio'
import Reveal from './ui/Reveal'

const dailyStack = [
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'Claude', icon: SiClaude },
]

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-48 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[140px]" />
        <div className="absolute top-56 -right-48 h-[30rem] w-[30rem] rounded-full bg-indigo-600/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid grid-cols-1 *:min-w-0 max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 py-1.5 pr-4 pl-2.5 text-xs font-medium text-slate-300 backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              {profile.role} · {profile.companyShort}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="heading mt-7 text-[2.6rem] leading-[1.04] font-semibold sm:text-6xl lg:text-[4.4rem]">
              Building software.
              <br />
              <em>Leading the team</em>
              <br />
              that ships it.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m {profile.firstName}, a Senior Developer with 4+ years of experience across web and mobile.
              I lead a development team at Abuzz Webtech, where I plan the work, delegate tasks and get projects
              delivered on time. I still build every day with React, Next.js, Node.js and Flutter, using{' '}
              <span className="text-slate-200">Claude</span> to move faster.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View my work
              <LuArrowRight />
            </a>
            <a href="#contact" className="btn-ghost">
              Let&apos;s talk
            </a>
          </Reveal>

          <Reveal delay={320} className="mt-12 flex items-center gap-5">
            <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Daily stack</span>
            <span className="h-px w-8 bg-white/10" />
            <ul className="flex items-center gap-4">
              {dailyStack.map(({ name, icon: Icon }) => (
                <li key={name} title={name} className="text-xl text-slate-400 transition hover:text-white">
                  <Icon aria-label={name} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-[25rem]">
          <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-linear-to-br from-brand-500/30 via-transparent to-indigo-500/25 blur-3xl" />

          <div className="relative rounded-[2rem] bg-linear-to-b from-white/25 via-white/6 to-white/0 p-px">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-ink-900">
              <img
                src={assets.profileImg}
                alt={`Portrait of ${profile.name}`}
                className="aspect-[4/5] w-full object-cover object-[50%_25%]"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink-950 via-ink-950/60 to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-lg font-semibold text-white">{profile.name}</p>
                <p className="text-sm text-slate-300">{profile.role}</p>
              </div>
            </div>
          </div>

          <div className="absolute top-8 -left-4 animate-float rounded-2xl border border-white/10 bg-ink-900/80 p-3.5 pr-5 shadow-2xl backdrop-blur-xl sm:-left-12">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-500/15 text-lg text-brand-300">
                <LuUsers />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Team Lead</p>
                <p className="text-xs text-slate-400">Plan · Delegate · Deliver</p>
              </div>
            </div>
          </div>

          <div className="absolute top-[52%] -right-4 animate-float-slow rounded-2xl border border-white/10 bg-ink-900/80 p-3.5 pr-5 shadow-2xl backdrop-blur-xl [animation-delay:1.2s] sm:-right-10">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[#d97757]/15 text-lg text-[#e8a487]">
                <SiClaude />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Built with Claude</p>
                <p className="text-xs text-slate-400">React · Next.js · Flutter</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={150} className="relative mx-auto mt-20 max-w-6xl px-6">
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-white/7 bg-white/7 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4 bg-ink-950/90 px-7 py-6 sm:block">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{stat.value}</dd>
              <dd className="mt-1.5 text-sm text-slate-400">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}

export default Hero
