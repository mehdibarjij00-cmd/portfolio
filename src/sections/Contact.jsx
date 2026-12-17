import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowUpRight, Download, Linkedin, Github } from 'lucide-react'
import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-ink text-cream overflow-hidden">
      {/* Décorations */}
      <div className="absolute inset-0 grid-bg opacity-[0.03]" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-electric rounded-full filter blur-[150px] opacity-30" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-coral rounded-full filter blur-[150px] opacity-30" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-coral mb-4 tracking-widest">[ 06 / CONTACT ]</div>
          <h2 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight">
            Travaillons
            <br />
            <span className="text-gradient">ensemble.</span>
          </h2>
          <p className="mt-8 text-lg md:text-xl text-cream/60 max-w-xl mx-auto">
            Vous cherchez un alternant en informatique ? Appelez-moi ou écrivez-moi.
          </p>
        </motion.div>

        {/* Email géant CTA */}
        <motion.a
          href={`mailto:${profile.email}`}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="group block max-w-3xl mx-auto mb-12"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-electric via-coral to-amber p-[2px] rounded-full">
            <div className="bg-ink rounded-full px-6 md:px-10 py-6 md:py-8 flex items-center justify-between gap-4">
              <span className="font-display font-bold text-xl md:text-3xl truncate">
                {profile.email}
              </span>
              <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-cream text-ink flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>
        </motion.a>

        {/* Infos contact — 2 lignes de 3 cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {/* Téléphone */}
          <motion.a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-dark rounded-2xl p-5 hover:border-electric/50 transition-colors group"
          >
            <Phone size={18} className="text-electric mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">TÉLÉPHONE</div>
            <div className="font-medium text-sm">{profile.phone}</div>
          </motion.a>

          {/* Localisation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-dark rounded-2xl p-5"
          >
            <MapPin size={18} className="text-coral mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">LOCALISATION</div>
            <div className="font-medium text-sm">{profile.location}</div>
          </motion.div>

          {/* Email */}
          <motion.a
            href={`mailto:${profile.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-dark rounded-2xl p-5 hover:border-amber/50 transition-colors group"
          >
            <Mail size={18} className="text-amber mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">EMAIL</div>
            <div className="font-medium truncate text-sm">{profile.email}</div>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-dark rounded-2xl p-5 hover:border-cyan/50 transition-colors group"
          >
            <Linkedin size={18} className="text-cyan mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">LINKEDIN</div>
            <div className="font-medium text-sm truncate">elmehdi-barjij-2b5674253</div>
          </motion.a>

          {/* GitHub */}
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass-dark rounded-2xl p-5 hover:border-lime/50 transition-colors group"
          >
            <Github size={18} className="text-lime mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">GITHUB</div>
            <div className="font-medium text-sm truncate">mehdibarjij00-cmd</div>
          </motion.a>

          {/* CV téléchargeable (intégré dans la grille) */}
          <motion.a
            href="/CV_Elmehdi.pdf"
            download="CV_Elmehdi_Barjij.pdf"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="glass-dark rounded-2xl p-5 hover:border-coral/50 transition-colors group"
          >
            <Download size={18} className="text-coral mb-3" />
            <div className="text-xs font-mono text-cream/50 mb-1">MON CV</div>
            <div className="font-medium text-sm">Télécharger le PDF</div>
          </motion.a>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-cream/40">
          <div>© 2026 Elmehdi Barjij — Tous droits réservés.</div>
          <div>Designed & built with ⚡ in Orléans</div>
        </div>
      </div>
    </section>
  )
}