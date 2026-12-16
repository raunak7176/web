import Link from 'next/link';
import { Send, Youtube, Instagram, Twitter, MessageSquare } from 'lucide-react';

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
    { name: 'Telegram', href: 'https://t.me/truejobsindia_official', icon: Send },
    { name: 'WhatsApp', href: 'https://whatsapp.com/channel/0029Vb8MX401nozDwJ3qf22h', icon: MessageSquare },
    { name: 'YouTube', href: 'https://www.youtube.com/@truejobsindia', icon: Youtube },
    { name: 'Instagram', href: 'https://www.instagram.com/true_jobs_india', icon: Instagram },
    { name: 'X (Twitter)', href: 'https://x.com/Official_true55', icon: Twitter },
  ],
};

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 sm:py-12 md:grid-cols-4">
          {/* Brand Summary */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block text-lg sm:text-xl font-bold tracking-tight">
              <span style={{ color: '#FF9933' }}>True</span>{' '}
              <span className="text-white">Jobs</span>{' '}
              <span style={{ color: '#138808' }}>India</span>
            </Link>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
              Fast &amp; verified updates on latest Sarkari Naukri, Admit Cards, Results, and Exam Notifications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-400 hover:text-orange-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Resources
            </h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-400 hover:text-orange-400 transition-colors"
                    target={link.href.endsWith('.xml') ? '_blank' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              Join Community
            </h4>
            <div className="mt-3 flex flex-wrap gap-2 md:flex-col md:gap-2">
              {footerLinks.community.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-xs sm:text-sm text-slate-300 hover:bg-white/10 hover:text-orange-400 transition-colors md:bg-transparent md:px-0 md:py-0"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (extra pb-20 on mobile so bottom nav doesn't overlap) */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-5 pb-20 lg:pb-6 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {new Date().getFullYear()} True Jobs India. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.community.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-slate-500 hover:text-orange-400 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
