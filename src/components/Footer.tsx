
import Link from 'next/link';
import { Compass, Mail, Github, Twitter, Facebook, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-white border-t pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-8">
              <div className="bg-primary p-2 rounded-xl shadow-lg shadow-blue-100">
                <Compass className="w-7 h-7 text-white" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight text-primary">
                JobCompass <span className="text-accent">Pro</span>
              </span>
            </Link>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              True Jobs India's premium job portal. We provide verified and real-time alerts for all government examinations, results, and scholarship programs.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Facebook, Github].map((Icon, i) => (
                <button key={i} className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-muted-foreground hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-900">Explore Portal</h4>
            <ul className="space-y-4">
              {[
                { name: 'Latest Jobs', href: '/jobs' },
                { name: 'Exam Results', href: '/results' },
                { name: 'Admit Cards', href: '/admit-cards' },
                { name: 'Answer Keys', href: '/answer-keys' },
                { name: 'Syllabus', href: '/syllabus' },
                { name: 'Scholarships', href: '/scholarships' }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-3 group-hover:bg-accent transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-900">Support & Info</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Help Center', href: '/help' },
                { name: 'Contact Us', href: '/contact' },
                { name: 'Terms of Use', href: '/terms' },
                { name: 'Privacy Policy', href: '/privacy' },
                { name: 'Disclaimer', href: '/disclaimer' }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-900">Stay Alert</h4>
            <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
              <p className="text-sm text-gray-600 font-bold mb-4">Subscribe to our Telegram for 24/7 Live Job Alerts!</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-2xl shadow-lg" asChild>
                <Link href="#" target="_blank">Join Telegram <ExternalLink className="w-4 h-4 ml-2" /></Link>
              </Button>
              <div className="mt-6">
                 <p className="text-[10px] text-muted-foreground font-medium mb-3 uppercase tracking-wider">Email Newsletter</p>
                 <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="bg-white border border-gray-200 text-sm p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <button className="bg-gray-900 text-white text-sm px-4 rounded-xl font-bold">Join</button>
                  </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-muted-foreground font-medium">
            © {new Date().getFullYear()} JobCompass Pro (True Jobs India). Designed with ❤️ for aspirants.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
             <Link href="/disclaimer" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary">Disclaimer</Link>
             <Link href="/privacy" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary">Privacy</Link>
             <Link href="/terms" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary">Terms</Link>
          </div>
        </div>
        <div className="mt-8 text-center">
           <p className="text-[10px] text-gray-400 max-w-3xl mx-auto leading-relaxed uppercase tracking-widest">
            Disclaimer: We are not a government agency. Information provided is for educational purposes. All logos and trademarks are the property of their respective owners. Please verify details on official department websites.
          </p>
        </div>
      </div>
    </footer>
  );
}
