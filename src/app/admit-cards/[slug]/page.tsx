import { Metadata } from 'next';
import { getEntityBySlug } from '@/lib/db';
import { AdmitCard } from '@/lib/types';
import Link from 'next/link';
import { ArrowLeft, Building2, Calendar, Info, Download, AlertCircle, CreditCard, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = await getEntityBySlug('admit_cards', slug) as AdmitCard | null;
  
  if (!card) {
    return { title: 'Admit Card Not Found' };
  }

  const title = `${card.title} - Admit Card Download | True Jobs India`;
  const description = `Download ${card.title} admit card. Check exam date, timing and venue. Important instructions for ${card.examName} candidates.`;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function AdmitCardDetailPage({ params }: Props) {
  const { slug } = await params;
  const card = await getEntityBySlug('admit_cards', slug) as AdmitCard | null;

  if (!card) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6 -ml-4 text-muted-foreground hover:text-primary">
          <Link href="/admit-cards">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admit Cards
          </Link>
        </Button>

        {/* Header */}
        <div className="rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-800 text-white p-8 shadow-xl">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            {card.title}
          </h1>
          <div className="flex flex-wrap gap-6 text-purple-100 text-sm font-medium">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
              <Building2 className="w-4 h-4" />
              {card.examName}
            </div>
            {card.examDate && (
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                <Calendar className="w-4 h-4" />
                Exam Date: {card.examDate}
              </div>
            )}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">
            {/* Release Details */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold flex items-center gap-2 mb-4 text-lg">
                <Info className="w-5 h-5 text-purple-600" />
                Release Details
              </h3>
              <div className="space-y-3">
                <p className="text-sm flex justify-between">
                  <span className="text-muted-foreground">Available from:</span>
                  <span className="font-semibold text-foreground">{card.releaseDate}</span>
                </p>
                <p className="text-sm flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">Released</span>
                </p>
              </div>
            </div>

            {/* Download Section */}
            <div className="bg-white border rounded-2xl p-8 text-center shadow-md border-purple-100">
              <h3 className="font-bold text-xl mb-6">Download Your Admit Card</h3>
              <Button
                size="lg"
                className="h-16 px-12 text-lg bg-purple-600 hover:bg-purple-700 shadow-lg group"
                asChild
              >
                <a href={card.downloadUrl || '#'} target="_blank" rel="noopener noreferrer">
                  <Download className="w-6 h-6 mr-2 group-hover:animate-bounce" />
                  Download Admit Card
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-4 italic">
                Keep your registration number and DOB ready for login.
              </p>
            </div>

            {/* Instructions */}
            <div className="bg-orange-50/50 border border-orange-100 rounded-2xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg text-orange-800">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                Important Instructions
              </h3>
              <ul className="space-y-3 text-sm text-orange-900/80 list-none">
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  Download and print at least two copies of the admit card (prefer color print).
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  Check exam date, timing and venue carefully.
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  Carry valid original photo ID proof (Aadhar/Voter/Driving License).
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 shrink-0" />
                  Reach exam center 60-90 minutes before reporting time.
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-8">
            {/* Exam Info */}
            <div className="bg-white border rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                <CreditCard className="w-5 h-5 text-purple-600" />
                Exam Information
              </h3>
              <div className="space-y-4 text-sm">
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-muted-foreground mb-1">Exam Name</p>
                  <p className="font-bold text-slate-800">{card.examName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Category</p>
                  <p className="font-bold text-slate-800 uppercase">{card.category}</p>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-green-50/30 border border-green-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg text-green-800">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Exam Day Checklist
              </h3>
              <ul className="space-y-3 text-sm text-green-900/80">
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-green-400 rounded flex items-center justify-center text-[10px]">✓</div>
                  Admit Card print copy
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-green-400 rounded flex items-center justify-center text-[10px]">✓</div>
                  Valid photo ID proof
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-green-400 rounded flex items-center justify-center text-[10px]">✓</div>
                  Two passport size photos
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 border border-green-400 rounded flex items-center justify-center text-[10px]">✓</div>
                  Blue/Black ball pen
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
