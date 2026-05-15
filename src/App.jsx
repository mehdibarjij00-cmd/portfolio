import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const [mousePos, setMousePos] = useState({ x: -200, y: -200 })

  useEffect(() => {
    const handleMove = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <>
      {/* Cursor follower */}
      <div
        className="cursor-blob hidden md:block"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, rgba(255,107,107,0.2) 50%, transparent 70%)',
          transform: `translate(${mousePos.x - 150}px, ${mousePos.y - 150}px)`,
        }}
      />

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric via-coral to-amber origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Decorative floating shapes (subtle animation on white background) */}
      <div className="fixed inset-0 pointer-events-none -z-[1] overflow-hidden">
        <div className="float-shape absolute top-[15%] left-[8%] w-3 h-3 rounded-full bg-electric/30" />
        <div className="float-shape absolute top-[35%] right-[12%] w-2 h-2 rounded-full bg-coral/40" style={{ animationDelay: '3s' }} />
        <div className="float-shape absolute top-[60%] left-[15%] w-4 h-4 rounded-sm bg-amber/30 rotate-45" style={{ animationDelay: '6s' }} />
        <div className="float-shape absolute top-[80%] right-[20%] w-2 h-2 rounded-full bg-cyan/40" style={{ animationDelay: '9s' }} />
        <div className="float-shape absolute top-[25%] right-[35%] w-1.5 h-1.5 rounded-full bg-electric/50" style={{ animationDelay: '12s' }} />
      </div>

      <Nav />

      <main className="noise">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  )
}
