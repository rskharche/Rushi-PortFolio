import About from '../components/About'
import AppSuite from '../components/AppSuite'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import Expertise from '../components/Expertise'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Leadership from '../components/Leadership'
import Navbar from '../components/Navbar'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import TechMarquee from '../components/TechMarquee'

function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <TechMarquee />
        <About />
        <Expertise />
        <Leadership />
        <AppSuite />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
