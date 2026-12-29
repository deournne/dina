import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight } from 'next/font/google'
import { AppProvider } from '@/components/app-provider'
import { Header } from '@/components/header'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Dina Fitriani — Multidisciplinary Creative Professional',
  description:
    'Portfolio of Dina Fitriani, a multidisciplinary creative professional in Indonesia working across marketing, brand development, and visual communication.',
  openGraph: {
    title: 'Dina Fitriani — Multidisciplinary Creative Professional',
    description:
      'Helping brands connect ideas, people, and business goals through marketing, strategy, and creative thinking.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#151515',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${interTight.variable} bg-ink`}>
      <body className="font-sans antialiased">
        <AppProvider>
          <Header />
          {children}
        </AppProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
