
import Link from 'next/link';
import { Compass, Mail, Github, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tight text-primary">
                JobCompass <span className="text-accent">Pro</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              India's premium job information portal providing accurate and timely updates for government competitive examinations and scholarships.
            </p>
            <div className="flex space-x-4 mt-6">
              {[Twitter, Facebook, Github].map((Icon, i) => (
                <button key={i} className="p-2 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-6 text-primary">Resources</h4>
            <ul className="space-y-4">
              {['Latest Jobs', 'Exam Results', 'Admit Cards', 'Answer Keys'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-6 text-primary">Information</h4>
            <ul className="space-y-4">
              {['About Us', 'Disclaimer', 'Privacy Policy', 'Terms of Use'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-widest mb-6 text-primary">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mr-3 text-accent" />
                support@jobcompass.pro
              </li>
              <li>
                <div className="bg-muted p-4 rounded-xl">
                  <p className="text-xs text-muted-foreground font-medium mb-2">Subscribe to News Alerts</p>
                  <div className="flex">
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="bg-white border border-border text-xs p-2 rounded-l-lg w-full focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                    <button className="bg-primary text-white text-xs px-3 rounded-r-lg font-bold">Join</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} JobCompass Pro. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground text-center max-w-xl md:text-right">
            Disclaimer: We are not a government agency. Information provided is for educational purposes. Please verify details on official department websites.
          </p>
        </div>
      </div>
    </footer>
  );
}
