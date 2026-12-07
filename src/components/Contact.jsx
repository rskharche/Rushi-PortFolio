import { useState } from 'react'
import { LuArrowUpRight, LuCheck, LuCopy, LuGithub, LuLinkedin, LuMail, LuMapPin, LuPhone, LuSend } from 'react-icons/lu'
import { profile } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const channels = [
  { icon: LuMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: LuPhone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: LuMapPin, label: 'Location', value: profile.location },
  { icon: LuGithub, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
  profile.linkedin && {
    icon: LuLinkedin,
    label: 'LinkedIn',
    value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
    href: profile.linkedin,
  },
].filter(Boolean)

function Contact() {
  const [copied, setCopied] = useState(false)
  const [opened, setOpened] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const subject = data.get('subject').trim() || `Hello from ${name}`
    const body = `${data.get('message').trim()}\n\n${name}\n${email}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[140px]" />

      <div className="relative mx-auto grid grid-cols-1 *:min-w-0 max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Let&apos;s build something
                <br />
                <em>worth shipping.</em>
              </>
            }
            description="Have a project in mind, a role to discuss, or a team that needs a hands-on lead? I'd like to hear about it."
          />

          <Reveal delay={100} className="mt-10 space-y-3">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-lg text-brand-300">
                    <Icon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">{label}</span>
                    <span className="block truncate text-[15px] font-medium text-slate-200">{value}</span>
                  </span>
                </>
              )
              const base = 'card flex items-center gap-4 rounded-2xl p-3.5 pr-5'
              if (label === 'Email') {
                return (
                  <div key={label} className={base}>
                    <a href={href} className="flex min-w-0 flex-1 items-center gap-4">
                      {content}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-2 text-xs sm:px-3 sm:py-1.5 font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                      aria-label="Copy email address"
                    >
                      {copied ? <LuCheck className="text-emerald-400" /> : <LuCopy />}
                      <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )
              }
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`${base} group transition hover:border-white/15`}
                >
                  {content}
                  <LuArrowUpRight className="text-slate-500 transition group-hover:text-white" />
                </a>
              ) : (
                <div key={label} className={base}>
                  {content}
                </div>
              )
            })}
          </Reveal>
        </div>

        <Reveal delay={150}>
          <form onSubmit={handleSubmit} className="card p-6 sm:p-9">
            <h3 className="text-xl font-semibold">Send a message</h3>
            <p className="mt-1.5 text-sm text-slate-400">I usually reply within a day.</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-slate-400">Your name</span>
                <input name="name" required autoComplete="name" className="field" placeholder="Jane Doe" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium text-slate-400">Email</span>
                <input name="email" type="email" required autoComplete="email" className="field" placeholder="jane@company.com" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-medium text-slate-400">Subject</span>
              <input name="subject" className="field" placeholder="Project, role or collaboration" />
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs font-medium text-slate-400">Message</span>
              <textarea
                name="message"
                required
                rows={6}
                className="field resize-none"
                placeholder="Tell me a little about what you're working on…"
              />
            </label>

            <button type="submit" className="btn-primary mt-6 w-full">
              Send message
              <LuSend />
            </button>
            <p className="mt-4 text-center text-xs text-slate-500" aria-live="polite">
              {opened
                ? 'Your email app should open with the message ready to send.'
                : 'This opens your email app with the message filled in.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
