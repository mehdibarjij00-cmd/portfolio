import { motion } from 'framer-motion'
import { skills } from '../data'

const categoryLabels = {
  web: 'Développement Web',
  data: 'Bases de données',
  infra: 'Infrastructure',
  tools: 'Outils & Méthodes',
}

const colorMap = {
  electric: 'bg-electric text-white',
  coral: 'bg-coral text-white',
  cyan: 'bg-cyan text-white',
  amber: 'bg-amber text-white',
  lime: 'bg-lime text-ink',
}

export default function Skills() {
  const grouped = skills.reduce((acc, s) => {
    acc[s.category] = acc[s.category] || []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-ink text-cream overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric rounded-full filter blur-[150px] opacity-20" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-coral rounded-full filter blur-[150px] opacity-20" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 max-w-2xl"
        >
          <div className="text-xs font-mono text-coral mb-2 tracking-widest">[ 02 / COMPÉTENCES ]</div>
          <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
            Stack &<br />
            <span className="text-gradient">savoir-faire.</span>
          </h2>
          <p className="mt-6 text-lg text-cream/60">
            Un éventail de technologies maîtrisées à travers années d'expérience terrain — du dev au sysadmin.
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(grouped).map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            >
              <div className="flex items-baseline gap-4 mb-5">
                <span className="font-mono text-xs text-cream/40">0{catIdx + 1}.</span>
                <h3 className="font-display font-semibold text-2xl md:text-3xl">
                  {categoryLabels[category]}
                </h3>
                <div className="flex-1 h-px bg-cream/10 ml-4" />
              </div>

              <div className="flex flex-wrap gap-3">
                {items.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6, scale: 1.05 }}
                    className={`px-5 py-3 rounded-2xl font-medium text-sm cursor-default ${colorMap[skill.color]} shadow-lg hover:shadow-xl transition-shadow`}
                  >
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
