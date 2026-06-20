'use client';

import { AnimatedSection } from './animated-section';
import { CheckCircle2, Sparkles } from 'lucide-react';

const differentiators = [
  {
    title: 'Builders, Not Vendors',
    description:
      'We build products ourselves rather than outsourcing or acting as a pass-through. This means direct accountability and deep technical ownership over every line of code.',
    icon: '🏗️',
  },
  {
    title: 'Business + Technology',
    description:
      'Strong technical capability paired with genuine business understanding. Our technology decisions are always grounded in measurable business outcomes, not just technical elegance.',
    icon: '📊',
  },
  {
    title: 'AI Native',
    description:
      'Modern AI-first architecture rather than bolted-on AI features. Systems are designed from the ground up to leverage AI capabilities, making them smarter over time.',
    icon: '🧠',
  },
  {
    title: 'Financial Expertise',
    description:
      'Deep FinTech experience across fund accounting, lending, payments, and compliance that most agencies simply do not possess. We understand the domain, not just the code.',
    icon: '🏦',
  },
  {
    title: 'Long-Term Partnership',
    description:
      'Support extends well beyond launch. We invest in ongoing relationships that grow with your business, providing continuous value at every stage.',
    icon: '🤝',
  },
  {
    title: 'Enterprise Architecture',
    description:
      'Experience with complex, large-scale systems and migrations. We design for reliability, security, and maintainability from day one.',
    icon: '⚙️',
  },
  {
    title: 'Modern Cloud Engineering',
    description:
      'Cloud-native infrastructure designed for reliability and scale on AWS, Azure, and GCP. We build systems that grow with your business without growing your costs.',
    icon: '☁️',
  },
];

const comparisonPoints = [
  { pankh: 'Product thinking from day one', others: 'Just code what you ask' },
  { pankh: 'AI-native architecture', others: 'AI as an afterthought' },
  { pankh: 'Domain expertise in FinTech', others: 'Generic software services' },
  { pankh: 'Long-term technology partnership', others: 'Project-based transaction' },
  { pankh: 'End-to-end: design to scale', others: 'Siloed service delivery' },
];

export function WhyPankh() {
  return (
    <section id="why-pankh" className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Why Choose Us
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Why Pankh Over Any Other Agency
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Most agencies only understand software. We combine product engineering, AI innovation,
            and financial technology into a single strategic partner.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Differentiator cards */}
          <div className="space-y-4">
            {differentiators.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.06}>
                <div className="group flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Right: Comparison table */}
          <AnimatedSection delay={0.3} direction="right">
            <div className="rounded-2xl bg-card border border-border overflow-hidden">
              <div className="p-6 bg-gradient-to-r from-primary to-primary/80">
                <div className="flex items-center gap-2">
                  <Sparkles size={20} className="text-primary-foreground" />
                  <h3 className="text-lg font-bold text-primary-foreground">The Pankh Difference</h3>
                </div>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  See how we compare to typical software agencies
                </p>
              </div>

              <div className="divide-y divide-border">
                {comparisonPoints.map((point) => (
                  <div key={point.pankh} className="p-4 flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 size={18} className="text-primary mt-0.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{point.pankh}</p>
                      <p className="text-xs text-muted-foreground mt-1">vs. {point.others}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
