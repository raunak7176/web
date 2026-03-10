import type { Metadata, Viewport } from 'next'
import { Noto_Sans, Noto_Sans_Devanagari, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase'
import { Navbar } from '@/components/navbar'
import { SiteFooter } from '@/components/site-footer'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'
import './globals.css'

const notoSans = Noto_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight:['400', '500', '600', '700'],
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-sans-devanagari',
  weight:['400', '500', '600', '700'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['500', '700'],
})

export const metadata: Metadata = {
  title: 'True Jobs India - सरकारी नौकरी का सबसे भरोसेमंद साथी | Government Job Portal',
  description:
    'True Jobs India - India\'s most trusted government job portal. 50,000+ active sarkari naukri listings, admit cards, results & exam updates. 100% free for all students.',
  keywords: 'sarkari naukri, government jobs, ssc, railway, upsc, banking jobs, state government jobs, admit card, result',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e40af',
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
      <body
        className={`${notoSans.variable} ${notoSansDevanagari.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <FirebaseClientProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <SiteFooter />
          </div>
          <MobileBottomNav />
          <Toaster />
        </FirebaseClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
