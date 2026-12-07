import { skillGroups } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'

function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/4 h-96 bg-indigo-700/10 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          align="center"
          eyebrow="Skills & tools"
          title={
            <>
              The toolkit behind <em>the work.</em>
            </>
          }
          description="Across web, mobile, AI-assisted development and leading a team."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map(({ title, icon: Icon, items }, index) => (
            <Reveal
              key={title}
              delay={(index % 3) * 90}
              className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
            >
              <Spotlight className="h-full p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-lg text-brand-300">
                    <Icon />
                  </span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {items.map(({ name, icon: ItemIcon }) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/7 bg-white/3 px-3 py-2 text-sm text-slate-300 transition-colors duration-300 hover:border-white/20 hover:text-white"
                    >
                      {ItemIcon && <ItemIcon className="text-base text-slate-400" />}
                      {name}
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

export default Skills
