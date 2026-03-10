
import { KeySquare } from 'lucide-react';

export function Header() {
  return (
    <section className="bg-orange-500/5 py-12 border-b border-orange-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-orange-500 rounded-2xl text-white shadow-lg shadow-orange-500/30">
            <KeySquare className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">
              Exam Answer Keys
            </h1>
            <p className="text-orange-800/80 font-medium mt-1">
              Download official & provisional keys for all competitive exams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
