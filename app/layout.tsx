/**
 * Root Layout - NP Equities
 *
 * Global layout with fonts, metadata, analytics, and compliance components.
 */

import type { Metadata } from 'next'
import { Source_Serif_4, Inter } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CookieConsent from '@/components/ui/CookieConsent'
import '@/styles/globals.css'

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://npequities.com'),
  title: {
    default: 'NP Equities | Backing Durable Value',
    template: '%s | NP Equities',
  },
  description:
    'A private investment platform focused on operational excellence and disciplined capital deployment across select sectors.',
  keywords: [
    'private equity',
    'investment management',
    'operational excellence',
    'value creation',
    'growth capital',
  ],
  authors: [{ name: 'NP Equities' }],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'NP Equities',
    title: 'NP Equities | Backing Durable Value',
    description:
      'A private investment platform focused on operational excellence and disciplined capital deployment across select sectors.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NP Equities',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NP Equities | Backing Durable Value',
    description:
      'A private investment platform focused on operational excellence and disciplined capital deployment across select sectors.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
