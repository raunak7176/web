
import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BreakingNewsTicker } from '@/components/BreakingNewsTicker';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'JobCompass Pro | Real-time Job Information Portal',
  description: 'Your premium alternative to Sarkari Result. Get latest updates on jobs, results, admit cards, and scholarships.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-background selection:bg-accent/30">
        <FirebaseClientProvider>
          <BreakingNewsTicker />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
