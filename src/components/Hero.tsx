'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Database, TrendingUp, Code2 } from 'lucide-react'

const floatingIcons = [
  { icon: Database, delay: 0, x: '10%', y: '20%' },
  { icon: TrendingUp, delay: 1.2, x: '85%', y: '15%' },
  { icon: Code2, delay: 0.6, x: '80%', y: '70%' },
]

export default function Hero() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern"
    >
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold-500/[0.03] blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/[0.04] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-gold-500/[0.05] blur-3xl" />
      </div>

      {/* Floating icons */}
      {floatingIcons.map(({ icon: Icon, delay, x, y }) => (
        <motion.div
          key={`${x}-${y}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 1, duration: 1 }}
          className="absolute hidden lg:block"
          style={{ left: x, top: y }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-12 rounded-xl bg-dark-600/80 border border-gold-500/10 flex items-center justify-center backdrop-blur-sm"
          >
            <Icon size={22} className="text-gold-500/60" />
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          Disponível para novas oportunidades · Curitiba, PR
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-4 leading-none"
        >
          <span className="text-white">William John</span>
          <br />
          <span className="text-gradient">Dias</span>
        </motion.h1>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500/50" />
          <p className="text-gold-400 font-mono text-base sm:text-lg font-medium tracking-widest uppercase">
            Analista de Dados
          </p>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500/50" />
        </motion.div>

        {/* Sub-title chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
        >
          {['Python', 'SQL', 'ETL', 'Power BI', 'Machine Learning', 'AWS · GCP · Azure'].map((t) => (
            <span
              key={t}
              className="px-3 py-1 bg-dark-600/70 border border-white/5 text-gray-400 text-xs font-mono rounded-full"
            >
              {t}
            </span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl text-gray-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Transformando{' '}
          <span className="text-white font-semibold">dados brutos</span> em{' '}
          <span className="text-gold-400 font-semibold">decisões estratégicas</span>{' '}
          com pipelines ETL, dashboards e automação de processos.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => handleScroll('projetos')}
            className="group px-8 py-4 bg-gradient-gold text-dark-900 font-bold rounded-xl text-base hover:opacity-90 transition-all duration-200 hover:scale-105 shadow-lg shadow-gold-500/20"
          >
            Ver Projetos
            <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
          </button>
          <button
            onClick={() => handleScroll('contato')}
            className="px-8 py-4 border border-gold-500/30 text-gold-400 font-semibold rounded-xl text-base hover:bg-gold-500/10 hover:border-gold-500/50 transition-all duration-200 hover:scale-105"
          >
            Entrar em Contato
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            {
              href: 'https://github.com/williamjohndias',
              icon: Github,
              label: 'GitHub',
            },
            {
              href: 'https://www.linkedin.com/in/williamjohndias/',
              icon: Linkedin,
              label: 'LinkedIn',
            },
            {
              href: 'mailto:williamjohndias@hotmail.com',
              icon: Mail,
              label: 'Email',
            },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-lg bg-dark-600 border border-white/5 flex items-center justify-center text-gray-400 hover:text-gold-400 hover:border-gold-500/30 hover:bg-gold-500/5 transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleScroll('sobre')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-gold-400 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
