'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  Zap,
  Mic,
  Database,
  BarChart2,
  Mail,
  Package,
  FileSearch,
  Globe,
} from 'lucide-react'

const projects = [
  {
    id: 1,
    icon: Zap,
    title: 'Automação de Diligências Jurídicas',
    subtitle: 'Sistema Django com orquestração de múltiplas APIs',
    problem:
      'O processo de consulta de diligências jurídicas (CPF/CNPJ) era feito manualmente, consumindo horas por dia da equipe e gerando atrasos nos processos de precatórios.',
    solution:
      'Sistema backend em Django que recebe webhooks do Pipedrive e dispara automaticamente consultas em APIs de bureaus (Nova Vida e InfoSimples). O orquestrador processa os resultados, converte XMLs em PDFs formatados, armazena no Amazon S3 e registra tudo automaticamente no Google Sheets com anotações no Pipedrive.',
    impact:
      'Eliminação completa do trabalho manual de consulta. Processamento de centenas de diligências por dia de forma automática, com histórico rastreável, prevenção de duplicatas e relatórios consolidados em tempo real.',
    techs: ['Python', 'Django', 'Pipedrive API', 'Google Sheets API', 'Amazon S3', 'SQLite', 'InfoSimples', 'Nova Vida API', 'REST Webhooks'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-amber-500/20 to-yellow-500/10',
    border: 'hover:border-amber-500/30',
    iconColor: 'text-amber-400',
    badge: 'Destaque',
  },
  {
    id: 2,
    icon: Mic,
    title: 'Transcrissor de Áudios com IA (Whisper)',
    subtitle: 'Pipeline de transcrição automática de ligações',
    problem:
      'As ligações do discador geravam centenas de áudios por semana que precisavam ser ouvidos manualmente pela equipe para qualificação e acompanhamento dos leads.',
    solution:
      'Pipeline em Python que consulta automaticamente o banco de dados (PostgreSQL), baixa os áudios da API do discador (3C/Fluxoti), transcreve com OpenAI Whisper localmente e gera resumos estruturados, salvando tudo no banco para consulta.',
    impact:
      'Transcrição automática de 100% das ligações qualificadas. Equipe passou a consultar resumos em texto em segundos, em vez de ouvir áudios. Geração de insights sobre objeções e padrões de conversão.',
    techs: ['Python', 'OpenAI Whisper', 'PostgreSQL', 'SQLAlchemy', 'API 3C Fluxoti', 'Pydub', 'Pandas'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-purple-500/20 to-violet-500/10',
    border: 'hover:border-purple-500/30',
    iconColor: 'text-purple-400',
    badge: 'IA',
  },
  {
    id: 3,
    icon: Database,
    title: 'Coleta Multi-TJ de Precatórios (CAPREC)',
    subtitle: 'ETL automatizado para 7 tribunais brasileiros',
    problem:
      'Dados de precatórios estavam fragmentados em sistemas de diferentes tribunais (TJPR, TJMS, TJMT, TJSC, TJTO, TJES e TRT9), sem integração, dificultando análise consolidada.',
    solution:
      'Sistema modular de coleta ETL em Python que extrai dados de cada tribunal, normaliza os campos, valida a qualidade, integra ao banco de dados histórico (PostgreSQL) e sincroniza automaticamente com Google Sheets para acompanhamento da equipe.',
    impact:
      'Unificação de dados de 7 tribunais em uma única base histórica. Redução de semanas de trabalho manual para minutos de processamento automatizado. Base de dados com histórico completo de alterações de precatórios.',
    techs: ['Python', 'Pandas', 'PostgreSQL', 'psycopg2', 'Google Sheets API', 'gspread', 'SQL Views'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-teal-500/20 to-emerald-500/10',
    border: 'hover:border-teal-500/30',
    iconColor: 'text-teal-400',
    badge: null,
  },
  {
    id: 4,
    icon: BarChart2,
    title: 'Suite de Dashboards Power BI — PRECS',
    subtitle: '6 dashboards operacionais e estratégicos',
    problem:
      'A gestão não tinha visibilidade em tempo real sobre carteira de precatórios, metas de equipe, saldo em contas e performance comercial. Relatórios eram feitos manualmente em Excel.',
    solution:
      'Suite completa de dashboards no Power BI conectados a fontes reais: (1) CAPREC — carteira e captação de precatórios; (2) MetaGestão — acompanhamento de metas; (3) Metas Diárias — performance diária da equipe; (4) Metas Mensais — consolidado mensal; (5) Saldo em Contas — controle financeiro; (6) ValidadorGOV — validação de documentos gov.br.',
    impact:
      'Tomada de decisão baseada em dados para toda a diretoria. Reuniões de gestão passaram a durar 50% menos com dados disponíveis instantaneamente. Identificação proativa de oportunidades e gargalos na esteira de precatórios.',
    techs: ['Power BI', 'DAX', 'Power Query', 'PostgreSQL', 'Excel', 'Modelagem de Dados'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-yellow-500/20 to-orange-500/10',
    border: 'hover:border-yellow-500/30',
    iconColor: 'text-yellow-400',
    badge: null,
  },
  {
    id: 5,
    icon: Mail,
    title: 'Email Disparador com Personalização',
    subtitle: 'Campanha de e-mail com personalização via banco de dados',
    problem:
      'A equipe comercial precisava disparar e-mails personalizados para listas segmentadas de credores de precatórios (por estado, tipo de credor, etc.) com o nome correto de cada pessoa.',
    solution:
      'Sistema Python que lê listas de destinatários por segmento (CSV), consulta o PostgreSQL para obter o nome correto de cada pessoa, monta e-mails HTML personalizados e realiza o disparo via SMTP com delay aleatório para evitar bloqueios. Logs detalhados de envio e tratamento de erros.',
    impact:
      'Disparos de centenas de e-mails personalizados com nome correto de cada destinatário. Segmentação por estado, tipo e status do precatório. Redução de 95% do tempo de preparação de campanhas.',
    techs: ['Python', 'SMTP/Gmail', 'PostgreSQL', 'psycopg2', 'Pandas', 'HTML/CSS E-mail'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-blue-500/20 to-sky-500/10',
    border: 'hover:border-blue-500/30',
    iconColor: 'text-blue-400',
    badge: null,
  },
  {
    id: 6,
    icon: Package,
    title: 'Sistema de Inventário de TI',
    subtitle: 'API REST com FastAPI e PostgreSQL',
    problem:
      'O controle de equipamentos de TI (celulares, computadores, monitores, etc.) era feito em planilhas desatualizadas, sem histórico de trocas de responsável e sem rastreabilidade.',
    solution:
      'API REST completa com FastAPI e PostgreSQL com CRUD de equipamentos, controle de responsável único, histórico automático de todas as alterações, fluxos especiais (troca de usuário, desligamento → Livre) e sistema de autenticação. Deploy configurado para Vercel.',
    impact:
      'Rastreabilidade 100% dos equipamentos da empresa. Histórico completo de quem usou cada equipamento e quando. Redução de extravios e conflitos de responsabilidade.',
    techs: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Vercel', 'REST API', 'Auth'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-rose-500/20 to-pink-500/10',
    border: 'hover:border-rose-500/30',
    iconColor: 'text-rose-400',
    badge: null,
  },
  {
    id: 7,
    icon: FileSearch,
    title: 'Validador de Precatórios vs Pipedrive',
    subtitle: 'Ferramenta de reconciliação e qualidade de dados',
    problem:
      'A equipe recebia arquivos de precatórios de diferentes tribunais e precisava cruzar manualmente com o CRM (Pipedrive) para identificar quais já estavam sendo trabalhados e quais eram novos.',
    solution:
      'Script Python com algoritmo de normalização robusto (remove acentos, espaços, capitalização) que compara números de precatórios dos arquivos TXT/CSV dos tribunais contra a base de referência do Pipedrive, gerando relatório detalhado de matches, novidades e inconsistências.',
    impact:
      'Cruzamento de milhares de precatórios em segundos. Eliminação de duplicidades no CRM. Identificação automática de oportunidades novas não cadastradas na plataforma.',
    techs: ['Python', 'Pandas', 'Normalização de Texto', 'CSV/Excel', 'unicodedata'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-indigo-500/20 to-blue-500/10',
    border: 'hover:border-indigo-500/30',
    iconColor: 'text-indigo-400',
    badge: null,
  },
  {
    id: 8,
    icon: Globe,
    title: 'ETL SICONFI — Dados do Tesouro Nacional',
    subtitle: 'Extração de RCL de todos os estados via API oficial',
    problem:
      'Dados de Receita Corrente Líquida (RCL) e execução orçamentária dos estados brasileiros (RGF/RREO) eram consultados manualmente no portal SICONFI, tornando análises comparativas lentas e trabalhosas.',
    solution:
      'Pipeline em R usando o pacote RREORGFdataR que consome a API oficial do SICONFI (Tesouro Nacional) para extrair RCL, RGF e RREO de todos os estados de 2022–2023, normalizando e exportando dados prontos para análise comparativa em CSV estruturado.',
    impact:
      'Extração de dados fiscais de todos os 26 estados + DF em uma única execução. Base histórica 2022–2023 para análise de capacidade de pagamento de precatórios por estado.',
    techs: ['R', 'RREORGFdataR', 'API SICONFI', 'Tesouro Nacional', 'dplyr', 'CSV'],
    github: 'https://github.com/williamjohndias',
    demo: null,
    color: 'from-green-500/20 to-emerald-500/10',
    border: 'hover:border-green-500/30',
    iconColor: 'text-green-400',
    badge: null,
  },
]

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = project.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`relative bg-dark-700 rounded-2xl border border-white/5 ${project.border} transition-all duration-300 card-glow overflow-hidden flex flex-col`}
    >
      {/* Top gradient bar */}
      <div
        className={`h-0.5 w-full bg-gradient-to-r ${project.color
          .replace('/20', '/80')
          .replace('/10', '/40')}`}
      />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} border border-white/5 flex items-center justify-center shrink-0`}
          >
            <Icon size={20} className={project.iconColor} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <h3 className="text-white font-bold text-sm leading-snug">{project.title}</h3>
              {project.badge && (
                <span className="px-2 py-0.5 bg-gold-500/20 text-gold-400 text-xs font-bold rounded-full border border-gold-500/30 shrink-0">
                  {project.badge}
                </span>
              )}
            </div>
            <p className="text-gray-500 text-xs mt-0.5">{project.subtitle}</p>
          </div>
        </div>

        {/* Techs */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.techs.slice(0, 5).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 bg-dark-600 border border-white/5 text-gray-400 text-xs font-mono rounded-md"
            >
              {t}
            </span>
          ))}
          {project.techs.length > 5 && (
            <span className="px-2 py-0.5 bg-dark-600 border border-white/5 text-gray-500 text-xs font-mono rounded-md">
              +{project.techs.length - 5}
            </span>
          )}
        </div>

        {/* Problem */}
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-3 flex-1">
          {project.problem}
        </p>

        {/* Expanded */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-3 mb-3"
          >
            {/* All techs when expanded */}
            {project.techs.length > 5 && (
              <div className="flex flex-wrap gap-1.5">
                {project.techs.slice(5).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-dark-600 border border-white/5 text-gray-400 text-xs font-mono rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div className="p-3 bg-dark-600/50 rounded-xl border border-white/5">
              <p className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${project.iconColor}`}>
                Solução
              </p>
              <p className="text-gray-300 text-xs leading-relaxed">{project.solution}</p>
            </div>
            <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
              <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                Impacto
              </p>
              <p className="text-gray-300 text-xs leading-relaxed">{project.impact}</p>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-600 hover:bg-dark-500 border border-white/5 hover:border-white/10 text-gray-300 hover:text-white rounded-lg text-xs font-medium transition-all"
            >
              <Github size={13} />
              GitHub
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/20 text-gold-400 rounded-lg text-xs font-medium transition-all"
              >
                <ExternalLink size={13} />
                Demo
              </a>
            )}
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-gray-500 hover:text-gold-400 text-xs transition-colors"
          >
            {expanded ? (
              <>Menos <ChevronUp size={13} /></>
            ) : (
              <>Detalhes <ChevronDown size={13} /></>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projetos" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold-500/[0.02] blur-3xl pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-3">
            {'// projetos'}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            O que eu construo
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Projetos reais desenvolvidos em ambiente de produção — automação, análise de dados,
            integrações de APIs e dashboards que geraram impacto mensurável.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { value: '8+', label: 'Projetos entregues' },
            { value: '7', label: 'Tribunais integrados' },
            { value: '6', label: 'Dashboards Power BI' },
            { value: '100%', label: 'Em produção' },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="p-4 bg-dark-700/50 rounded-xl border border-white/5 text-center"
            >
              <p className="text-2xl font-black text-gradient">{value}</p>
              <p className="text-gray-500 text-xs mt-1">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/williamjohndias"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-gray-300 hover:text-gold-400 hover:border-gold-500/30 rounded-xl text-sm font-medium transition-all duration-200"
          >
            <Github size={16} />
            Ver repositórios no GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
