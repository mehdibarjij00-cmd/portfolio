import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-coral mb-2 tracking-widest">[ 04 / PROJETS ]</div>
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
              Projets en
              <br />
              <span className="text-gradient">vedette.</span>
            </h2>
          </div>
          <div className="text-sm text-ink/60 max-w-xs md:text-right">
            Une sélection de projets en ligne.
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl p-8 overflow-hidden border-2 border-ink/10 hover:border-transparent transition-all shadow-sm hover:shadow-2xl"
            >
              {/* Gradient hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 transition-colors duration-500 group-hover:text-white">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl">{project.emoji}</div>
                  <div className="w-10 h-10 rounded-full bg-ink/5 group-hover:bg-white/20 flex items-center justify-center transition-all group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <h3 className="font-display font-bold text-2xl md:text-3xl mb-3">
                  {project.name}
                </h3>

                <p className="text-ink/70 group-hover:text-white/90 mb-6 leading-relaxed transition-colors">
                  {project.description}
                </p>

                {project.note && (
                  <p className="text-sm text-ink/60 group-hover:text-white/90 mb-6 -mt-2 transition-colors">
                    {project.note}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-ink/5 group-hover:bg-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={14} />
                  <span className="truncate">{project.url.replace('https://', '')}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
