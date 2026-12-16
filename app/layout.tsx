import type { Metadata, Viewport } from 'next'
import { Sora, DM_Sans } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vetta | Automação para quem atende no WhatsApp',
  description: 'Automação, segurança e infraestrutura para empresas que vendem pelo WhatsApp, com atendimento 24h. Diagnóstico grátis.',
  keywords: 'automação whatsapp, atendimento automático, follow-up, PME, Jequié, Bahia',
  openGraph: {
    title: 'Vetta | Automação para atendimento no WhatsApp',
    description: 'A Vetta automatiza atendimento, follow-up e tarefas repetitivas da sua empresa. Diagnóstico grátis pelo WhatsApp.',
    url: 'https://vettahub.com.br',
    siteName: 'Vetta',
    locale: 'pt_BR',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

import RevealProvider from '@/components/RevealProvider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${dmSans.variable}`}>
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body>
        <RevealProvider>{children}</RevealProvider>
      </body>
    </html>
  )
}
