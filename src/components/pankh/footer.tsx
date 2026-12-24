'use client';

import { AnimatedSection } from './animated-section';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';

const footerLinks = {
  Services: [
    { label: 'Product Development', href: '#services' },
    { label: 'AI & Agentic Systems', href: '#services' },
    { label: 'Workflow Automation', href: '#services' },
    { label: 'FinTech Engineering', href: '#services' },
    { label: 'Cloud & DevOps', href: '#services' },
    { label: 'Maintenance & Support', href: '#services' },
  ],
  Solutions: [
    { label: 'Startup Launch', href: '#programs' },
    { label: 'Data Migration', href: '#workflows' },
    { label: 'MCP Integrations', href: '#tech-stack' },
    { label: 'Digital Transformation', href: '#services' },
    { label: 'Enterprise Automation', href: '#services' },
    { label: 'AI Transformation', href: '#services' },
    { label: 'FinTech Platforms', href: '#services' },
    { label: 'CTO as a Service', href: '#programs' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Example projects', href: '#work' },
    { label: 'Why Pankh', href: '#why-pankh' },
    { label: 'Workflows', href: '#workflows' },
    { label: 'Contact', href: '#contact' },
    { label: 'Technology', href: '#tech-stack' },
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      {process.env.NEXT_PUBLIC_NEWSLETTER_URL && (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-border">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Stay Updated</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Get insights on product engineering, AI, and FinTech delivered to your inbox.
              </p>
            </div>
            <form action={process.env.NEXT_PUBLIC_NEWSLETTER_URL} method="post" className="flex flex-wrap w-full lg:w-auto gap-3">
              <Input
                name="email" aria-label="Newsletter email" required
                placeholder="Enter your email"
                type="email"
                className="h-11 min-w-40 flex-1 lg:w-72"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-6 flex-shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </AnimatedSection>
      </div>

      )}

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="currentColor" opacity="0.15"/>
                  <path d="M12 2L12 22" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M2 12L22 12" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6 6C8 4 10 3 12 2c2 1 4 2 6 4s3 4 4 6c-1 2-2 4-4 6s-4 3-6 4c-2-1-4-2-6-4S3 14 2 12c1-2 2-4 4-6z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">Pankh</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Building Intelligent Products, Financial Systems, and AI-Powered Businesses.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Pankh. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <a className="text-xs text-muted-foreground hover:text-primary" href="#contact">Contact Pankh</a>

              {/* Back to top */}
              <button
                onClick={scrollToTop}
                className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-200"
                aria-label="Back to top"
              >
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
