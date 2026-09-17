import Hero from '@/components/Hero'
import About from '@/components/About'
import Education from '@/components/Education'
import Research from '@/components/Research'
import Publications from '@/components/Publications'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Coursework from '@/components/Coursework'
import Projects from '@/components/Projects'
import CareerGoals from '@/components/CareerGoals'
import OutsideTech from '@/components/OutsideTech'
import Sidebar from '@/components/Sidebar'

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="site-shell">
        <header className="mb-8 sm:mb-10 text-center animate-fade-up">
          <h1 className="site-title text-2xl sm:text-4xl md:text-5xl animate-glow-pulse">
            DANNY
          </h1>
          <p className="mt-3 text-sm sm:text-lg text-mute tracking-wide">
            danny.dev<span className="animate-blink text-glow">_</span>
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1fr_240px] lg:gap-5 items-start">
          <div className="space-y-4 min-w-0">
            <Hero />
            <About />
            <Education />
            <Research />
            <Publications />
            <Experience />
            <Skills />
            <Coursework />
            <Projects />
            <CareerGoals />
            <OutsideTech />
          </div>
          <Sidebar />
        </div>

        <footer className="mt-8 text-center text-sm text-mute/70 border-t border-line pt-6">
          <p>© 2024–2026 Danny Nguyen · Built with Next.js</p>
        </footer>
      </div>
    </main>
  )
}
