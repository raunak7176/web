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

const siteConfig = {
  name: 'True Jobs India',
  url: 'https://www.truejobsindia.com',
  title:
    'सरकारी नौकरी का सबसे भरोसेमंद साथी | Government Job Portal',
  description:
    "True Jobs India - India's most trusted government job portal. 50,000+ active sarkari naukri listings, admit cards, results & exam updates. 100% free for all students.",
  keywords: [
    'sarkari naukri',
    'government jobs',
    'ssc',
    'railway',
    'upsc',
    'banking jobs',
    'state government jobs',
    'admit card',
    'result',
  ],
  logo: 'https://www.truejobsindia.com/logo.png', // Assuming a logo exists at this path
  social: {
    twitter: 'https://x.com/Official_true55',
    youtube: 'https://www.youtube.com/@truejobsindia',
    telegram: 'https://t.me/truejobsindia_official',
    instagram: 'https://www.instagram.com/true_jobs_india',
    whatsapp: 'https://whatsapp.com/channel/0029Vb8MX401nozDwJ3qf22h',
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,

  verification: {
    google: 'nPgGrRbCJkb9AJDOukPE95jOdtQo_m43siCYeLDkQ1Q',
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    title: `${siteConfig.name} - ${siteConfig.title}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `/og-image.png`, // Assumes it's in the public folder
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} - ${siteConfig.title}`,
    description: siteConfig.description,
    images: [`/og-image.png`], // Assumes it's in the public folder
    creator: '@Official_true55',
  },
  icons: {
    icon: '/favicon.ico', // Assumes files are in the public folder
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: `/site.webmanifest`,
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
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        logo: siteConfig.logo,
        sameAs: Object.values(siteConfig.social),
      },
      {
        '@type': 'WebSite',
        name: siteConfig.name,
        url: siteConfig.url,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteConfig.url}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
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
