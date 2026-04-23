import { Metadata } from 'next';
import { getEntityBySlug } from '@/lib/db';
import { AnswerKey } from '@/lib/types';
import Link from 'next/link';
import { Key, Building2, Calendar, Download, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = await getEntityBySlug('answer-keys', slug) as AnswerKey | null;
  
  if (!key) {
    return { title: 'Answer Key Not Found' };
  }

  const title = `${key.title} - Official Answer Key | True Jobs India`;
  const description = `Download official ${key.title} answer key. Check ${key.examName} responses and learn how to challenge objections. Released on ${key.releaseDate}.`;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function AnswerKeyDetailPage({ params }: Props) {
  const { slug } = await params;
  const key = await getEntityBySlug('answer-keys', slug) as AnswerKey | null;

  if (!key) {
    notFound();
  }

  return (
    <main className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Button variant="ghost" asChild className="mb-6 -ml-4 text-muted-foreground hover:text-primary">
          <Link href="/answer-keys">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Answer Keys
          </Link>
        </Button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 md:p-12 text-white">
            <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm mb-6">
              Official Key
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              {key.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-orange-50/90 font-medium">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                {key.examName}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Released: {key.releaseDate}
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-orange-100 rounded-3xl mb-12 bg-orange-50/30">
              <Key className="w-16 h-16 text-orange-500 mb-6 animate-pulse" />
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Official Answer Key Available</h2>
              <p className="text-slate-600 text-center max-w-sm mb-8">
                Download the official {key.examName} answer key to verify your responses and calculate your score.
              </p>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl h-16 px-12 text-lg shadow-lg" asChild>
                <a href={key.downloadUrl || '#'} target="_blank" rel="noopener noreferrer">
                  <Download className="w-6 h-6 mr-2" /> Download Key (PDF)
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4">How to Challenge?</h3>
                <p className="text-slate-600 leading-relaxed">
                  If you find any discrepancy in the official answer key, you can raise objections through the official portal within the stipulated time window. Usually, a small fee per question is charged by the authority.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4">Key Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center p-3 bg-slate-50 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-slate-700 font-medium">Exam Date: {key.examDate || 'Refer Notification'}</span>
                  </div>
                  <div className="flex items-center p-3 bg-slate-50 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-slate-700 font-medium">Release Date: {key.releaseDate}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
