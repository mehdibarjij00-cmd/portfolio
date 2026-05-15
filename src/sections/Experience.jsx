import { motion } from 'framer-motion'
import { experiences } from '../data'
import { Briefcase } from 'lucide-react'

const tagColors = {
  'IT-BIO': 'bg-lime text-ink',
  'Support': 'bg-cyan/20 text-cyan',
  'Dev': 'bg-electric/20 text-electric',
  'SysAdmin': 'bg-amber/20 text-amber',
  'IT': 'bg-coral/20 text-coral',
  'CDI': 'bg-ink text-cream',
  'Stage': 'bg-ink/10 text-ink/70',
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 max-w-2xl"
        >
          <div className="text-xs font-mono text-electric mb-2 tracking-widest">[ 03 / PARCOURS ]</div>
          <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
            Mon <span className="text-gradient-cool">parcours</span>
            <br />professionnel.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-electric via-coral to-amber md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-12 items-center ${i % 2 === 0 ? '' : 'md:[direction:rtl]'}`}
              >
                {/* Point sur la timeline */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cream border-4 border-ink z-10 [direction:ltr]" />

                {/* Card */}
                <div className={`pl-12 md:pl-0 [direction:ltr] ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="inline-block bg-white border-2 border-ink/10 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:border-electric/30 transition-all w-full md:w-auto md:max-w-md"
                  >
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-3 ${tagColors[exp.tag] || 'bg-ink/10 text-ink'}`}>
                      {exp.tag}
                    </div>
                    <div className="font-mono text-xs text-ink/50 mb-2">{exp.period}</div>
                    <h3 className="font-display font-bold text-xl md:text-2xl mb-1 leading-tight">
                      {exp.company}
                    </h3>
                    <div className="font-medium text-electric mb-3 text-sm">{exp.role}</div>
                    <p className="text-sm text-ink/70 leading-relaxed">{exp.detail}</p>
                  </motion.div>
                </div>

                {/* Côté vide */}
                <div className="hidden md:block [direction:ltr]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
