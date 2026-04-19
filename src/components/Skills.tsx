'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const hardSkills = [
  { name: 'Python', level: 90, category: 'Linguagem' },
  { name: 'SQL / PostgreSQL', level: 90, category: 'Banco de Dados' },
  { name: 'Power BI / DAX', level: 84, category: 'Visualização' },
  { name: 'Pandas / NumPy', level: 87, category: 'Análise' },
  { name: 'ETL / Data Pipelines', level: 86, category: 'Engenharia' },
  { name: 'APIs REST / Webhooks', level: 85, category: 'Integração' },
  { name: 'Django / FastAPI', level: 78, category: 'Backend' },
  { name: 'Machine Learning (Scikit-learn)', level: 72, category: 'ML' },
  { name: 'Cloud (AWS · GCP · Azure)', level: 74, category: 'Cloud' },
  { name: 'Web Scraping / Selenium', level: 80, category: 'Automação' },
]

const softSkills = [
  { name: 'Análise Crítica', icon: '🔍' },
  { name: 'Comunicação de Dados', icon: '📊' },
  { name: 'Resolução de Problemas', icon: '⚡' },
  { name: 'Pensamento Analítico', icon: '🧠' },
  { name: 'Aprendizado Contínuo', icon: '📚' },
  { name: 'Trabalho em Equipe', icon: '🤝' },
  { name: 'Storytelling com Dados', icon: '📈' },
  { name: 'Foco em Resultados', icon: '🎯' },
]

const categories = [
  {
    label: 'Linguagens',
    tools: ['Python', 'SQL', 'JavaScript', 'Node.js', 'Java', 'PHP', 'R'],
  },
  {
    label: 'Dados & Análise',
    tools: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Power BI', 'Streamlit'],
  },
  {
    label: 'Banco de Dados',
    tools: ['PostgreSQL', 'SQLite', 'MongoDB', 'BigQuery', 'SQLAlchemy', 'psycopg2'],
  },
  {
    label: 'Automação & APIs',
    tools: ['Django', 'FastAPI', 'Pipedrive API', 'Google Sheets API', 'Selenium', 'SMTP'],
  },
  {
    label: 'Cloud & Infra',
    tools: ['AWS S3', 'AWS Lambda', 'Amazon RDS', 'GCP BigQuery', 'Azure', 'Docker', 'Git'],
  },
]

function SkillBar({
  name,
  level,
  category,
  index,
}: {
  name: string
  level: number
  category: string
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-white text-sm font-medium">{name}</span>
          <span className="text-gray-600 text-xs font-mono hidden sm:inline">{category}</span>
        </div>
        <span className="text-gold-400 text-sm font-bold font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-dark-500 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.07, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-400"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-3">
            {'// habilidades'}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Stack & Skills</h2>
          <p className="text-gray-400 max-w-lg mx-auto text-base">
            Ferramentas e competências aplicadas em projetos reais de produção.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hard Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-gold-500/20 flex items-center justify-center text-gold-400 text-xs font-mono">
                H
              </span>
              Hard Skills
            </h3>
            <div className="space-y-5">
              {hardSkills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <div className="space-y-10">
            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-gold-500/20 flex items-center justify-center text-gold-400 text-xs font-mono">
                  S
                </span>
                Soft Skills
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {softSkills.map(({ name, icon }, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-2.5 p-3 bg-dark-700 rounded-xl border border-white/5 hover:border-gold-500/20 transition-colors group"
                  >
                    <span className="text-lg">{icon}</span>
                    <span className="text-gray-300 text-xs font-medium group-hover:text-white transition-colors">
                      {name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Category toolbox */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-gold-500/20 flex items-center justify-center text-gold-400 text-xs font-mono">
                  T
                </span>
                Ferramentas por Área
              </h3>
              <div className="space-y-3">
                {categories.map(({ label, tools }) => (
                  <div
                    key={label}
                    className="p-4 bg-dark-700 rounded-xl border border-white/5"
                  >
                    <p className="text-gold-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                      {label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tools.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 bg-dark-600 text-gray-400 text-xs font-mono rounded-md border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
