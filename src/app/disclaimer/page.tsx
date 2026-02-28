
import { AlertTriangle } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-red-100 rounded-2xl text-red-600">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-gray-900">Disclaimer</h1>
        </div>
        
        <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
          <p className="font-bold text-gray-900">Please read this disclaimer carefully before using JobCompass Pro.</p>
          
          <p>
            The information provided on <span className="text-primary font-bold">JobCompass Pro</span> (True Jobs India) is for general informational and educational purposes only. While we endeavor to keep the information up-to-date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information contained on the website.
          </p>

          <h2 className="text-xl font-bold text-gray-900 pt-4">Not a Government Entity</h2>
          <p>
            JobCompass Pro is <span className="text-red-600 font-bold underline">NOT</span> associated with any government department, ministry, or organization. We are an independent informational portal. Any reliance you place on such information is therefore strictly at your own risk.
          </p>

          <h2 className="text-xl font-bold text-gray-900 pt-4">Official Verification</h2>
          <p>
            We strongly advise all users to cross-verify all information with official government gazettes or departmental websites before applying for any job or making any decisions. We are not responsible for any errors or omissions in the content.
          </p>

          <h2 className="text-xl font-bold text-gray-900 pt-4">External Links</h2>
          <p>
            Through this website, you are able to link to other websites which are not under the control of JobCompass Pro. We have no control over the nature, content, and availability of those sites.
          </p>
        </div>
      </div>
    </div>
  );
}
