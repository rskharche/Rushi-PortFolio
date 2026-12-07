import { techMarquee } from '../data/portfolio'

function TechMarquee() {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const items = [...techMarquee, ...techMarquee]

  return (
    <section aria-label="Technologies I work with" className="border-y border-white/6 bg-white/[0.015] py-7">
      <div className="fade-x group overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
          {items.map(({ name, icon: Icon }, index) => (
            <li
              key={`${name}-${index}`}
              aria-hidden={index >= techMarquee.length ? 'true' : undefined}
              className="flex items-center gap-3 text-slate-500 transition-colors duration-300 hover:text-white"
            >
              <Icon className="text-2xl" />
              <span className="text-sm font-medium whitespace-nowrap">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default TechMarquee
