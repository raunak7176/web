import { Metadata } from 'next';
import { getEntityBySlug } from '@/lib/db';
import {
  BASE_URL,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDetailMetadata,
} from '@/lib/seo-schema';
import { Syllabus } from '@/lib/types';
import Link from 'next/link';
import { BookOpen, Building2, Download, ArrowLeft, Lightbulb, FileText, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ShareButton } from '@/components/ui/share-button';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const syllabus = await getEntityBySlug('syllabus', slug) as any;
  
  if (!syllabus) {
    return { title: 'Syllabus Not Found' };
  }

  const defaultDescription = `Download ${syllabus.title} syllabus PDF. Check ${syllabus.examName} exam pattern, topic-wise weightage, and study tips.`;

  return buildDetailMetadata(syllabus, {
    route: 'syllabus',
    slug,
    fallbackTitleSuffix: '- Exam Syllabus & Pattern',
    defaultDescription,
  });
}

export default async function SyllabusDetailPage({ params }: Props) {
  const { slug } = await params;
  const syllabus = await getEntityBySlug('syllabus', slug) as Syllabus | null;

  if (!syllabus) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/syllabus/${slug}`;
  const articleSchema = buildArticleSchema(syllabus as Record<string, any>, {
    url: pageUrl,
    fallbackDescription: `Download ${syllabus.title} syllabus PDF and check ${syllabus.examName} exam pattern.`,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: BASE_URL },
    { name: 'Syllabus', url: `${BASE_URL}/syllabus` },
    { name: syllabus.title, url: pageUrl },
  ]);

  return (
    <main className="bg-slate-50 min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Button variant="ghost" asChild className="hover:bg-slate-200 -ml-4 text-muted-foreground">
            <Link href="/syllabus">
              <ArrowLeft className="w-4 h-4 mr-2" /> 
              Back to All Syllabus
            </Link>
          </Button>
          <ShareButton 
            title={syllabus.title} 
            variant="outline" 
            size="sm" 
            className="rounded-xl border-slate-200" 
          />
        </div>
        
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-br from-amber-500 to-yellow-600 p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
              <BookOpen className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="bg-white/20 w-fit px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm mb-6">
                Curriculum Guide
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                {syllabus.title}
              </h1>
              <div className="flex items-center text-amber-50/90 font-medium bg-black/10 w-fit px-4 py-2 rounded-xl">
                <Building2 className="w-5 h-5 mr-2" /> {syllabus.examName}
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <section>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                    <FileText className="w-7 h-7 mr-3 text-amber-500" />
                    Syllabus Overview
                  </h3>
                  <div className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap bg-slate-50/50 p-8 rounded-3xl border border-slate-100 shadow-inner">
                    {syllabus.description}
                  </div>
                </section>

                <section className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-3xl p-8 border border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-amber-500 p-5 rounded-2xl mr-5 shadow-lg shadow-amber-200/50">
                      <Download className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-amber-900 text-xl">Download PDF</h4>
                      <p className="text-sm text-amber-700">Full syllabus & exam pattern guide</p>
                    </div>
                  </div>
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl h-16 px-12 text-lg shadow-xl shadow-amber-600/20" asChild>
                    <a href={syllabus.downloadUrl || '#'} target="_blank" rel="noopener noreferrer">
                      Get PDF Now
                    </a>
                  </Button>
                </section>
              </div>

              <div className="lg:col-span-1 space-y-8">
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-slate-900 mb-6 flex items-center text-lg">
                    <Lightbulb className="w-6 h-6 mr-2 text-amber-500" />
                    Study Tips
                  </h4>
                  <ul className="space-y-5">
                    {[
                      "Thoroughly analyze the official exam pattern.",
                      "Identify and prioritize high-weightage topics.",
                      "Create a realistic and consistent study plan.",
                      "Practice with previous year papers frequently."
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <span className="text-sm text-slate-700 font-medium leading-snug">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-600/20">
                  <h4 className="font-bold text-xl mb-4">Exam Updates</h4>
                  <p className="text-sm text-blue-100 mb-8 leading-relaxed">Stay updated with any changes in the examination pattern or recruitment rules.</p>
                  <Button variant="secondary" className="w-full rounded-2xl h-12 font-bold bg-white text-blue-600 hover:bg-blue-50 border-none shadow-lg" asChild>
                    <Link href="/notifications">All Notifications</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center text-slate-400">
          <p className="text-xs italic max-w-2xl mx-auto leading-relaxed">
            Disclaimer: The syllabus provided here is for informative purposes. Always refer to the official notification from the recruitment board for the most accurate information.
          </p>
        </div>
      </div>
    </main>
  );
}
