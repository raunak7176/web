import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/lib/db";
import { Trophy, Calendar, CheckCircle, ExternalLink, School, Building, ClipboardList, ArrowLeft } from "lucide-react";
import Link from "next/link";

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
    title: `${result.metaTitle || result.title} | True Jobs India`,
    description: result.metaDesc || result.shortDesc || `Check the ${result.title} exam results, cutoff marks, and steps to download.`,
  };
}

export default async function ResultDetailPage({ params }: Props) {
  const { slug } = await params;
  const result = await getEntityBySlug('results', slug) as any;

  if (!result) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50/50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Button */}
        <Link 
          href="/results" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors group mb-2"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to All Results
        </Link>

        {/* HERO SECTION */}
        <div className="text-center space-y-4 border-b-4 border-yellow-400 pb-10 bg-gradient-to-b from-green-50 via-yellow-50/30 to-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
          <div className="flex justify-center mb-2">
            <div className="bg-yellow-400 p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 duration-300">
              <Trophy className="text-slate-900 w-8 h-8" />
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
            {result.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 items-center">
            {result.organization && (
              <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm">
                {result.organization}
              </span>
            )}
            {result.resultStatus && (
              <span className="bg-green-100 text-green-700 border border-green-200 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                {result.resultStatus}
              </span>
            )}
          </div>
        </div>

        {/* SUMMARY STATS CARD */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Appeared", val: result.appearedCandidates || "N/A", color: "text-blue-600" },
            { label: "Passed", val: result.passedCandidates || "N/A", color: "text-green-600" },
            { label: "Pass %", val: result.passPercentage || "N/A", color: "text-purple-600" },
            { label: "Exam Date", val: result.examDate || "N/A", color: "text-orange-600" },
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl text-center shadow-sm hover:shadow-md transition-all">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-wider">{stat.label}</p>
              <p className={`text-xl font-extrabold ${stat.color}`}>{stat.val}</p>
            </div>
          ))}
        </div>

        {/* CONDITIONAL BOARD INFO */}
        {result.resultSubType === "board_result" && (
          <div className="bg-slate-900 text-white p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700">
                <School className="text-yellow-400 w-8 h-8" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Class / Stream</p>
                <h3 className="text-lg md:text-xl font-black uppercase text-slate-100">
                  {result.boardClass} - {result.boardStream}
                </h3>
              </div>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Session</p>
              <h3 className="text-lg md:text-xl font-black text-yellow-400">{result.session || "2024-25"}</h3>
            </div>
          </div>
        )}

        {/* CONDITIONAL JOB INFO */}
        {result.resultSubType === "job_result" && (
          <div className="bg-blue-950 text-white p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="bg-blue-900 p-3 rounded-2xl border border-blue-800">
                <Building className="text-orange-400 w-8 h-8" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category / Authority</p>
                <h3 className="text-lg md:text-xl font-black uppercase text-slate-100">
                  {result.category} {result.authority && `- ${result.authority}`}
                </h3>
              </div>
            </div>
            {result.postCount && (
              <div className="sm:text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Posts</p>
                <h3 className="text-lg md:text-xl font-black text-orange-400">{result.postCount}</h3>
              </div>
            )}
          </div>
        )}

        {/* CUT-OFF & DATES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Cut-off Marks */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <ClipboardList className="text-emerald-600 w-5 h-5" />
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-600">Cut-Off Marks</h2>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-5 text-left font-bold text-slate-600">Category</th>
                    <th className="py-3.5 px-5 text-right font-bold text-slate-600">Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {result.cutoffTable && result.cutoffTable.length > 0 ? (
                    result.cutoffTable.map((c: any, i: number) => (
                      <tr key={i} className="border-b border-slate-100 last:border-none odd:bg-slate-50/20 hover:bg-yellow-50/30 transition-colors">
                        <td className="py-3.5 px-5 font-bold text-slate-700 uppercase">{c.category}</td>
                        <td className="py-3.5 px-5 text-right font-black text-emerald-600">{c.score}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-4 px-5 text-slate-400 text-center text-xs" colSpan={2}>No cutoff details available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Important Dates */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <Calendar className="text-blue-600 w-5 h-5" />
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-600">Important Dates</h2>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-5 text-left font-bold text-slate-600">Event</th>
                    <th className="py-3.5 px-5 text-right font-bold text-slate-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {result.importantDates && result.importantDates.length > 0 ? (
                    result.importantDates.map((d: any, i: number) => (
                      <tr key={i} className="border-b border-slate-100 last:border-none odd:bg-slate-50/20 hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-slate-700">{d.title}</td>
                        <td className="py-3.5 px-5 text-right font-bold text-red-500">{d.value}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-4 px-5 text-slate-400 text-center text-xs" colSpan={2}>No dates available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* HOW TO CHECK SECTION */}
        {result.checkSteps && result.checkSteps.length > 0 && (
          <div className="bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-[2rem] space-y-6 hover:shadow-sm transition-all">
            <h2 className="text-lg font-extrabold text-slate-800 uppercase flex items-center gap-3">
              <CheckCircle className="text-emerald-600" /> How to Check Result?
            </h2>
            <ul className="space-y-4">
              {result.checkSteps.map((step: any, i: number) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="bg-white border border-slate-200 shadow-sm w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-blue-600 shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-slate-600 font-medium leading-relaxed pt-1">{step.step}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* DIRECT LINKS SECTION */}
        {result.links && result.links.length > 0 && (
          <div className="space-y-6 pt-4">
            <h2 className="text-center font-black uppercase tracking-[0.15em] text-slate-400 text-xs">Direct Links to Check Result</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.links.map((link: any, i: number) => (
                <a 
                  key={i} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-2xl hover:shadow-xl hover:scale-[1.01] transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-xl group-hover:bg-white/30 transition-colors shadow-inner">
                      <ExternalLink className="w-5 h-5 text-white"/>
                    </div>
                    <span className="font-bold uppercase text-sm tracking-wide">{link.title}</span>
                  </div>
                  <span className="bg-yellow-400 text-yellow-950 px-3.5 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-sm">Link Active</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="bg-slate-100 p-6 rounded-3xl text-center text-xs text-slate-500 font-bold uppercase tracking-widest border border-slate-200/50">
          Copyright © True Jobs India - Results & Merit Portal
        </div>

      </div>
    </main>
  );
}
