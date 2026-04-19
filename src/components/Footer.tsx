'use client'

import { Github, Linkedin, Mail, BarChart3, Phone } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-gold flex items-center justify-center">
              <BarChart3 size={16} className="text-dark-900" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">William John Dias</p>
              <p className="text-gray-500 text-xs">Analista de Dados · Curitiba, PR</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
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
                href: 'https://wa.me/5541988050827',
                icon: Phone,
                label: 'WhatsApp',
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
                className="w-9 h-9 rounded-lg bg-dark-700 border border-white/5 flex items-center justify-center text-gray-500 hover:text-gold-400 hover:border-gold-500/20 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="text-gray-600 text-xs text-center">
            © {year} William John Dias · Python · SQL · Power BI
          </p>
        </div>
      </div>
    </footer>
  )
}
