import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'OCM Vibes Marketer Portfolio | Web3 Marketing & Community Building',
  description: 'Portfolio showcasing Web3 marketing expertise, content creation skills, and community building experience for OnChainMonkey (OCM) Vibes Marketer role.',
  keywords: ['Web3', 'Marketing', 'OCM', 'OnChainMonkey', 'Bitcoin', 'Ordinals', 'Community', 'Content Creation'],
  authors: [{ name: 'OCM Vibes Marketer Candidate' }],
  openGraph: {
    title: 'OCM Vibes Marketer Portfolio',
    description: 'Web3 Marketing & Community Building Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OCM Vibes Marketer Portfolio',
    description: 'Web3 Marketing & Community Building Portfolio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {children}
        </div>
      </body>
    </html>
  )
}
