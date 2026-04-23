import { Metadata } from 'next';
import { getEntityBySlug } from '@/lib/db';
import { JobResult } from '@/lib/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';

import { ResultHeader } from '@/components/result-detail/header';
import { QuickResultCheck } from '@/components/result-detail/check-result';
import { ResultOverview } from '@/components/result-detail/overview';
import { CutoffTable } from '@/components/result-detail/cutoff-table';
import { DownloadSection } from '@/components/result-detail/download-section';
import { NextSteps } from '@/components/result-detail/next-steps';
import { ImportantLinks } from '@/components/result-detail/important-links';
import { ShareSection } from '@/components/result-detail/share-section';
import { RelatedResults } from '@/components/result-detail/related-results';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getEntityBySlug('results', slug) as JobResult | null;
  
  if (!result) {
    return { title: 'Result Not Found' };
  }

  const title = `${result.title || result.examName} Result - True Jobs India`;
  const description = result.description || `Check ${result.title || result.examName} results, cutoff marks, and next steps. Download result PDF here.`;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function ResultDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getEntityBySlug('results', slug) as JobResult | null;

  if (!result) {
    notFound();
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-6">
           <Button variant="ghost" asChild className="-ml-4 text-muted-foreground hover:text-primary">
            <Link href="/results">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Results
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <ResultHeader result={result} />
            <QuickResultCheck />
            <DownloadSection result={result} />
            <CutoffTable result={result} />
            <NextSteps result={result} />
            <ImportantLinks />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <ResultOverview result={result} />
            <ShareSection />
            <RelatedResults />
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/80 backdrop-blur-sm border-t">
        <Button className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 shadow-lg" asChild>
          <a href={result.detailsUrl || '#'} target="_blank" rel="noopener noreferrer">
            Download Result PDF
          </a>
        </Button>
      </div>
    </main>
  );
}
