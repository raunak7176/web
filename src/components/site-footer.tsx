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
    { name: 'Sitemap', href: '/sitemap.xml' },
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

const TrueJobsLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="TJI-grad-green-cyan" x1="0.5" y1="1" x2="0.5" y2="0">
                <stop offset="0%" stop-color="#10B981" />
                <stop offset="100%" stop-color="#06B6D4" />
            </linearGradient>
        </defs>
        <path d="M6 40 L40 74 L68 46 L54 32 L40 46 L20 26 L6 40Z" fill="url(#TJI-grad-green-cyan)" />
        <path d="M50 42 L94 0 L78 20 L50 42Z" fill="url(#TJI-grad-green-cyan)" />
        <circle cx="48" cy="24" r="8" fill="#2563EB" />
        <path d="M36 42 C 40 32, 56 32, 60 42 L 48 52 L 36 42Z" fill="#2563EB"/>
    </svg>
);

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="mb-6 inline-flex items-center gap-2">
              <TrueJobsLogo className="h-8 w-8 text-white" />
              <span className="text-xl sm:text-2xl font-bold tracking-tight">
                <span style={{ color: '#FF9933' }}>True</span>{' '}
                <span style={{ color: '#FFFFFF' }}>Jobs</span>{' '}
                <span style={{ color: '#138808' }}>India</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400">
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
