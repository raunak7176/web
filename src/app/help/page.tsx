
'use client';

import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { HelpCircle, Search, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HelpCenterPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-gray-900 mb-6">Help Center</h1>
          <p className="text-gray-500 text-lg font-medium">Find answers to frequently asked questions</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 mb-12">
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "How do I download an admit card?", a: "To download an admit card, navigate to the 'Admit Cards' section, find your exam, click 'Details', and use the 'Download Now' button which will redirect you to the official portal." },
              { q: "Is True Jobs India a government website?", a: "No, we are an independent portal providing news and updates about government recruitments. We are not affiliated with any government agency." },
              { q: "How can I get daily job alerts?", a: "You can join our official Telegram channel for instant notifications on your mobile. Link is available on the homepage." },
              { q: "What should I do if a link is not working?", a: "Links to government sites sometimes break due to high traffic. Try clearing your browser cache or wait for a few minutes. If the problem persists, please contact us." },
              { q: "Are there any charges for using this portal?", a: "No, all services on True Jobs India are 100% free of cost for all students." }
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b-gray-100 py-2">
                <AccordionTrigger className="text-left font-bold text-gray-900 hover:text-primary transition-colors">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-600 rounded-3xl p-8 text-white">
            <MessageSquare className="w-10 h-10 mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Still need help?</h3>
            <p className="text-blue-100 mb-6">Our support team is available Monday to Friday to assist you with any queries.</p>
            <Button variant="outline" className="bg-white text-blue-600 hover:bg-blue-50 border-none rounded-xl" asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
          <div className="bg-orange-500 rounded-3xl p-8 text-white">
            <Search className="w-10 h-10 mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Search Jobs</h3>
            <p className="text-orange-50 mb-6">Can't find a specific recruitment? Use our smart search tool.</p>
            <Button variant="outline" className="bg-white text-orange-600 hover:bg-orange-50 border-none rounded-xl" asChild>
              <Link href="/jobs">Browse Jobs</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
