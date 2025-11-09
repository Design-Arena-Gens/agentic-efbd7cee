import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Learnnova - तुझा स्मार्ट अभ्यास साथी',
  description: 'AI-powered personal assistant for students',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="mr">
      <body className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark min-h-screen">
        {children}
      </body>
    </html>
  )
}
