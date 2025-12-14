import Hero from '@/components/Hero'
import About from '@/components/About'
import Research from '@/components/Research'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Coursework from '@/components/Coursework'
import Projects from '@/components/Projects'
import CareerGoals from '@/components/CareerGoals'
import OutsideTech from '@/components/OutsideTech'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Research />
      <Experience />
      <Skills />
      <Coursework />
      <Projects />
      <CareerGoals />
      <OutsideTech />
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p className="text-gray-400">© 2024. Built with Next.js and Tailwind CSS.</p>
      </footer>
    </main>
  )
}

