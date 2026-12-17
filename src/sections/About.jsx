import { motion } from 'framer-motion'
import { profile, languages } from '../data'

const marqueeText = ['WINDOWS', '★', 'LINUX', '★', 'SUPPORT IT', '★', 'INFRASTRUCTURE', '★', 'DÉVELOPPEMENT WEB', '★']

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Marquee top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden border-y-2 border-ink py-4 bg-ink text-cream">
        <div className="flex marquee-track whitespace-nowrap">
          {[...marqueeText, ...marqueeText, ...marqueeText, ...marqueeText].map((t, i) => (
            <span key={i} className="font-display font-bold text-2xl md:text-4xl px-6 tracking-tight">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="md:col-span-3"
          >
            <div className="sticky top-32">
              <div className="text-xs font-mono text-electric mb-2 tracking-widest">[ 01 / À PROPOS ]</div>
              <h2 className="font-display font-bold text-4xl md:text-5xl leading-none">
                Qui suis-<br />je<span className="text-coral">?</span>
              </h2>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-9 space-y-8"
          >
            <p className="text-2xl md:text-3xl font-display leading-tight">
              Je suis <span className="text-gradient font-bold">Elmehdi</span>, administrateur système et développeur web basé à Orléans. {profile.bio}
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-white border-2 border-ink/10 hover:border-electric transition-colors group">
                <div className="text-4xl font-display font-bold text-gradient">2022</div>
                <div className="text-sm text-ink/60 mt-1">Début en entreprise</div>
              </div>
              <div className="p-5 rounded-2xl bg-white border-2 border-ink/10 hover:border-coral transition-colors group">
                <div className="text-4xl font-display font-bold text-coral">4</div>
                <div className="text-sm text-ink/60 mt-1">Entreprises</div>
              </div>
              <div className="p-5 rounded-2xl bg-white border-2 border-ink/10 hover:border-amber transition-colors group">
                <div className="text-4xl font-display font-bold text-amber">3</div>
                <div className="text-sm text-ink/60 mt-1">Langues parlées</div>
              </div>
            </div>

            {/* Langues */}
            <div className="pt-4">
              <div className="text-xs font-mono text-ink/50 mb-4 tracking-widest">— LANGUES</div>
              <div className="space-y-3">
                {languages.map((lang, i) => (
                  <motion.div
                    key={lang.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="font-display font-semibold text-lg">{lang.name}</span>
                      <span className="text-xs font-mono text-ink/50">{lang.level}</span>
                    </div>
                    <div className="h-2 bg-ink/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-electric via-coral to-amber rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
