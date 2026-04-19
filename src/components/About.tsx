'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Target, Layers, Brain } from 'lucide-react'

const highlights = [
  {
    icon: Zap,
    title: 'Automação de Processos',
    desc: 'Pipelines ETL, webhooks e scripts Python que eliminam trabalho manual em escala',
  },
  {
    icon: Target,
    title: 'Insights Acionáveis',
    desc: 'Dashboards Power BI e Streamlit usados diariamente pela diretoria para tomada de decisão',
  },
  {
    icon: Layers,
    title: 'Integração de Sistemas',
    desc: 'APIs REST, Pipedrive, Google Sheets, AWS S3, BigQuery — sistemas conectados de ponta a ponta',
  },
  {
    icon: Brain,
    title: 'Machine Learning',
    desc: 'Modelos preditivos com Scikit-learn e visão computacional aplicados em projetos reais',
  },
]

const tech = [
  'Python', 'SQL', 'Power BI', 'FastAPI', 'Django', 'Pandas',
  'PostgreSQL', 'Scikit-learn', 'AWS', 'BigQuery', 'Azure',
  'APIs REST', 'Webhooks', 'ETL', 'Web Scraping', 'Git',
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="sobre" className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-3">
            {'// sobre mim'}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            Quem sou eu?
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="space-y-4 text-gray-300 text-base leading-relaxed">
              <p>
                Sou <span className="text-white font-semibold">Analista de Dados</span> formado
                em <span className="text-gold-400">Ciência da Computação</span> pela Gran
                Faculdade, com experiência em análise de dados, construção de pipelines ETL e
                automação com Python e SQL. Baseado em{' '}
                <span className="text-white font-medium">Curitiba, PR</span> — disponível
                presencial, híbrido e remoto.
              </p>
              <p>
                Na <span className="text-gold-400">Precs Intermediadora S.A.</span> desenvolvi
                soluções de dados end-to-end: desde automação de diligências jurídicas com
                Django e múltiplas APIs até transcrição de áudios com{' '}
                <span className="text-white font-medium">IA (OpenAI Whisper)</span>, coleta de
                dados de 7 tribunais e dashboards estratégicos no{' '}
                <span className="text-gold-400">Power BI</span> usados pela diretoria.
              </p>
              <p>
                Tenho experiência prévia com{' '}
                <span className="text-gold-400">Machine Learning e Visão Computacional</span>{' '}
                (Qexpert / Grupo Boticário) e desenvolvimento de chatbots e sistemas web
                (Senac PR). Inglês intermediário para leitura técnica e documentação.
              </p>
            </div>

            {/* Tech tags */}
            <div className="mt-8">
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider mb-4">
                Stack técnico
              </p>
              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 bg-dark-600 border border-white/5 text-gray-300 text-xs font-mono rounded-lg hover:border-gold-500/30 hover:text-gold-400 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-6 flex gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-dark-700 rounded-lg border border-white/5 text-xs">
                <span className="text-gray-500">🇧🇷</span>
                <span className="text-gray-300">Português Nativo</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-dark-700 rounded-lg border border-white/5 text-xs">
                <span className="text-gray-500">🇺🇸</span>
                <span className="text-gray-300">Inglês Intermediário</span>
              </div>
            </div>
          </motion.div>

          {/* Right: highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="p-5 bg-dark-700 rounded-xl border border-white/5 card-glow group"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center mb-3 group-hover:bg-gold-500/20 transition-colors">
                  <Icon size={20} className="text-gold-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
