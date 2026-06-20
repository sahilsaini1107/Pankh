'use client';

import { AnimatedSection } from './animated-section';

const industries = [
  {
    name: 'Financial Services',
    specializations: ['Fund Accounting', 'Asset Management', 'Lending', 'Treasury Systems'],
    emoji: '💰',
  },
  {
    name: 'FinTech',
    specializations: ['Digital Lending', 'Embedded Finance', 'Payments', 'Risk Systems'],
    emoji: '🏦',
  },
  {
    name: 'Enterprise',
    specializations: ['Internal Platforms', 'Workflow Systems', 'Operations Automation'],
    emoji: '🏢',
  },
  {
    name: 'Healthcare',
    specializations: ['Patient Management', 'Clinical Workflows', 'Compliance Systems'],
    emoji: '🏥',
  },
  {
    name: 'Manufacturing',
    specializations: ['Process Automation', 'Supply Chain', 'Quality Systems'],
    emoji: '🏭',
  },
  {
    name: 'Logistics',
    specializations: ['Fleet Management', 'Route Optimization', 'Warehouse Systems'],
    emoji: '🚛',
  },
  {
    name: 'Retail',
    specializations: ['E-commerce', 'Inventory Management', 'POS Systems'],
    emoji: '🛍️',
  },
  {
    name: 'SaaS',
    specializations: ['Multi-tenant Platforms', 'Subscription Systems', 'API Products'],
    emoji: '☁️',
  },
];

export function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Industry Expertise
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Deep Domain Knowledge Across Industries
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We don&apos;t just write code — we understand the business context, regulatory landscape,
            and operational nuances of every industry we serve.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, index) => (
            <AnimatedSection key={industry.name} delay={index * 0.06}>
              <div className="group p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full">
                <div className="text-3xl mb-3">{industry.emoji}</div>
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {industry.name}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {industry.specializations.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
