import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Work from './components/Work'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import type { SkillId } from './data/types'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

export default function App() {
  const [activeSkill, setActiveSkill] = useState<SkillId | null>(null)
  const [openProject, setOpenProject] = useState<string | null>(null)

  const exploreSkill = (id: SkillId) => {
    setActiveSkill((prev) => (prev === id ? null : id))
    scrollToId('work')
  }

  const clearSkill = () => setActiveSkill(null)

  const toggleProject = (id: string) => {
    setOpenProject((prev) => (prev === id ? null : id))
  }

  const showCaseStudy = (id: string) => {
    setOpenProject(id)
    scrollToId(id)
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Capabilities activeSkill={activeSkill} onExplore={exploreSkill} />
        <Work
          activeSkill={activeSkill}
          onClearSkill={clearSkill}
          onSelectSkill={exploreSkill}
          openProject={openProject}
          onToggleProject={toggleProject}
        />
        <Experience onShowProject={showCaseStudy} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
