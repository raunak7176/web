import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';
import { MobileBottomNav } from '@/components/mobile-bottom-nav';
import { NewsTicker } from '@/components/news-ticker';
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title:
    'True Jobs India - सरकारी नौकरी का सबसे भरोसेमंद साथी | Government Job Portal',
  description:
    "True Jobs India - India's most trusted government job portal. 50,000+ active sarkari naukri listings, admit cards, results & exam updates. 100% free for all students.",
  keywords:
    'sarkari naukri, government jobs, ssc, railway, upsc, banking jobs, state government jobs, admit card, result',
  verification: {
    google: 'nPgGrRbCJkb9AJDOukPE95jOdtQo_m43siCYeLDkQ1Q',
  },
};

export const viewport: Viewport = {
  themeColor: '#FF9933',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased`}
      >
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-68N035RQ2T"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-68N035RQ2T');
          `}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          themes={['light', 'dark', 'warm']}
        >
          <FirebaseClientProvider>
            <div className="flex min-h-screen flex-col">
              <NewsTicker />
              <Navbar />
              <main className="flex-grow">{children}</main>
              <SiteFooter />
            </div>
            <MobileBottomNav />
            <Toaster />
          </FirebaseClientProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
