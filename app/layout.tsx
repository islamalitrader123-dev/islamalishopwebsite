import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './storefront.css'

export const metadata: Metadata = {
  title: 'Islam Ali Traders | Wholesale Battery Solutions',
  description: 'Shop dependable car, solar, tubular and UPS batteries at wholesale prices from Islam Ali Traders. Cash on delivery available across Pakistan.',
  generator: 'Islam Ali Traders',
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#14263a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
