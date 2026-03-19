
export default function TermsPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-headline font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
          <p>Effective Date: January 1, 2024</p>
          <section>
            <h2 className="text-xl font-bold text-gray-900">1. Acceptance of Terms</h2>
            <p>By accessing True Jobs India (the "Portal"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Portal.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-900">2. Description of Service</h2>
            <p>True Jobs India is an informational portal providing updates on government jobs, results, and education. We are not a government agency and do not conduct recruitments.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-900">3. User Conduct</h2>
            <p>You agree to use the portal for personal, non-commercial use only. Any attempt to scrape data, disrupt services, or post malicious links is strictly prohibited.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-gray-900">4. Intellectual Property</h2>
            <p>The content, logos, and design of this portal are the property of True Jobs India. However, official government notifications remain the property of their respective departments.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
