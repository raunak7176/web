
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Archive, Search } from 'lucide-react';

export function PreviousAnswerKeys() {
  return (
    <section className="bg-gray-50/70 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl border p-10">
          <div className="bg-gray-100 p-4 rounded-full inline-block mb-5">
            <Archive className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Looking for Older Keys?
          </h3>
          <p className="text-gray-500 max-w-xl mx-auto mb-6">
            Our archives contain answer keys from previous years for a wide range of examinations. Use the search to find what you're looking for.
          </p>
          <Button asChild variant="outline" className="font-bold border-gray-300">
            <Link href="/search?q=answer%20key">
              <Search className="w-4 h-4 mr-2" />
              Search Archives
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
