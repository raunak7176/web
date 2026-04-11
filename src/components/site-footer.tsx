import Link from 'next/link';
import { Briefcase, Send, Youtube, Instagram, Facebook, Twitter, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Latest Jobs', href: '/jobs' },
    { name: 'Results', href: '/results' },
    { name: 'Admit Card', href: '/admit-cards' },
    { name: 'Answer Keys', href: '/answer-keys' },
    { name: 'Syllabus', href: '/syllabus' },
    { name: 'Other Exams', href: '/other-exams' },
  ],
  resources: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Help Center', href: '/help' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Disclaimer', href: '/disclaimer' },
    { name: 'Sitemap', href: '/sitemap' },
  ],
  community: [
    { name: 'Telegram Channel', href: 'https://t.me/truejobsindia_official' },
    { name: 'WhatsApp Updates', href: 'https://whatsapp.com/channel/0029Vb8MX401nozDwJ3qf22h' },
    { name: 'YouTube', href: 'https://www.youtube.com/@truejobsindia' },
    { name: 'Instagram', href: 'https://www.instagram.com/true_jobs_india' },
    { name: 'Facebook', href: '#' },
    { name: 'X (Twitter)', href: 'https://x.com/Official_true55' },
  ],
  socials: [
    { icon: Instagram, href: 'https://www.instagram.com/true_jobs_india', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: 'https://x.com/Official_true55', label: 'X' },
    { icon: Youtube, href: 'https://www.youtube.com/@truejobsindia', label: 'YouTube' },
    { icon: Send, href: 'https://t.me/truejobsindia_official', label: 'Telegram' },
    { icon: MessageSquare, href: 'https://whatsapp.com/channel/0029Vb8MX401nozDwJ3qf22h', label: 'WhatsApp' },
  ],
};

const TrueJobsFooterLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="footer-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <pattern id="grid-pattern-footer" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#eef2ff" strokeWidth="0.5" />
            </pattern>
        </defs>

        <circle cx="75" cy="75" r="75" fill="white" />
        <circle cx="75" cy="75" r="75" fill="url(#grid-pattern-footer)" />
        <circle cx="75" cy="75" r="72" stroke="url(#footer-ring-grad)" strokeWidth="6" />

        <g transform="translate(0, -5)">
            <path d="M52 75 l20 20 l35 -40" stroke="#34d399" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M82 55 l25 -25" stroke="#34d399" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M52 75 l20 -30" stroke="#2563eb" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="72" cy="40" r="8" fill="#2563eb" />
        </g>
        
        <text x="75" y="105" textAnchor="middle" fontFamily="var(--font-headline), sans-serif" fontSize="15" fontWeight="bold" fill="#0A2540">TRUE JOBS</text>
        <text x="75" y="125" textAnchor="middle" fontFamily="var(--font-headline), sans-serif" fontSize="15" fontWeight="bold" fill="#0A2540">INDIA</text>
        
        <g fill="#2563eb" transform="scale(0.8) translate(19, 158)">
             <path d="M14 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4zm-2-2h4v2h-4V2z"/>
             <g transform="translate(30,0)">
                <path d="M22 10v6.09c0 3.39-2.94 6.2-6.5 6.82-1.2.21-2.43.3-3.69.3s-2.49-.09-3.69-.3C4.94 22.29 2 19.48 2 16.09V10l10-5 10 5zm-10-3.18L5.91 9 12 10.92 18.09 9 12 6.82zM19 16.09c0 1.25-.83 2.39-2.05 2.8A5.99 5.99 0 0 1 12 19c-.83 0-1.63-.09-2.31-.25-.4-.07-.76-.17-1.07-.29-1.03-.4-1.57-1.3-1.57-2.37V11.4l7 3.5v3.19z"/>
             </g>
             <g transform="translate(60, 0)">
                <path d="M17 2H7c-1.1 0-2 .9-2 2v5c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V4c0-1.1-.9-2-2-2zm-3 7H10V4h4v5zm5-9c1.1 0 2 .9 2 2v.17c-1.39-.28-2.82-.47-4.25-.47H8.25c-1.44 0-2.86.19-4.25.47V2c0-1.1.9-2 2-2h12zM5 19h14v2H5v-2zm9-5H10v2h4v-2z"/>
             </g>
        </g>
        <line x1="70" y1="139" x2="80" y2="139" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="86" y1="139" x2="96" y2="139" stroke="#94a3b8" strokeWidth="1.5" />
    </svg>
);

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold text-white">
                True Jobs India
              </span>
              <div className="mt-4">
                  <TrueJobsFooterLogo className="h-28 w-28" />
              </div>
            </Link>
            <p className="mt-4 text-sm text-gray-400">
              Your trusted partner for the latest government job updates in
              India.
            </p>
          </div>

          <div>
            <h4 className="font-headline text-base font-semibold text-gray-300">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-base font-semibold text-gray-300">
              Resources
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary"
                    target={link.href.endsWith('.xml') ? '_blank' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-base font-semibold text-gray-300">
              Community
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-700 py-6 sm:flex-row">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            © {new Date().getFullYear()} True Jobs India. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-500 hover:text-primary"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
