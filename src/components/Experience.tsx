'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, GraduationCap, Award } from 'lucide-react'

const experiences = [
  {
    title: 'Analista de Dados',
    company: 'Precs Intermediadora S.A.',
    period: 'Jun 2025 – Abr 2026 · 11 meses',
    location: 'Curitiba, PR · Presencial',
    description:
      'Responsável pelo desenvolvimento e manutenção da infraestrutura de dados da empresa, entregando soluções end-to-end que eliminaram processos manuais e apoiaram decisões estratégicas da diretoria.',
    achievements: [
      'Desenvolvi dashboards interativos no Power BI e Streamlit, reduzindo tempo de análise e suportando decisões estratégicas',
      'Automatizei diligências jurídicas com Django + Pipedrive API + Google Sheets + Amazon S3, eliminando processo 100% manual',
      'Criei pipeline de transcrição de áudios com OpenAI Whisper integrado ao discador 3C Plus, processando centenas de ligações automaticamente',
      'Estruturei ETL de coleta de precatórios de 7 tribunais (TJPR, TJMS, TJMT, TJSC, TJTO, TJES, TRT9) em base histórica PostgreSQL',
      'Implementei web scraping para coleta automatizada de dados, ampliando a base analítica da empresa',
      'Modelei dados para otimização de consultas e performance em PostgreSQL com serviços Cloud (AWS, BigQuery, Azure)',
    ],
    techs: ['Python', 'Django', 'Power BI', 'PostgreSQL', 'AWS S3', 'OpenAI Whisper', 'Pipedrive API', 'ETL'],
    highlight: true,
  },
  {
    title: 'Operador de Call Center',
    company: 'SoftMarketing Soluções em Comunicação',
    period: 'Out 2024 – Jun 2025 · 9 meses',
    location: 'Curitiba, PR · Presencial',
    description:
      'Atendimento telefônico com foco em dados de performance e melhoria de processos operacionais.',
    achievements: [
      'Analisei dados de atendimento para identificação de padrões e melhoria de performance operacional',
      'Apliquei resolução de problemas em tempo real, contribuindo para aumento da satisfação do cliente',
      'Desenvolveu habilidades de comunicação e trabalho sob pressão em ambiente de alta demanda',
    ],
    techs: ['Atendimento', 'Análise de Dados', 'CRM'],
    highlight: false,
  },
  {
    title: 'Estagiário de TI',
    company: 'Senac PR',
    period: 'Out 2021 – Out 2023 · 2 anos 1 mês',
    location: 'Curitiba, PR · Presencial',
    description:
      'Suporte ao ambiente virtual de aprendizagem e desenvolvimento de soluções tecnológicas internas.',
    achievements: [
      'Desenvolvi chatbot com Node.js integrado ao Telegram, automatizando comunicação institucional',
      'Otimizei fluxos de trabalho no ambiente EAD, aumentando eficiência operacional da plataforma',
      'Colaborei no desenvolvimento web com HTML, CSS e JavaScript para plataformas educacionais',
    ],
    techs: ['Node.js', 'JavaScript', 'HTML', 'CSS', 'Python', 'Bootstrap'],
    highlight: false,
  },
  {
    title: 'Estagiário em Inteligência Artificial',
    company: 'Qexpert',
    period: 'Nov 2019 – Ago 2020 · 10 meses',
    location: 'Curitiba, PR',
    description:
      'Desenvolvimento de modelos de Machine Learning para visão computacional em projeto real com o Grupo Boticário.',
    achievements: [
      'Desenvolvi modelos de Machine Learning para visão computacional (detecção de objetos)',
      'Criei datasets com Data Augmentation, melhorando a acurácia dos modelos de detecção',
      'Atuei no projeto Gemba (Grupo Boticário) com análise de ROI de linha de produção',
    ],
    techs: ['Python', 'Machine Learning', 'Visão Computacional', 'Data Augmentation'],
    highlight: false,
  },
]

const education = [
  {
    title: 'Bacharelado em Ciência da Computação',
    institution: 'Gran Faculdade',
    period: '2021 – 2024',
    desc: 'Formação completa em fundamentos de computação, estrutura de dados, algoritmos, banco de dados e desenvolvimento de software.',
  },
  {
    title: 'Técnico em Análise e Desenvolvimento de Sistemas',
    institution: 'SENAI São Caetano do Sul',
    period: '2018 – 2019',
    desc: 'Formação técnica em desenvolvimento de sistemas, lógica de programação e análise de requisitos.',
  },
]

const certifications = [
  {
    name: 'Fundamentos de Python para Data Science — Nível Básico',
    issuer: 'Data Science Academy · Jun 2023',
  },
  {
    name: 'Fundamentos de Python para Data Science — Nível Introdutório',
    issuer: 'Data Science Academy · Mar 2023',
  },
  {
    name: 'Desenvolvimento Web Completo',
    issuer: 'Udemy · 114 horas',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experiencia" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-3">
            {'// trajetória'}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            Experiência & Formação
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Work Experience */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-2 mb-2"
            >
              <Briefcase size={18} className="text-gold-400" />
              <h3 className="text-lg font-bold text-white">Experiência Profissional</h3>
            </motion.div>

            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                className="relative pl-6 border-l border-gold-500/20 pb-6 last:pb-0 group"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute -left-2 top-0 w-4 h-4 rounded-full border-2 transition-colors ${
                    exp.highlight
                      ? 'bg-gold-500/30 border-gold-500'
                      : 'bg-dark-800 border-gold-500/40 group-hover:border-gold-500'
                  }`}
                />

                <div
                  className={`bg-dark-700 rounded-2xl border p-5 card-glow ${
                    exp.highlight ? 'border-gold-500/15' : 'border-white/5'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-white font-bold">{exp.title}</h4>
                        {exp.highlight && (
                          <span className="px-2 py-0.5 bg-gold-500/20 text-gold-400 text-xs font-bold rounded-full border border-gold-500/30">
                            Mais recente
                          </span>
                        )}
                      </div>
                      <p className="text-gold-400 text-sm font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span className="block px-3 py-1 bg-dark-600 text-gray-400 text-xs font-mono rounded-full border border-white/5">
                        {exp.period}
                      </span>
                      <span className="text-gray-600 text-xs mt-1 block">{exp.location}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{exp.description}</p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.achievements.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-gold-400 mt-0.5 shrink-0 text-xs">▸</span>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.techs.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-dark-600 text-gray-400 text-xs font-mono rounded-md border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Education + Certs */}
          <div className="space-y-8">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap size={18} className="text-gold-400" />
                <h3 className="text-lg font-bold text-white">Formação</h3>
              </div>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                    className="p-4 bg-dark-700 rounded-xl border border-white/5 hover:border-gold-500/15 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-white text-sm font-semibold leading-snug">{edu.title}</p>
                      <span className="text-xs text-gray-500 font-mono shrink-0">{edu.period}</span>
                    </div>
                    <p className="text-gold-400/70 text-xs mb-1.5">{edu.institution}</p>
                    <p className="text-gray-500 text-xs leading-relaxed">{edu.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-5">
                <Award size={18} className="text-gold-400" />
                <h3 className="text-lg font-bold text-white">Certificações</h3>
              </div>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-start gap-3 p-3 bg-dark-700 rounded-lg border border-white/5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-white text-xs font-medium leading-snug">{cert.name}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-4 bg-dark-700 rounded-xl border border-white/5"
            >
              <p className="text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">Idiomas</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">🇧🇷 Português</span>
                  <span className="text-gold-400 text-xs font-mono">Nativo</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">🇺🇸 Inglês</span>
                  <span className="text-gold-400 text-xs font-mono">Intermediário</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
