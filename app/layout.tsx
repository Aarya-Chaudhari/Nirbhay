import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { I18nProvider } from '@/lib/i18n/provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'NIRBHAY — Pause. See the signal.',
  description: 'A safer way to understand digital payments. Explore scam signals, follow where money moves and learn to pause before approving a UPI payment.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050817',
  userScalable: true,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <I18nProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </I18nProvider>
      </body>
    </html>
  )
}
