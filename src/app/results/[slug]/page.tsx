import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/lib/db";
import { Trophy, Calendar, CheckCircle, ArrowLeft, FileText, ClipboardList, FileCheck, HelpCircle, Link2, ExternalLink, Share2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShareButton } from "@/components/ui/share-button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getEntityBySlug('results', slug) as any;

  if (!result) {
    return {
      title: "Result Not Found | True Jobs India",
    };
  }

  return {
    title: `${result.title} | True Jobs India`,
    description: result.meta_description || 
      `${result.organization || result.authority || 'Department'} ka ${result.examName || result.title} ka result declare ho gaya hai. Abhi check karo.`,
    openGraph: {
      title: result.meta_title || result.title,
      description: result.meta_description,
      url: `https://truejobsindia.com/results/${slug}`,
      siteName: 'True Jobs India',
      type: 'website',
    },
    alternates: {
      canonical: `https://truejobsindia.com/results/${slug}`
    }
  }
}

export default async function ResultDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getEntityBySlug('results', slug) as any;

  if (!result) {
    notFound();
  }

  const resultLink = result.links?.find((l: any) => l.title.toLowerCase().includes('result'))?.url || result.links?.[0]?.url || '#';

  const isNewResult = () => {
    if (!result?.createdAt) return false;
    const created = typeof result.createdAt === 'string' ? new Date(result.createdAt) : new Date(result.createdAt.seconds * 1000);
    if (isNaN(created.getTime())) return false;
    const now = new Date();
    const diffTime = now.getTime() - created.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Notified Soon';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <main className="bg-slate-50 min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalEvent",
            "name": result?.title,
            "organizer": {
              "@type": "Organization",
              "name": result?.organization || result?.authority || 'True Jobs India'
            },
            "startDate": result?.examDate || new Date().toISOString(),
            "endDate": result?.resultDate || new Date().toISOString(),
            "url": `https://truejobsindia.in/results/${slug}`
          })
        }}
      />

      <div className="max-w-4xl mx-auto px-4 pb-24 lg:pb-0 space-y-6">
        
        {/* Back Navigation */}
        <Button
          variant="ghost"
          asChild
          className="mb-4 -ml-4 text-muted-foreground hover:text-primary"
        >
          <Link href="/results">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Results
          </Link>
        </Button>

        {/* Dynamic Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {isNewResult() && (
            <span className="bg-green-600 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm animate-pulse uppercase tracking-wide">
              NEW
            </span>
          )}
          {result?.resultStatus === 'Declared' && (
            <span className="bg-emerald-600 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm uppercase tracking-wide">
              RESULT DECLARED
            </span>
          )}
        </div>

        {/* H1 Result Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 uppercase leading-tight tracking-tight">
            {result.title}
          </h1>
          <ShareButton 
            title={result.title} 
            variant="ghost" 
            className="text-slate-400 hover:text-primary hover:bg-primary/5 self-start sm:self-center" 
          />
        </div>

        {/* 🔝 TOP SECTION — RESULT SUMMARY */}
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-orange-500" />
            Result Highlights
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  { label: "Result Title", value: result?.title },
                  { label: "Organization / Board", value: result?.organization || result?.authority },
                  { label: "Exam Name", value: result?.examName || result?.title },
                  { label: "Category", value: result?.category },
                  { label: "State", value: result?.state || result?.location },
                  { label: "Result Status", value: result?.resultStatus || 'Declared' },
                  { label: "Exam Date", value: formatDate(result?.examDate) },
                  { label: "Result Date", value: formatDate(result?.resultDate) },
                  { label: "Total Appeared", value: result?.appearedCandidates },
                  { label: "Total Passed", value: result?.passedCandidates }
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

        {/* GRID CONTAINER FOR DATES & DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 📅 SECTION 1 — IMPORTANT DATES */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-500" />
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
                    { title: "Exam Date", date: result?.examDate },
                    { title: "Answer Key Release", date: result?.answerKeyDate },
                    { title: "Result Date", date: result?.resultDate }
                  ].filter(item => item.date || item.title === "Result Date").map((item, idx) => (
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

          {/* 📊 SECTION 2 — RESULT DETAILS */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-orange-500" />
              Result Details
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/3">Specification</th>
                    <th className="py-3 px-4 text-left font-bold">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {result?.resultSubType === "board_result" ? (
                    <>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Class</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.boardClass || 'N/A'}</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Stream</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.boardStream || 'N/A'}</td>
                      </tr>
                      <tr className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Pass Percentage</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.passPercentage ? `${result.passPercentage}%` : 'N/A'}</td>
                      </tr>
                    </>
                  ) : result?.resultSubType === "entrance_exam" ? (
                    <>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Rank List</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.rankListStatus || 'Declared'}</td>
                      </tr>
                      <tr className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Cutoff Released</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.cutoffStatus || 'Yes'}</td>
                      </tr>
                    </>
                  ) : (
                    <>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Post Name</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.postName || result?.title || 'N/A'}</td>
                      </tr>
                      <tr className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Total Posts</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.postCount || 'N/A'}</td>
                      </tr>
                      <tr className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-medium text-slate-600">Selected Candidates</td>
                        <td className="py-3 px-4 text-slate-800 font-bold">{result?.passedCandidates || 'N/A'}</td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* GRID CONTAINER FOR CUT-OFF & LOGIN DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 📈 SECTION 3 — CUT OFF / MERIT LIST */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-orange-500" />
              Cut-Off & Merit List
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/2">Category</th>
                    <th className="py-3 px-4 text-center font-bold">Cutoff Marks / Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {result?.cutoffTable && result.cutoffTable.length > 0 ? (
                    result.cutoffTable.map((c: any, i: number) => (
                      <tr key={i} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-600 uppercase">{c.category}</td>
                        <td className="py-3 px-4 text-center font-extrabold text-emerald-600">{c.score}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-4 px-5 text-slate-400 text-center text-xs" colSpan={2}>
                        Detailed cutoff information hasn't been disclosed yet. Refer to standard merit parameters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 📄 SECTION 5 — REQUIRED DETAILS */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-orange-500" />
              Required Login Details
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4 text-left font-bold w-1/2">Field</th>
                    <th className="py-3 px-4 text-center font-bold">Required (Yes/No)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { field: "Roll Number", required: "Yes" },
                    { field: "Date of Birth (DOB)", required: "Yes" },
                    { field: "Registration Number", required: "Yes / Optional" }
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-medium text-slate-600">{row.field}</td>
                      <td className="py-3 px-4 text-center text-slate-800 font-bold">{row.required}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 🪜 SECTION 4 — HOW TO CHECK RESULT */}
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-orange-500" />
            How to Check Result
          </h2>
          <ol className="space-y-3 list-decimal list-inside text-slate-700 font-medium">
            {result?.checkSteps && result.checkSteps.length > 0 ? (
              result.checkSteps.map((step: any, idx: number) => {
                const text = typeof step === 'string' ? step : (step?.step || step?.desc || '');
                return text ? (
                  <li key={idx} className="pl-2 leading-relaxed">
                    {text}
                  </li>
                ) : null;
              })
            ) : (
              <>
                <li className="pl-2 leading-relaxed">Visit the direct Result Link listed in the Important Links table.</li>
                <li className="pl-2 leading-relaxed">Enter mandatory information like Roll Number or Registration ID.</li>
                <li className="pl-2 leading-relaxed">Review generated scorecard metrics and download PDF copies for verification.</li>
              </>
            )}
          </ol>
        </div>

        {/* 🔗 SECTION 6 — IMPORTANT LINKS */}
        {result?.links && result.links.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Link2 className="w-5 h-5 text-orange-500" />
              Important Links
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
                  {result.links.map((link: any, idx: number) => (
                    <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-bold text-slate-700">{link.title}</td>
                      <td className="py-3 px-4 text-center">
                        <Button 
                          asChild 
                          size="sm" 
                          className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-sm transition-colors px-5"
                        >
                          <a href={link.url} target="_blank" rel="noopener noreferrer">
                            Click Here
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

        <div className="mt-12 text-center text-xs text-muted-foreground">
          <p>Disclaimer: Please double-check your scores through proper credentials. True Jobs India updates material responsibly.</p>
        </div>

      </div>

      {/* Mobile Sticky CTA */}
      <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/90 backdrop-blur-sm border-t">
        <Button asChild size="lg" className="w-full h-14 text-lg bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg transition-all">
          <a href={resultLink} target="_blank" rel="noopener noreferrer">
            Check Result
            <ExternalLink className="ml-2 h-5 w-5" />
          </a>
        </Button>
      </div>
    </main>
  );
}
