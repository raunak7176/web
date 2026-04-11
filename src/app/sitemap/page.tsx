import {
  Home,
  Briefcase,
  Award,
  Ticket,
  KeySquare,
  BookCopy,
  BookOpen,
  Bell,
  Info,
  Mail,
  ShieldQuestion,
  FileText,
  ShieldAlert,
  Users,
  Train,
  Building2,
  Landmark,
  Shield,
  Stethoscope,
  Leaf,
  HardHat,
  School,
  ShieldCheck,
  Send,
  Youtube,
  Instagram,
  MessageSquare,
  Twitter,
  Facebook,
  Map,
} from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const sitemapSections = [
  {
    title: 'Main Pages',
    icon: Home,
    links: [
      { name: 'Home', href: '/', icon: Home },
      { name: 'About Us', href: '/about', icon: Info },
      { name: 'Contact Us', href: '/contact', icon: Mail },
      { name: 'Help Center', href: '/help', icon: ShieldQuestion },
    ],
  },
  {
    title: 'Content Categories',
    icon: Briefcase,
    links: [
      { name: 'Latest Jobs', href: '/jobs', icon: Briefcase },
      { name: 'Results', href: '/results', icon: Award },
      { name: 'Admit Cards', href: '/admit-cards', icon: Ticket },
      { name: 'Answer Keys', href: '/answer-keys', icon: KeySquare },
      { name: 'Syllabus', href: '/syllabus', icon: BookCopy },
      { name: 'Other Exams & Scholarships', href: '/other-exams', icon: BookOpen },
      { name: 'Notifications', href: '/notifications', icon: Bell },
      { name: 'Breaking News', href: '/breaking-news', icon: Bell },
    ],
  },
  {
    title: 'Job Departments',
    icon: Building2,
    links: [
        { name: 'Police Jobs', icon: Shield, href: '/category/police' },
        { name: 'Railway Jobs', icon: Train, href: '/category/railway' },
        { name: 'SSC Jobs', icon: Building2, href: '/category/ssc' },
        { name: 'UPSC Jobs', icon: Landmark, href: '/category/upsc' },
        { name: 'Banking Jobs', icon: Landmark, href: '/category/banking' },
        { name: 'Defence Jobs', icon: ShieldCheck, href: '/category/defence' },
        { name: 'Teaching Jobs', icon: School, href: '/category/teaching' },
        { name: 'Medical Jobs', icon: Stethoscope, href: '/category/medical' },
        { name: 'Agriculture Jobs', icon: Leaf, href: '/category/agriculture' },
        { name: 'Engineering Jobs', icon: HardHat, href: '/category/engineering' },
    ],
  },
  {
    title: 'Information',
    icon: FileText,
    links: [
      { name: 'Privacy Policy', href: '/privacy', icon: ShieldAlert },
      { name: 'Terms of Service', href: '/terms', icon: FileText },
      { name: 'Disclaimer', href: '/disclaimer', icon: ShieldAlert },
    ],
  },
  {
    title: 'Community',
    icon: Users,
    links: [
        { name: 'Telegram', href: 'https://t.me/truejobsindia_official', icon: Send },
        { name: 'WhatsApp', href: 'https://whatsapp.com/channel/0029Vb8MX401nozDwJ3qf22h', icon: MessageSquare },
        { name: 'YouTube', href: 'https://www.youtube.com/@truejobsindia', icon: Youtube },
        { name: 'Instagram', href: 'https://www.instagram.com/true_jobs_india', icon: Instagram },
        { name: 'X (Twitter)', href: 'https://x.com/Official_true55', icon: Twitter },
        { name: 'Facebook', href: '#', icon: Facebook },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-primary rounded-2xl text-white shadow-lg">
            <Map className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">
              Sitemap
            </h1>
            <p className="text-gray-500 font-medium">
              A complete overview of our website structure.
            </p>
          </div>
        </div>

        <div className="space-y-10">
          {sitemapSections.map((section) => (
            <Card key={section.title} className="overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-3 text-lg font-bold text-primary">
                  <section.icon className="w-5 h-5" />
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <link.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="font-medium text-muted-foreground group-hover:text-primary transition-colors">
                          {link.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
