import { LuArrowUp, LuGithub, LuLinkedin, LuMail } from 'react-icons/lu'
import { assets, navItems, profile } from '../data/portfolio'

const socials = [
  { icon: LuMail, label: 'Email', href: `mailto:${profile.email}` },
  { icon: LuGithub, label: 'GitHub', href: profile.github },
  profile.linkedin && { icon: LuLinkedin, label: 'LinkedIn', href: profile.linkedin },
].filter(Boolean)

function Footer() {
  return (
    <footer className="relative border-t border-white/6">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <img src={assets.logoLight} alt="RSKharche: Ideas, Solutions, Impact" className="h-20 w-auto" loading="lazy" />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              {profile.role} building web and mobile products, and the teams that ship them.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm text-slate-400 transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">Connect</p>
            <ul className="mt-4 flex gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/3 text-lg text-slate-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/6 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-white/10">
              <LuArrowUp />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
