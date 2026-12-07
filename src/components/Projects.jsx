import { LuArrowUpRight } from 'react-icons/lu'
import { moreProjects, projects } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import Spotlight from './ui/Spotlight'

function BrowserFrame({ project }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-2 border-b border-white/7 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400">
          {project.domain}
        </span>
      </div>
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} website`}
          loading="lazy"
          className="aspect-[1897/910] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

function Cover({ project }) {
  const Icon = project.icon
  return (
    <div className={`relative h-44 overflow-hidden rounded-2xl border border-white/6 bg-linear-to-br ${project.tone}`}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
      />
      <Icon aria-hidden className="absolute -right-4 -bottom-6 text-[9rem] text-white/7 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
      <span className="absolute top-5 left-5 grid size-12 place-items-center rounded-xl border border-white/15 bg-white/10 text-xl text-white backdrop-blur">
        <Icon />
      </span>
      <span className="absolute bottom-5 left-5 font-mono text-[11px] text-white/60">{project.domain}</span>
    </div>
  )
}

function ProjectLink({ project }) {
  if (!project.url) {
    return <span className="text-sm font-medium text-slate-500">Private client project</span>
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
      Visit live site
      <LuArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  )
}

function Card({ project, className, children }) {
  const linkProps = project.url ? { as: 'a', href: project.url, target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Spotlight
      {...linkProps}
      className={`group block h-full overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/15 ${className}`}
    >
      {children}
    </Spotlight>
  )
}

function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Products my team and I
                <br />
                <em>have shipped.</em>
              </>
            }
          />
          <Reveal delay={100} className="max-w-sm text-slate-400 lg:pb-2">
            Web platforms, ERPs and business sites built for real clients, from first requirement to launch.
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <Card project={featured} className="p-4 sm:p-6">
            <div className="grid grid-cols-1 *:min-w-0 items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
              <BrowserFrame project={featured} />
              <div className="px-2 pb-4 lg:px-0 lg:pr-6 lg:pb-0">
                <span className="eyebrow">{featured.category}</span>
                <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">{featured.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-400">{featured.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ProjectLink project={featured} />
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((project, index) => (
            <Reveal key={project.title} delay={index * 90}>
              <Card project={project} className="flex flex-col p-4">
                <Cover project={project} />
                <div className="flex flex-1 flex-col px-2 pt-6 pb-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-brand-300 uppercase">{project.category}</span>
                  <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <ProjectLink project={project} />
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-2 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Also delivered</span>
          {moreProjects.map((name) => (
            <span key={name} className="chip">
              {name}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default Projects
