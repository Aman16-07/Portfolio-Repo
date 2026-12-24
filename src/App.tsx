import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import ClickSpark from '@/components/reactbits/ClickSpark'
import { DribbleProgress } from '@/components/basketball/DribbleProgress'
import { ShotOverlay } from '@/components/basketball/ShotOverlay'
import { Header } from '@/components/Header'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'
import { startSmoothScroll } from '@/lib/scroll'

function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor={['#f26a1b', '#f5b83d', '#f3ecdf']} sparkCount={10} sparkRadius={28} sparkSize={11} duration={520} shape="line">
        <Header />
        <main className="overflow-x-clip">
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <ShotOverlay />
        <DribbleProgress />
        <div className="grain" aria-hidden="true" />
      </ClickSpark>
    </MotionConfig>
  )
}

export default App
