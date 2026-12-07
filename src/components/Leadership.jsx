import { LuCheck } from 'react-icons/lu'
import { leadershipDuties, leadershipProcess } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function Leadership() {
  return (
    <section id="leadership" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="card overflow-hidden p-8 sm:p-12 lg:p-16">
          <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-brand-600/15 blur-[110px]" />
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative grid grid-cols-1 *:min-w-0 gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Leadership"
                title={
                  <>
                    Leading people,
                    <br />
                    <em>delivering results.</em>
                  </>
                }
                description="Along with development, I manage a team of developers: who works on what, how it's progressing, and whether it meets the bar before it reaches the client."
              />

              <Reveal delay={120}>
                <ul className="mt-10 space-y-4">
                  {leadershipDuties.map((duty) => (
                    <li key={duty} className="flex gap-3.5 text-[15px] leading-relaxed text-slate-300">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                        <LuCheck className="text-sm" />
                      </span>
                      {duty}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">How I run delivery</p>
              </Reveal>
              <ol className="relative mt-6">
                <span aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-linear-to-b from-brand-400/60 via-white/10 to-brand-400/0" />
                {leadershipProcess.map(({ icon: Icon, title, text }, index) => (
                  <Reveal as="li" key={title} delay={index * 90} className="group relative flex gap-5 py-3.5">
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink-800 text-lg text-brand-300 transition-colors duration-300 group-hover:border-brand-400/40 group-hover:bg-brand-500/15">
                      <Icon />
                    </span>
                    <div className="rounded-2xl border border-transparent px-1 pt-1 transition-colors duration-300">
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-brand-400">0{index + 1}</span>
                        <span className="text-lg font-semibold text-white">{title}</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Leadership
