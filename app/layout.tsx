import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const title = 'Creative Spaces | Art, Architecture & Creative Installations'
const description =
  'Creative Spaces is an independent art and creative studio specializing in site-specific sculptures, architectural murals and bespoke art installations for luxury, hospitality, corporate and architectural environments.'

export const metadata: Metadata = {
  title,
  description,
  generator: 'v0.app',
  keywords: [
    'Creative Spaces',
    'Vivek Ranganath',
    'contemporary artist',
    'site-specific sculpture',
    'murals',
    'art installations',
    'art consultant Bengaluru',
    'architectural art',
    'hospitality art',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_IN',
    siteName: 'Creative Spaces',
    images: [{ url: '/images/creative-spaces-gold-corner-logo.png', width: 2070, height: 760, alt: 'Creative Spaces logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/creative-spaces-gold-corner-logo.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F5F1E8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
