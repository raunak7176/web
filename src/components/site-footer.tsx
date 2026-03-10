import Link from 'next/link'
import { Home, Send, Instagram, Youtube, Facebook } from 'lucide-react'
import { Button } from '@/components/ui/button'

const footerLinks = {
  quickLinks: [
    { name: 'Latest Jobs', href: '/jobs' },
    { name: 'Exam Results', href: '/results' },
    { name: 'Admit Cards', href: '/admit-cards' },
    { name: 'Answer Keys', href: '/answer-keys' },
    { name: 'Syllabus', href: '/syllabus' },
    { name: 'Scholarships', href: '/scholarships' }
  ],
  resources: [
    { name: 'About Us', href: '/about' },
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Terms of Use', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Disclaimer', href: '/disclaimer' }
  ],
  socials: [
    { icon: Send, href: '#', label: 'Telegram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ],
}

export function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-white border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-primary p-2.5 rounded-xl shadow-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight text-white">
                True Jobs India
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
            {"भारत का सबसे भरोसेमंद सरकारी नौकरी पोर्टल. We provide the latest updates on Sarkari Naukri, Results, and more."}
            </p>
            <div className="flex space-x-3">
              {footerLinks.socials.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 hover:bg-primary hover:text-white transition-all">
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-base mb-6 text-gray-200">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-base mb-6 text-gray-200">Company</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-base mb-6 text-gray-200">Have Questions?</h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Our team is here to help. For any support or inquiries, feel free to reach out to us.
            </p>
            <Button variant="outline" className="w-full font-bold bg-gray-700 border-gray-600 hover:bg-gray-600" asChild>
              <Link href="/contact">
                <Send className="w-4 h-4 mr-2" />
                Contact Support
              </Link>
            </Button>
          </div>
        </div>
        
        <div className="border-t border-gray-700 py-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-500 font-medium text-center md:text-left">
            © {new Date().getFullYear()} True Jobs India. All Rights Reserved. Not affiliated with any government body.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
             <Link href="/disclaimer" className="text-xs font-medium text-gray-500 hover:text-white">Disclaimer</Link>
             <Link href="/privacy" className="text-xs font-medium text-gray-500 hover:text-white">Privacy</Link>
             <Link href="/terms" className="text-xs font-medium text-gray-500 hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
