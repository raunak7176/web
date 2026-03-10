
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle, ChevronRight } from 'lucide-react';

export function RaiseObjectionSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="bg-amber-500 text-white rounded-full p-5 flex-shrink-0">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-amber-900 mb-2">
              Found a Discrepancy?
            </h3>
            <p className="text-amber-800/90 leading-relaxed mb-6">
              If you find any incorrect answers in the official key, you can challenge it. Most exam boards provide a window to raise objections. Follow the official guidelines carefully.
            </p>
            <Button asChild className="font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-lg shadow-amber-200">
              <Link href="/help">
                Learn More
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
