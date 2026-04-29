import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/lib/db";
import { Key, Calendar, AlertTriangle, Download, FileText, CheckCircle, HelpCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getEntityBySlug('answer_keys', slug) as any;

  if (!data) {
    return {
      title: "Answer Key Not Found | True Jobs India",
    };
  }

  return {
    title: `${data.metaTitle || data.title} | True Jobs India`,
    description: data.metaDesc || data.shortDesc || `Check official answer key for ${data.title}. Raise objections if any before the deadline.`,
  };
}

export default async function AnswerKeyDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = await getEntityBySlug('answer_keys', slug) as any;

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50/50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Button */}
        <Link 
          href="/answer-keys" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors group mb-2"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to All Answer Keys
        </Link>

        {/* HERO SECTION */}
        <div className="text-center space-y-4 border-b-4 border-emerald-500 pb-10 bg-emerald-50/30 rounded-t-3xl p-6 md:p-8 shadow-sm border border-slate-100">
          <div className="flex justify-center mb-2">
            <div className="bg-emerald-600 p-3.5 rounded-full shadow-lg transition-transform hover:scale-110 duration-300">
              <Key className="text-white w-8 h-8" />
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 uppercase leading-tight tracking-tight">
            {data.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 items-center">
            {data.keyType && (
              <span className="bg-emerald-700 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm italic">
                {data.keyType} Key
              </span>
            )}
            {data.authority && (
              <span className="bg-white border border-emerald-200 text-emerald-700 px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm">
                {data.authority}
              </span>
            )}
          </div>
        </div>

        {/* OBJECTION DEADLINE ALERT */}
        <div className="bg-red-50 border border-red-200 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-4 z-10">
            <div className="bg-red-500 p-3 rounded-2xl animate-pulse">
              <AlertTriangle className="text-white w-6 h-6" />
            </div>
            <div>
              <h3 className="text-red-600 font-black uppercase text-xs tracking-widest mb-1">Objection Last Date</h3>
              <p className="text-2xl font-black text-red-900 leading-none">{data.objectionEnd || "Check Official Site"}</p>
            </div>
          </div>
          <div className="text-right z-10 flex flex-col items-center md:items-end">
            <p className="text-[10px] font-bold text-red-400 uppercase mb-1 tracking-wider">Objection Fee</p>
            <span className="bg-red-600 text-white px-4 py-1.5 rounded-full font-black text-sm italic shadow-sm">
              ₹ {data.objectionFee || "0"}/-
            </span>
          </div>
          <div className="absolute right-0 top-0 opacity-5 rotate-12 scale-150 pointer-events-none text-red-600">
            <AlertTriangle size={120} />
          </div>
        </div>

        {/* EXAM & KEY INFO GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Exam Date", val: data.examDate || "N/A", icon: <Calendar size={16}/>, color: "text-blue-600" },
            { label: "Release Date", val: data.releaseDate || "N/A", icon: <FileText size={16}/>, color: "text-emerald-600" },
            { label: "Exam Shift", val: data.shift || "All", icon: <CheckCircle size={16}/>, color: "text-purple-600" },
            { label: "Paper Code", val: data.paperCode || "N/A", icon: <Key size={16}/>, color: "text-orange-600" },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl text-center shadow-sm hover:shadow-md transition-all">
              <div className={`flex justify-center mb-2 ${item.color}`}>{item.icon}</div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-wider">{item.label}</p>
              <p className={`text-sm font-extrabold ${item.color}`}>{item.val}</p>
            </div>
          ))}
        </div>

        {/* OBJECTION PROCESS SECTION */}
        <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 hover:shadow-sm transition-all">
          <h2 className="text-lg font-extrabold text-slate-800 uppercase flex items-center gap-3 mb-4 tracking-tight">
            <HelpCircle className="text-orange-500 w-6 h-6" /> How to challenge the Key?
          </h2>
          <p className="text-slate-600 text-sm font-medium leading-relaxed italic">
            {data.howToObject || "Follow the official link provided below to raise objections against the provisional answer key."}
          </p>
        </div>

        {/* QA PREVIEW TABLE (IF EXISTS) */}
        {data.qaTable && data.qaTable.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xs font-black uppercase tracking-[0.15em] text-slate-400 text-center">Short QA Preview</h2>
            <div className="max-w-md mx-auto border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-emerald-600 text-white">
                  <tr>
                    <th className="py-3 px-5 text-left font-bold">Q. No</th>
                    <th className="py-3 px-5 text-right font-bold">Correct Option</th>
                  </tr>
                </thead>
                <tbody>
                  {data.qaTable.map((row: any, i: number) => (
                    <tr key={i} className="border-b border-slate-100 last:border-none odd:bg-emerald-50/20 hover:bg-emerald-50/50 transition-colors">
                      <td className="py-3 px-5 font-bold text-slate-600">Question {row.qNo}</td>
                      <td className="py-3 px-5 text-right font-black text-emerald-700">{row.ans}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HOW TO DOWNLOAD */}
        {data.steps && data.steps.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-2">Steps to Download Answer Key</h2>
            <div className="space-y-4">
              {data.steps.map((step: any, i: number) => (
                <div key={i} className="flex gap-4 items-start group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200">
                  <span className="bg-emerald-100 text-emerald-600 w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-inner">
                    {i + 1}
                  </span>
                  <p className="text-slate-600 font-bold text-sm leading-relaxed pt-1.5">{step.step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* IMPORTANT LINKS SECTION */}
        {data.links && data.links.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="text-center font-black uppercase tracking-[0.2em] text-slate-400 text-[10px]">Official Download Links</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.links.map((link: any, i: number) => (
                <a 
                  key={i} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-5 bg-white border-2 border-emerald-100 text-emerald-700 rounded-2xl hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-sm hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-50 p-2 rounded-xl group-hover:bg-emerald-500/30 transition-colors">
                      <Download className="w-5 h-5 text-emerald-600 group-hover:text-white"/>
                    </div>
                    <span className="font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">
                      {link.title}
                    </span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-600 px-3 py-1.5 rounded-xl font-black text-[10px] group-hover:bg-white group-hover:text-emerald-600 shadow-inner transition-colors">
                    PDF
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="bg-slate-100 p-6 rounded-3xl text-center text-xs text-slate-500 font-bold uppercase tracking-widest border border-slate-200/50">
          Copyright © True Jobs India - Answer Key Portal
        </div>

      </div>
    </main>
  );
}
