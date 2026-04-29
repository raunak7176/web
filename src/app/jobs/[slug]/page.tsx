import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJobBySlug } from "@/lib/db";
import { Calendar, CreditCard, Users, ExternalLink, MapPin, Building, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug) as any;

  if (!job) {
    return {
      title: "Job Not Found | True Jobs India",
    };
  }

  return {
    title: job.metaTitle || job.title || "Job Detail | True Jobs India",
    description: job.metaDesc || job.shortDesc || `Apply for ${job.title} by ${job.authority}.`,
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = await getJobBySlug(slug) as any;

  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Button */}
        <Link 
          href="/jobs" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors group mb-2"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to All Jobs
        </Link>

        {/* TOP CARD / HEADER */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-6 transition-all hover:shadow-md">
          <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight uppercase tracking-tight">
            {job.title}
          </h1>
          
          <div className="flex flex-wrap gap-3 items-center">
            {job.authority && (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-orange-50 text-orange-700 border border-orange-100 uppercase tracking-wider">
                <Building className="w-3.5 h-3.5" />
                {job.authority}
              </span>
            )}
            {job.state && (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                {job.state}
              </span>
            )}
          </div>
        </div>

        {/* IMPORTANT DATES & APPLICATION FEE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Important Dates */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md">
            <div className="bg-blue-600 px-5 py-4 flex items-center gap-2 text-white">
              <Calendar className="w-5 h-5" />
              <h2 className="font-bold text-lg tracking-wide">Important Dates</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {job.dates && job.dates.length > 0 ? (
                    job.dates.map((d: any, i: number) => (
                      <tr key={i} className="border-b border-slate-100 last:border-none odd:bg-slate-50/30 hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-5 text-sm font-semibold text-slate-600">{d.title}</td>
                        <td className="py-4 px-5 text-sm font-black text-red-600">{d.value}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-4 px-5 text-sm text-slate-400 text-center" colSpan={2}>No dates specified</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Application Fee */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md">
            <div className="bg-orange-500 px-5 py-4 flex items-center gap-2 text-white">
              <CreditCard className="w-5 h-5" />
              <h2 className="font-bold text-lg tracking-wide">Application Fee</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {job.fees && job.fees.length > 0 ? (
                    job.fees.map((f: any, i: number) => (
                      <tr key={i} className="border-b border-slate-100 last:border-none odd:bg-slate-50/30 hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-5 text-sm font-semibold text-slate-600">{f.category}</td>
                        <td className="py-4 px-5 text-sm font-black text-slate-800">₹ {f.amount}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="py-4 px-5 text-sm text-slate-400 text-center" colSpan={2}>No fee details specified</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* VACANCY DETAILS */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md">
          <div className="bg-blue-800 px-5 py-4 flex items-center gap-2 text-white justify-center uppercase tracking-widest">
            <Users className="w-5 h-5" />
            <h2 className="font-bold text-lg">Vacancy Details</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 text-sm font-bold text-slate-700 border-r border-slate-200">Post Name</th>
                  <th className="py-3.5 px-5 text-sm font-bold text-slate-700 border-r border-slate-200">Total Post</th>
                  <th className="py-3.5 px-5 text-sm font-bold text-slate-700">Eligibility</th>
                </tr>
              </thead>
              <tbody>
                {job.vacancies && job.vacancies.length > 0 ? (
                  job.vacancies.map((v: any, i: number) => (
                    <tr key={i} className="border-b border-slate-100 last:border-none hover:bg-slate-50 transition-all">
                      <td className="py-4 px-5 text-sm font-bold text-blue-700 border-r border-slate-100">{v.postName}</td>
                      <td className="py-4 px-5 text-sm font-black text-slate-950 border-r border-slate-100">{v.total}</td>
                      <td className="py-4 px-5 text-sm text-slate-600 leading-relaxed text-left">{v.eligibility}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-4 px-5 text-sm text-slate-400" colSpan={3}>No vacancy details specified</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* IMPORTANT LINKS */}
        {job.links && job.links.length > 0 && (
          <div className="space-y-6 pt-6">
            <h2 className="text-xl font-black text-center text-slate-800 uppercase tracking-wider flex items-center justify-center gap-2">
              <span>🔗</span> Important Useful Links
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {job.links.map((link: any, i: number) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-5 bg-blue-50/50 border-2 border-blue-100/80 rounded-2xl hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-lg transition-all duration-300 group"
                >
                  <span className="font-black uppercase italic tracking-tight text-blue-900 group-hover:text-white transition-colors">
                    {link.title}
                  </span>
                  <span className="flex items-center gap-1 bg-white text-blue-600 px-4 py-2 rounded-xl font-bold text-xs group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-sm">
                    Click Here
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER MESSAGE */}
        <div className="bg-slate-100 p-6 rounded-3xl text-center text-xs text-slate-500 font-bold uppercase tracking-widest border border-slate-200/50">
          Copyright © True Jobs India - Your Trusted Job Portal
        </div>

      </div>
    </main>
  );
}
