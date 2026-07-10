import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import LenisProvider from '@/components/lenis-provider'

export const metadata: Metadata = {
  title: 'Venezuela Earthquake Relief',
  description: 'Supporting emergency relief and recovery efforts for Venezuela earthquake victims. Direct donations, transparency, and real-time updates.',
  keywords: ['Venezuela', 'Earthquake', 'Relief', 'Humanitarian', 'Disaster', 'Aid'],
  openGraph: {
    title: 'Venezuela Earthquake Relief - Help Us Save Lives',
    description: 'Every donation directly supports emergency relief efforts.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className="antialiased bg-white overflow-x-hidden">
        <LenisProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LenisProvider>
      </body>
    </html>
  )
}
