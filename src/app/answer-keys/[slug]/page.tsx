import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/lib/db";
import {
  BASE_URL,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDetailMetadata,
} from "@/lib/seo-schema";
import { Trophy, Calendar, CheckCircle, ArrowLeft, FileText, ClipboardList, FileCheck, HelpCircle, Link2, Key, AlertTriangle, Share2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShareButton } from "@/components/ui/share-button";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getEntityBySlug('answer-keys', slug) as any;

  if (!data) {
    return {
      title: "Answer Key Not Found | True Jobs India",
    };
  }

  const defaultDescription = `${data.organization || data.authority || 'Department'} ne ${data.examName || data.title} ki answer key release kar di hai. Abhi download karo aur check karo.`;

  return buildDetailMetadata(data, {
    route: 'answer-keys',
    slug,
    defaultDescription,
  });
}

export default async function AnswerKeyDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = await getEntityBySlug('answer-keys', slug) as any;

  if (!data) {
    notFound();
  }

  const downloadLink = data.links?.find((l: any) => l.title.toLowerCase().includes('download') || l.title.toLowerCase().includes('key'))?.url || data.links?.[0]?.url || '#';

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Notified Soon';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const pageUrl = `${BASE_URL}/answer-keys/${slug}`;
  const articleSchema = buildArticleSchema(data, {
    url: pageUrl,
    fallbackDescription: `${data.organization || data.authority || 'Department'} ne ${data.examName || data.title} ki answer key release kar di hai.`,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: BASE_URL },
    { name: 'Answer Keys', url: `${BASE_URL}/answer-keys` },
    { name: data.title, url: pageUrl },
  ]);

  return (
    <main className="bg-slate-50 min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 pb-24 lg:pb-0 space-y-6">
        
        {/* Back Navigation */}
        <Button
          variant="ghost"
          asChild
          className="mb-4 -ml-4 text-muted-foreground hover:text-primary"
        >
          <Link href="/answer-keys">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Answer Keys
          </Link>
        </Button>

        {/* Dynamic Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {data?.keyType?.toLowerCase().includes('final') ? (
            <span className="bg-green-600 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm uppercase tracking-wide">
              FINAL ANSWER KEY
            </span>
          ) : (
            <span className="bg-orange-500 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm uppercase tracking-wide animate-pulse">
              PROVISIONAL ANSWER KEY
            </span>
          )}
          {data?.status === 'Released' && (
            <span className="bg-emerald-600 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm uppercase tracking-wide">
              RELEASED
            </span>
          )}
        </div>

        {/* H1 Answer Key Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 uppercase leading-tight tracking-tight">
            {data.title}
          </h1>
          <ShareButton 
            title={data.title} 
            variant="ghost" 
            className="text-slate-400 hover:text-primary hover:bg-primary/5 self-start sm:self-center" 
          />
        </div>

        {/* 🔝 TOP SECTION — ANSWER KEY SUMMARY */}
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Key className="w-5 h-5 text-emerald-600" />
            Answer Key Highlights
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  { label: "Answer Key Title", value: data?.title },
                  { label: "Organization / Authority", value: data?.organization || data?.authority },
                  { label: "Exam Name", value: data?.examName || data?.title },
                  { label: "Category", value: data?.category },
                  { label: "State", value: data?.state || data?.location },
                  { label: "Exam Date", value: formatDate(data?.examDate) },
                  { label: "Answer Key Release Date", value: formatDate(data?.releaseDate) },
                  { label: "Mode of Exam", value: data?.examMode || 'Online (CBT)' },
                  { label: "Answer Key Type", value: data?.keyType || 'Provisional' },
                  { label: "Status", value: data?.status || 'Released' }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-100 last:border-none">
                    <td className="py-3.5 font-medium text-slate-500 w-1/3">{row.label}</td>
                    <td className="py-3.5 font-bold text-slate-800">
                      {row.value || 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RESPONSIVE PC GRID FOR DATES & ANSWER KEY DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {/* 📅 SECTION 1 — IMPORTANT DATES */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" />
              Important Dates
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold">Event</th>
                    <th className="py-3 px-4 text-left font-bold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { title: "Exam Date", date: data?.examDate },
                    { title: "Answer Key Release", date: data?.releaseDate },
                    { title: "Objection Start", date: data?.objectionStart },
                    { title: "Objection Last Date", date: data?.objectionEnd }
                  ].filter(item => item.date || item.title.includes('Release')).map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 text-slate-700 font-medium">{item.title}</td>
                      <td className="py-3 px-4 font-bold text-slate-800">
                        {formatDate(item.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 📊 SECTION 2 — ANSWER KEY DETAILS */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              Answer Key Details
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/3">Field</th>
                    <th className="py-3 px-4 text-left font-bold">Information</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { field: "Shift", info: data?.shift || "All Shifts" },
                    { field: "Paper Code", info: data?.paperCode || "N/A" },
                    { field: "Total Questions", info: data?.totalQuestions || "N/A" },
                    { field: "Exam Mode", info: data?.examMode || "Online (CBT)" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-medium text-slate-600">{row.field}</td>
                      <td className="py-3 px-4 text-slate-800 font-bold">{row.info}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RESPONSIVE PC GRID FOR OBJECTION & REQUIRED DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          {/* ⚖️ SECTION 3 — OBJECTION DETAILS */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Objection Process
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100 mb-4">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/2">Detail</th>
                    <th className="py-3 px-4 text-left font-bold">Information</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { detail: "Objection Start Date", info: formatDate(data?.objectionStart) },
                    { detail: "Objection Last Date", info: formatDate(data?.objectionEnd) },
                    { detail: "Fee (₹)", info: data?.objectionFee ? `₹ ${data.objectionFee}` : 'N/A' },
                    { detail: "Objection Mode", info: data?.objectionMode || "Online via portal" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-medium text-slate-600">{row.detail}</td>
                      <td className="py-3 px-4 text-slate-800 font-bold">{row.info}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-slate-700 bg-red-50 border border-red-100 p-3 rounded-lg text-xs font-medium leading-relaxed">
              👉 <strong>How to raise objection:</strong> Visit the official useful links tab, authenticate with your access credentials, identify discrepancy questions, upload reference material, and clear mandatory transaction assessments.
            </div>
          </div>

          {/* 🔐 SECTION 4 — REQUIRED DETAILS */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-600" />
              Required Login Details
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/2">Field</th>
                    <th className="py-3 px-4 text-center font-bold">Required</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { field: "Registration Number", req: "Yes" },
                    { field: "Roll Number", req: "Optional" },
                    { field: "Date of Birth (DOB)", req: "Yes" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-medium text-slate-600">{row.field}</td>
                      <td className="py-3 px-4 text-center text-slate-800 font-bold">{row.req}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* 🪜 SECTION 5 — HOW TO DOWNLOAD ANSWER KEY */}
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            How to Download Answer Key
          </h2>
          <ol className="space-y-3 list-decimal list-inside text-slate-700 font-medium">
            {data?.downloadSteps && data.downloadSteps.length > 0 ? (
              data.downloadSteps.map((step: any, idx: number) => {
                const text = typeof step === 'string' ? step : (step?.step || step?.desc || '');
                return text ? (
                  <li key={idx} className="pl-2 leading-relaxed">
                    {text}
                  </li>
                ) : null;
              })
            ) : (
              <>
                <li className="pl-2 leading-relaxed">Access primary direct answer key paths located below.</li>
                <li className="pl-2 leading-relaxed">Authorize system records applying specific candidate configurations.</li>
                <li className="pl-2 leading-relaxed">Download target solution files carefully.</li>
              </>
            )}
          </ol>
        </div>

        {/* 🔗 SECTION 6 — IMPORTANT LINKS */}
        {data?.links && data.links.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Link2 className="w-5 h-5 text-emerald-600" />
              Important Useful Links
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold">Link Name</th>
                    <th className="py-3 px-4 text-center font-bold w-1/3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.links.map((link: any, idx: number) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-bold text-slate-700">{link.title}</td>
                      <td className="py-3 px-4 text-center">
                        <Button 
                          asChild 
                          size="sm" 
                          className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-sm transition-colors px-5"
                        >
                          <a href={link.url} target="_blank" rel="noopener noreferrer">
                            Download Now
                          </a>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-12 text-center text-xs text-muted-foreground pb-12">
          <p>Disclaimer: Materials hosted by official evaluation agencies. Resolve doubts appropriately.</p>
        </div>

      </div>

      {/* Mobile Sticky CTA */}
      <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/90 backdrop-blur-sm border-t">
        <Button asChild size="lg" className="w-full h-14 text-lg bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg transition-all">
          <a href={downloadLink} target="_blank" rel="noopener noreferrer">
            Download Answer Key
          </a>
        </Button>
      </div>
    </main>
  );
}
