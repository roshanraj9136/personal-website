import type { Metadata, Viewport } from 'next'
import { DM_Sans, Manrope } from 'next/font/google'
import './globals.css'
import { profile } from '@/content/site'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})
const display = Manrope({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})
const title = 'Roshan Raj — Software Engineer & Builder'
const description =
  'Computer science at IIT Bhilai. Explore Roshan Raj’s work in compilers, distributed systems, real-time web apps, and applied machine learning.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Roshan Raj',
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
}
export const viewport: Viewport = {
  themeColor: '#0b0b0e',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  )
}
