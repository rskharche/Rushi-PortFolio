import { LuArrowUpRight, LuDownload } from 'react-icons/lu'
import { aboutFacts, assets, profile } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto grid grid-cols-1 *:min-w-0 max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About me"
            title={
              <>
                Engineer by craft,
                <br />
                <em>leader</em> by role.
              </>
            }
          />

          <Reveal delay={120} className="mt-10 grid gap-3 sm:grid-cols-2">
            {aboutFacts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-5">
                <Icon className="text-xl text-brand-300" />
                <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">{label}</p>
                <p className="mt-1.5 text-sm leading-snug font-medium text-slate-200">{value}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={100} className="space-y-6 text-base leading-[1.8] text-slate-400 sm:text-[17px] lg:pt-14">
          <p className="text-xl leading-relaxed font-medium text-slate-200 sm:text-2xl">
            I&apos;m a Senior Developer at {profile.company}, where I&apos;ve spent 4+ years building web
            applications and ERP systems for education, healthcare and service businesses.
          </p>
          <p>
            My work spans the full stack: React and Next.js on the front end, Node.js and REST APIs behind them,
            and SQL Server and MySQL underneath. I enjoy tracing problems across every layer, from the browser to
            the database, until I find the real root cause.
          </p>
          <p>
            Alongside development, <span className="text-slate-200">I now lead the team.</span> I break requirements
            into clear tasks, assign them to the right people, track progress, review code and clear blockers, so
            we deliver on time without cutting corners. I&apos;m also the team&apos;s point of contact for client
            demos, requirement discussions and feedback.
          </p>
          <p>
            We build with <span className="text-slate-200">Claude</span> across our React and Next.js projects, and
            I use it to develop Flutter apps as well, most recently a four-app suite for schools covering students,
            parents, teachers and administrators.
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            <a href={assets.resume} download={profile.resumeFileName} className="btn-primary">
              Download resume
              <LuDownload />
            </a>
            <a href="#experience" className="btn-ghost">
              See experience
              <LuArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
