import { motion } from 'framer-motion'
import { ArrowDown, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-24 pb-12"
    >
      {/* Animated blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-electric rounded-full filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-coral rounded-full filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-amber rounded-full filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '8s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-8 md:gap-12 items-center">
        {/* Texte */}
        <div className="md:col-span-3 order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
            <span className="text-xs font-mono font-medium">Disponible pour de nouveaux projets</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold leading-[0.95] tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Elmehdi
            <br />
            <span className="text-gradient">Barjij.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 text-lg md:text-xl text-ink/70 max-w-xl leading-relaxed"
          >
            <span className="font-semibold text-ink">Développeur IT</span> & <span className="font-semibold text-ink">Administrateur Système</span>. Je construis des solutions robustes — du serveur Linux à l'interface React.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative overflow-hidden bg-ink text-cream px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all"
            >
              <span className="relative z-10">Voir mes projets</span>
              <Sparkles size={16} className="relative z-10" />
              <span className="absolute inset-0 bg-gradient-to-r from-electric to-coral opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-medium text-sm border-2 border-ink/15 hover:border-ink transition-colors"
            >
              Me contacter
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-10 flex items-center gap-6 text-sm text-ink/60"
          >
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-ink/20" />
            <span className="font-mono text-xs hidden sm:inline">EN · FR · AR</span>
          </motion.div>
        </div>

        {/* Photo / Avatar visuel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-2 order-1 md:order-2 flex justify-center"
        >
          <div className="relative">
            {/* Cercle décoratif rotatif */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-8 rounded-full border-2 border-dashed border-ink/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-16 rounded-full border border-electric/30"
            />

            {/* Avatar avec gradient */}
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden bg-gradient-to-br from-electric via-coral to-amber p-1 shadow-2xl shadow-electric/30">
              <div className="w-full h-full rounded-full bg-cream flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-electric/20 via-coral/20 to-amber/20 flex items-center justify-center font-display font-bold text-7xl md:text-8xl text-gradient">
                  EB
                </div>
              </div>
            </div>

            {/* Badges flottants */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 glass rounded-2xl px-3 py-2 shadow-xl"
            >
              <div className="text-xs font-mono font-bold">⚡ React</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 -left-6 glass rounded-2xl px-3 py-2 shadow-xl"
            >
              <div className="text-xs font-mono font-bold">🐧 Linux</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute top-1/2 -right-10 glass rounded-2xl px-3 py-2 shadow-xl"
            >
              <div className="text-xs font-mono font-bold">☁️ DevOps</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink/40"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
