import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
  title: 'Payment notification | Unofficial',
  description: 'Review an unofficial, illustrative payment notification. This page does not establish that funds have been transferred or cleared.',
  icons: {
    icon: '/payment-notice-mark.svg',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Payment notification | Unofficial',
    description: 'Unofficial payment notification — this page does not establish that funds have been transferred or cleared.',
    siteName: 'Payment Notice',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Unofficial payment notification. This page does not establish that funds have been transferred or cleared.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Payment notification | Unofficial',
    description: 'This unofficial page does not establish that funds have been transferred or cleared.',
    images: ['/opengraph-image'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f8f7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
