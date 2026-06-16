import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { MockAuthProvider } from '@/lib/auth/mock-auth-context'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

// <CHANGE> Using Inter font for WeAnchor
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  // <CHANGE> WeAnchor branding and metadata
  title: 'WeAnchor - Build on Something Solid',
  description: 'Your collective commitment finds its grounding. The digital space where your small circle becomes the foundation for mutual accountability and growth.',
  keywords: ['accountability', 'goals', 'group tracking', 'habits', 'productivity', 'family goals', 'team goals'],
  authors: [{ name: 'WeAnchor' }],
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
  openGraph: {
    title: 'WeAnchor - Build on Something Solid',
    description: 'Your collective commitment finds its grounding.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#38bdf8',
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
      <body className={`${inter.variable} font-sans antialiased`}>
        <MockAuthProvider>
          {children}
          <Toaster />
        </MockAuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
