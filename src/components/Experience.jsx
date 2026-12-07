import { LuBriefcase, LuGraduationCap } from 'react-icons/lu'
import { education, experience } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'

function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              From developer to
              <br />
              <em>team lead.</em>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 *:min-w-0 items-start gap-5 lg:grid-cols-[1.45fr_1fr]">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <Spotlight className="h-full p-7 sm:p-10">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-brand-400/20 bg-brand-500/10 text-xl text-brand-300">
                      <LuBriefcase />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold sm:text-2xl">{job.role}</h3>
                      <p className="mt-1 text-slate-400">{job.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                    <span className="font-mono text-xs text-slate-400">{job.period}</span>
                    {job.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-7 leading-relaxed text-slate-300">{job.summary}</p>

                <ul className="mt-7 space-y-3.5 border-t border-white/6 pt-7">
                  {job.highlights.map((point) => (
                    <li key={point} className="flex gap-3.5 text-[15px] leading-relaxed text-slate-400">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}

          <div className="flex flex-col gap-5">
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 90 + 90}>
                <Spotlight className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/4 text-lg text-slate-300">
                      <LuGraduationCap />
                    </span>
                    <span className="font-mono text-xs text-slate-500">{item.period}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{item.degree}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{item.school}</p>
                  {item.note && <span className="chip mt-5">{item.note}</span>}
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
