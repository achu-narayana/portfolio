import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Archana Narayana · AI/ML Engineer',
  description: 'Portfolio of Archana Narayana — AI/ML & NLP Engineer building intelligent, production-ready systems.',
  keywords: ['AI', 'ML', 'NLP', 'Python', 'React', 'Next.js', 'Portfolio'],
  openGraph: {
    title: 'Archana Narayana · AI/ML Engineer',
    description: 'AI/ML & NLP Engineer building intelligent, production-ready systems.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
