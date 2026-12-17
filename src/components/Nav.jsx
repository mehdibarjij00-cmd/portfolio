import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'

const links = [
  { id: 'hero', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'experience', label: 'Parcours' },
  { id: 'projects', label: 'Projets' },
  { id: 'education', label: 'Formation' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 80)
  })

  return (
    <motion.nav
      initial={{ x: '-50%', y: -100, opacity: 0 }}
      animate={{ x: '-50%', y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 md:top-6 left-1/2 z-50 w-[95%] max-w-3xl"
    >
      <div className={`glass rounded-full px-3 md:px-6 py-2.5 md:py-3 flex items-center justify-between transition-all duration-500 ${scrolled ? 'shadow-2xl shadow-electric/10' : ''}`}>
        <a href="#hero" className="font-display font-bold text-sm md:text-base tracking-tight pl-1 md:pl-2">
          <span className="text-gradient">EB.</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.slice(1).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs font-medium px-3 py-1.5 rounded-full hover:bg-ink/5 transition-colors text-ink/70 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="text-xs font-semibold bg-ink text-cream px-4 py-2 rounded-full hover:bg-electric transition-colors"
        >
          Hello →
        </a>
      </div>
    </motion.nav>
  )
}
