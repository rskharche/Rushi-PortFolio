import { expertise } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'

function Expertise() {
  return (
    <section id="expertise" className="relative py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 h-96 bg-brand-700/10 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              Hands-on engineering,
              <br />
              <em>led from the front.</em>
            </>
          }
          description="I write code every day, and I make sure the whole team ships. That covers four areas."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {expertise.map(({ icon: Icon, title, description, tags }, index) => (
            <Reveal key={title} delay={index * 90}>
              <Spotlight className="group h-full overflow-hidden p-8 transition-colors duration-500 hover:border-white/15 sm:p-10">
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl border border-brand-400/20 bg-linear-to-br from-brand-500/20 to-brand-700/5 text-2xl text-brand-300 transition-transform duration-500 group-hover:scale-105">
                    <Icon />
                  </span>
                  <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{description}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
