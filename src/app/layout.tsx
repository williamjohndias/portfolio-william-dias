import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'William John Dias | Analista de Dados',
  description:
    'Analista de Dados especializado em Python, SQL, Power BI e automação. Transformando dados em decisões estratégicas.',
  keywords: [
    'Analista de Dados',
    'Python',
    'SQL',
    'Power BI',
    'Streamlit',
    'ETL',
    'Dashboard',
    'William John Dias',
  ],
  authors: [{ name: 'William John Dias' }],
  openGraph: {
    title: 'William John Dias | Analista de Dados',
    description: 'Transformando dados em decisões estratégicas.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  )
}
