
import Link from 'next/link';
import { Compass, Mail, Youtube, Send, Instagram, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-700 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-8">
              <div className="bg-primary p-2 rounded-xl shadow-lg">
                <Home className="w-7 h-7 text-white" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight text-white">
                True Jobs <span className="text-accent">India</span>
              </span>
            </Link>
            <p className="text-base text-gray-400 leading-relaxed mb-8">
            सरकारी नौकरी का सबसे भरोसेमंद साथी
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Send, href: '#', label: 'Telegram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: Instagram, href: '#', label: 'Instagram' },
              ].map((social, i) => (
                <a key={i} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-800 text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-300">Quick Links</h4>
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
                  <Link href={link.href} className="text-sm font-medium text-gray-400 hover:text-accent transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-accent transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-300">Resources</h4>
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
                  <Link href={link.href} className="text-sm font-medium text-gray-400 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-8 text-gray-300">Contact</h4>
            <div className="bg-gray-800 p-6 rounded-[2rem] border border-gray-700">
              <p className="text-sm text-gray-300 font-bold mb-4">Get instant job alerts on WhatsApp!</p>
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold h-12 rounded-2xl shadow-lg" asChild>
                <Link href="#" target="_blank">Join WhatsApp</Link>
              </Button>
              <div className="mt-6">
                 <p className="text-[10px] text-gray-400 font-medium mb-3 uppercase tracking-wider">Email Newsletter</p>
                 <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="bg-gray-700 border border-gray-600 text-sm p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-accent/50 text-white"
                    />
                    <button className="bg-accent text-white text-sm px-4 rounded-xl font-bold">Join</button>
                  </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-500 font-medium text-center md:text-left">
            © {new Date().getFullYear()} True Jobs India. All Rights Reserved. Not affiliated with any government body.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
             <Link href="/disclaimer" className="text-[10px] uppercase tracking-widest font-bold text-gray-500 hover:text-white">Disclaimer</Link>
             <Link href="/privacy" className="text-[10px] uppercase tracking-widest font-bold text-gray-500 hover:text-white">Privacy</Link>
             <Link href="/terms" className="text-[10px] uppercase tracking-widest font-bold text-gray-500 hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
