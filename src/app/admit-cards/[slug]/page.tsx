import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEntityBySlug } from "@/lib/db";
import { Ticket, Calendar, Clock, Download, Info, ExternalLink, AlertTriangle, CheckCircle2, ArrowLeft, Globe } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getEntityBySlug('admit_cards', slug) as any;

  if (!data) {
    return {
      title: "Admit Card Not Found | True Jobs India",
    };
  }

  return {
    title: `${data.metaTitle || data.title} | True Jobs India`,
    description: data.metaDesc || data.shortDesc || `Download the ${data.title} admit card, check exam dates, timing, and venue details.`,
  };
}

export default async function AdmitCardDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = await getEntityBySlug('admit_cards', slug) as any;

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50/50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Button */}
        <Link 
          href="/admit-cards" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors group mb-2"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to All Admit Cards
        </Link>

        {/* ADMIT CARD HEADER */}
        <div className="text-center space-y-4 border-b-4 border-blue-600 pb-10 bg-blue-50/50 rounded-t-3xl p-6 md:p-8 relative overflow-hidden border border-slate-100 shadow-sm">
          <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none">
            <Ticket size={140} className="rotate-12 text-blue-900" />
          </div>
          <div className="flex justify-center mb-2">
            <div className="bg-blue-600 p-3.5 rounded-2xl shadow-xl transition-transform hover:scale-105">
              <Download className="text-white w-7 h-7" />
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 uppercase leading-tight tracking-tight max-w-2xl mx-auto">
            {data.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 items-center">
            {data.organization && (
              <span className="bg-blue-800 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm">
                {data.organization}
              </span>
            )}
            {data.status && (
              <span className={`px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm ${data.status === 'Released' ? 'bg-green-600 text-white' : 'bg-orange-500 text-white'}`}>
                {data.status}
              </span>
            )}
          </div>
        </div>

        {/* EXAM QUICK INFO GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Exam Date", val: data.examDate || "Soon", icon: <Calendar className="w-4.5 h-4.5" />, color: "text-blue-600" },
            { label: "Exam Mode", val: data.examMode || "Online", icon: <Globe className="w-4.5 h-4.5" />, color: "text-indigo-600" },
            { label: "Duration", val: data.duration || "N/A", icon: <Clock className="w-4.5 h-4.5" />, color: "text-orange-600" },
            { label: "Neg. Marking", val: data.negativeMarking || "No", icon: <Info className="w-4.5 h-4.5" />, color: "text-red-600" },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl text-center shadow-sm hover:shadow-md transition-all">
              <div className={`flex justify-center mb-2.5 ${item.color}`}>{item.icon}</div>
              <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-wider">{item.label}</p>
              <p className={`text-sm font-extrabold ${item.color}`}>{item.val}</p>
            </div>
          ))}
        </div>

        {/* REQUIRED DOCUMENTS SECTION */}
        <div className="bg-slate-950 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden border border-slate-800">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <CheckCircle2 className="text-green-400 w-40 h-40 translate-x-10 translate-y-10" />
          </div>
          <div className="relative z-10">
            <h2 className="text-lg font-black uppercase tracking-wider mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-green-400 w-6 h-6" /> Required to Download
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Registration Number", req: data.reqRegNo },
                { label: "Roll Number", req: data.reqRollNo },
                { label: "Date of Birth (DOB)", req: data.reqDOB },
                { label: "Password", req: data.reqPassword },
              ].filter(i => i.req).map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all duration-200">
                  <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-bold tracking-wide text-slate-100">{item.label}</span>
                </div>
              ))}
              {![data.reqRegNo, data.reqRollNo, data.reqDOB, data.reqPassword].some(Boolean) && (
                <div className="text-slate-400 text-sm font-medium py-2">
                  Check official portal with login credentials.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* HOW TO DOWNLOAD STEPS */}
        {data.downloadSteps && data.downloadSteps.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-2">Steps to Download Admit Card</h2>
            <div className="space-y-4">
              {data.downloadSteps.map((step: any, i: number) => (
                <div key={i} className="flex gap-4 items-start group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200">
                  <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shrink-0 shadow-inner">
                    {i + 1}
                  </span>
                  <p className="text-slate-600 font-bold text-sm leading-relaxed pt-1.5">{step.step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DOWNLOAD LINKS - THE MAIN ACTION */}
        {data.links && data.links.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <Download className="text-blue-600 w-5 h-5" />
              <h2 className="text-xs font-black uppercase text-slate-600 tracking-wider">Important Useful Links</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {data.links.map((link: any, i: number) => (
                <a 
                  key={i} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-6 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white rounded-[1.5rem] hover:shadow-blue-200/60 hover:shadow-2xl transition-all hover:-translate-y-1 duration-300 group border-b-4 border-blue-900"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-2.5 rounded-xl group-hover:bg-white/30 transition-all shadow-inner">
                      <ExternalLink className="w-5 h-5 text-white"/>
                    </div>
                    <span className="font-black uppercase tracking-wide text-sm italic">{link.title}</span>
                  </div>
                  <div className="bg-orange-500 text-white px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-wider group-hover:bg-white group-hover:text-orange-600 hover:shadow-md transition-all duration-300 shadow-sm">
                    Download Now
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* CANDIDATE INSTRUCTIONS */}
        <div className="bg-red-50/60 border-2 border-red-100 p-6 md:p-8 rounded-3xl space-y-3 hover:shadow-sm transition-all duration-200">
          <div className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-black uppercase text-xs tracking-widest">Important Instructions</h3>
          </div>
          <p className="text-red-900/80 text-sm font-medium leading-relaxed italic">
            {data.instructions || "Please carry a valid photo ID proof and a printed copy of the admit card to the exam center."}
          </p>
        </div>

        {/* FOOTER */}
        <div className="bg-slate-100 p-6 rounded-3xl text-center text-xs text-slate-500 font-bold uppercase tracking-widest border border-slate-200/50">
          Copyright © True Jobs India - Admit Card Portal
        </div>

      </div>
    </main>
  );
}
