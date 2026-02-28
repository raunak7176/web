import { Hero } from '@/components/Hero';
import { ContentSection } from '@/components/ContentSection';

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <ContentSection 
          title="Latest Government Jobs" 
          category="jobs" 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ContentSection 
            title="Results" 
            category="results" 
          />
          <ContentSection 
            title="Admit Cards" 
            category="admit_cards" 
          />
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-primary/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-12 col-span-1">
              <ContentSection 
                title="Syllabus" 
                category="syllabus" 
              />
            </div>
            <div className="space-y-12 col-span-2">
              <div className="grid grid-cols-1 gap-12">
                <ContentSection 
                  title="Answer Keys" 
                  category="answer_keys" 
                />
                <ContentSection 
                  title="Scholarships" 
                  category="scholarships" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust banner */}
      <section className="mt-20 py-16 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold mb-6">Join Over 500,000+ Students</h2>
          <p className="text-white/70 text-lg mb-8">
            Get instant notifications on your mobile for every new job post, result, and scholarship alert. Subscribe to our official Telegram channel today.
          </p>
          <button className="bg-accent hover:bg-accent/90 text-primary font-bold px-10 py-4 rounded-2xl transition-all shadow-lg text-lg">
            Join Telegram Channel
          </button>
        </div>
      </section>
    </div>
  );
}
