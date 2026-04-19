'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Github, Linkedin, Download, Send, MapPin, Phone, CheckCircle } from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'williamjohndias@hotmail.com',
    href: 'mailto:williamjohndias@hotmail.com',
    desc: 'Resposta em até 24h',
    color: 'from-blue-500/20 to-blue-600/10',
    border: 'hover:border-blue-500/30',
    iconColor: 'text-blue-400',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '(41) 98805-0827',
    href: 'https://wa.me/5541988050827',
    desc: 'Disponível em horário comercial',
    color: 'from-emerald-500/20 to-emerald-600/10',
    border: 'hover:border-emerald-500/30',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/williamjohndias',
    href: 'https://www.linkedin.com/in/williamjohndias/',
    desc: 'Conecte-se comigo',
    color: 'from-sky-500/20 to-sky-600/10',
    border: 'hover:border-sky-500/30',
    iconColor: 'text-sky-400',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@williamjohndias',
    href: 'https://github.com/williamjohndias',
    desc: 'Veja meu código',
    color: 'from-gray-500/20 to-gray-600/10',
    border: 'hover:border-gray-500/30',
    iconColor: 'text-gray-300',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, message } = formState
    const subject = `Portfólio — Contato de ${name}`
    const body = `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`
    window.location.href = `mailto:williamjohndias@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contato" className="py-24 bg-dark-800 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gold-500/20" />

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-3">
            {'// contato'}
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Vamos conversar?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Estou em busca de novas oportunidades como Analista de Dados ou Engenheiro de
            Dados. Curitiba, PR — presencial, híbrido ou remoto.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4"
          >
            {/* Location badge */}
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
              <MapPin size={14} />
              <span>Curitiba, PR · Presencial · Híbrido · Remoto</span>
            </div>

            {contactLinks.map(({ icon: Icon, label, value, href, desc, color, border, iconColor }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className={`flex items-center gap-4 p-4 bg-dark-700 rounded-2xl border border-white/5 ${border} card-glow transition-all duration-300 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0`}
                >
                  <Icon size={22} className={iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-400 text-xs mb-0.5">{label}</p>
                  <p className="text-white font-medium text-sm truncate group-hover:text-gold-400 transition-colors">
                    {value}
                  </p>
                  <p className="text-gray-600 text-xs">{desc}</p>
                </div>
                <span className="text-gray-600 group-hover:text-gold-400 transition-colors">→</span>
              </motion.a>
            ))}

            {/* CV Download */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.56 }}
            >
              <a
                href="/curriculo-william-dias.pdf"
                download="William_John_Dias_CV.pdf"
                className="flex items-center justify-center gap-3 w-full p-4 bg-gradient-gold text-dark-900 font-bold rounded-2xl hover:opacity-90 transition-all duration-200 hover:scale-[1.01]"
              >
                <Download size={18} />
                Download Currículo (PDF)
              </a>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-dark-700 rounded-2xl border border-white/5 p-6 card-glow">
              <h3 className="text-white font-bold text-lg mb-1">Enviar mensagem</h3>
              <p className="text-gray-500 text-sm mb-6">
                Abrirá seu cliente de e-mail com os dados preenchidos.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-3"
                >
                  <CheckCircle size={48} className="text-emerald-400" />
                  <p className="text-white font-bold">Obrigado pelo contato!</p>
                  <p className="text-gray-400 text-sm text-center">
                    Seu cliente de e-mail foi aberto. Responderei em breve!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-xs font-medium mb-1.5">
                      Seu nome
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Maria Silva"
                      className="w-full bg-dark-600 border border-white/5 focus:border-gold-500/40 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-medium mb-1.5">
                      Seu email
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="maria@empresa.com"
                      className="w-full bg-dark-600 border border-white/5 focus:border-gold-500/40 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-medium mb-1.5">
                      Mensagem
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Olá William, vi seu portfólio e gostaria de conversar sobre uma oportunidade..."
                      className="w-full bg-dark-600 border border-white/5 focus:border-gold-500/40 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-gold text-dark-900 font-bold rounded-xl hover:opacity-90 transition-all duration-200 hover:scale-[1.01]"
                  >
                    <Send size={16} />
                    Enviar Mensagem
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
