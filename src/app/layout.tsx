import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'AI Ads — Premium AI-Powered Advertising',
  description: 'AI Ads creates high-converting video ads, reels, and digital campaigns powered by artificial intelligence. Based in Tamil Nadu, India.',
  keywords: 'AI advertising, video ads, digital marketing, AI marketing, Tamil Nadu',
  openGraph: {
    title: 'AI Ads — Make Your Brand Impossible to Ignore',
    description: 'Premium AI-powered advertising agency. Video ads, reels, digital campaigns.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
