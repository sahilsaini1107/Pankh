import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { Mark } from './logo';
import { findService } from './service-data';

const pages = (...slugs: string[]) =>
  slugs.map((slug) => ({
    label: findService(slug)!.name,
    href: '/services/' + slug,
  }));

const footerLinks = {
  'Agents and automation': pages(
    'workflow-automation',
    'ai-agents',
    'code-to-agentic-workflows',
    'voice-and-chat-agents',
    'mcp-servers',
    'agent-testing',
  ),
  'Software and data': pages(
    'custom-software',
    'products-and-mvps',
    'software-integrations',
    'data-pipelines',
    'legacy-modernization',
    'ai-built-app-rescue',
  ),
  Company: [
    { label: 'All services', href: '/services' },
    { label: 'Find your first project', href: '/#first-project' },
    { label: 'Sample first project', href: '/sample-project' },
    { label: 'Examples', href: '/#work' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Ways to work', href: '/#programs' },
    { label: 'Process', href: '/#process' },
    { label: 'FAQ', href: '/#faq' },
  ],
};

export function Footer({ contact = '#contact' }: { contact?: string }) {
  return (
    <footer className="bg-card border-t border-border">
      {process.env.NEXT_PUBLIC_NEWSLETTER_URL && (
      <div className="studio-shell py-12 border-b border-border">
        <div>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Stay Updated</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Occasional notes on automation, AI agents and data.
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
        </div>
      </div>

      )}

      {/* Links */}
      <div className="studio-shell py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Mark size={32} />
              <span className="text-lg font-bold tracking-tight text-foreground">Pankh</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Independent software engineering and AI consulting by Sahil Saini and team.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h2 className="text-sm font-semibold text-foreground mb-4">{title}</h2>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="studio-shell py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Pankh. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <a className="text-xs text-muted-foreground hover:text-primary" href={contact}>Contact Pankh</a>

              {/* Back to top */}
              <a
                href="#top"
                className="size-11 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-200"
                aria-label="Back to top"
              >
                <ArrowUp size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
