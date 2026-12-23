import { MotionConfig } from 'motion/react'
import { stages } from './data'
import { useSmoothScroll, useActiveSection } from './lib/scroll'
import { Nav, StageRail } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Stack } from './components/Stack'
import { Projects } from './components/Projects'
import { Process } from './components/Process'
import { Contact } from './components/Contact'
import { Starfield } from './components/Starfield'

const ids = stages.map((s) => s.id)

export default function App() {
  useSmoothScroll()
  const active = useActiveSection(ids)

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top-sentinel" aria-hidden="true" />
      <Starfield />
      <Nav active={active} />
      <StageRail active={active} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Stack />
        <Projects />
        <Process />
        <Contact />
      </main>
    </MotionConfig>
  )
}
