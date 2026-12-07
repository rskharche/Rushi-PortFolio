import { useEffect, useState } from 'react'
import { LuDownload, LuMenu, LuX } from 'react-icons/lu'
import { assets, navItems, profile } from '../data/portfolio'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = ''
      for (const item of navItems) {
        const section = document.getElementById(item.id)
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = item.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ${
          scrolled || open
            ? 'border-white/10 bg-ink-900/75 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
        aria-label="Primary"
      >
        <a href="#home" className="flex items-center gap-3 rounded-full py-1 pr-3 pl-2" onClick={() => setOpen(false)}>
          <img src={assets.logoMark} alt="" className="h-7 w-auto" />
          <span className="hidden text-sm leading-tight sm:block">
            <span className="block font-semibold text-white">{profile.name}</span>
            <span className="block text-[11px] text-slate-400">{profile.role}</span>
          </span>
          <span className="sr-only">{profile.name}, back to top</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === item.id ? 'bg-white/8 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={assets.resume}
            download={profile.resumeFileName}
            className="hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-brand-200 sm:inline-flex"
          >
            Resume
            <LuDownload className="text-base" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/4 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <LuX className="text-lg" /> : <LuMenu className="text-lg" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900/90 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          open ? 'max-h-[32rem] opacity-100' : 'pointer-events-none max-h-0 border-transparent opacity-0'
        }`}
      >
        <ul className="grid gap-1 p-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                  active === item.id ? 'bg-white/8 text-white' : 'text-slate-300'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={assets.resume}
              download={profile.resumeFileName}
              className="btn-primary w-full"
              onClick={() => setOpen(false)}
            >
              Download resume
              <LuDownload />
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
