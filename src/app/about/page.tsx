
export default function AboutPage() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-gray-900 mb-8 tracking-tight">About JobCompass Pro</h1>
        <div className="prose prose-blue prose-lg max-w-none text-gray-600 leading-relaxed">
          <p>
            JobCompass Pro (True Jobs India) is India's premier online information portal dedicated to providing accurate, 
            timely, and comprehensive updates about government job vacancies, examination results, admit cards, and scholarships.
          </p>
          <p>
            Our mission is to simplify the complex world of government recruitment and education for millions of aspirants across the country. 
            We believe that every candidate deserves access to verified information without the clutter and confusion of unverified sources.
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Our Commitment</h2>
          <ul>
            <li><strong>Accuracy:</strong> Every piece of information is cross-verified with official government gazettes and departmental websites.</li>
            <li><strong>Speed:</strong> Our dedicated team works 24/7 to ensure alerts reach you as soon as they are announced.</li>
            <li><strong>Accessibility:</strong> A clean, mobile-first interface designed to work on all devices, even with slow internet.</li>
          </ul>
          <p className="mt-12">
            Founded by a team of education enthusiasts and tech experts, JobCompass Pro has grown into a trusted community of over a million students.
          </p>
        </div>
      </div>
    </div>
  );
}
