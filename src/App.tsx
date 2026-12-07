import { BackToTop } from './components/layout/BackToTop'
import { CustomCursor } from './components/layout/CustomCursor'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { SpaceBackground } from './components/three/SpaceBackground'
import { About } from './sections/About'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { SkillVortex } from './components/skills/SkillVortex'
import { labelPortal } from './lib/labelPortal'
import { Skills } from './sections/Skills'

function App() {
  return (
    <SmoothScroll>
      <SpaceBackground />
      <div className="grain" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_75%_80%_at_22%_42%,rgba(7,8,11,0.82),rgba(7,8,11,0.28)_58%,rgba(7,8,11,0.08)_100%)]" />
      <div className="relative z-[2]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-sand-400 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Skip to content
        </a>
        <div
          ref={(node) => {
            if (node) labelPortal.current = node
          }}
          className="pointer-events-none fixed inset-0 z-40"
        />
        <ScrollProgress />
        <Navbar />
        <SkillVortex />
        <CustomCursor />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Approach />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </SmoothScroll>
  )
}

export default App
