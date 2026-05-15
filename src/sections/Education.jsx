import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data'

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 max-w-2xl"
        >
          <div className="text-xs font-mono text-amber mb-2 tracking-widest">[ 05 / FORMATION ]</div>
          <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
            Mon
            <br />
            <span className="text-gradient">éducation.</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 10 }}
              className="group relative grid md:grid-cols-12 gap-4 md:gap-8 items-center p-6 md:p-8 rounded-3xl bg-white border-2 border-ink/10 hover:border-electric transition-all shadow-sm hover:shadow-xl"
            >
              {/* Numéro / icône */}
              <div className="md:col-span-1 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-electric to-coral flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                  <GraduationCap size={20} />
                </div>
              </div>

              {/* Période */}
              <div className="md:col-span-3">
                <div className="font-mono text-xs text-ink/50 tracking-wider">
                  {edu.period}
                </div>
              </div>

              {/* Titre & école */}
              <div className="md:col-span-8">
                <h3 className="font-display font-bold text-lg md:text-xl leading-tight mb-1">
                  {edu.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/70">
                  <span className="font-medium">{edu.school}</span>
                  <div className="flex items-center gap-1 text-ink/50">
                    <MapPin size={12} />
                    <span className="text-xs">{edu.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
