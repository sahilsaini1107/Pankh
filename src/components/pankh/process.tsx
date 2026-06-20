'use client';

import { AnimatedSection } from './animated-section';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand the business problem, users, and constraints through stakeholder interviews and market analysis.',
    color: 'bg-primary',
  },
  {
    number: '02',
    title: 'Product Strategy',
    description: 'Define the product roadmap, feature prioritization, and success metrics aligned with business goals.',
    color: 'bg-pankh-accent2',
  },
  {
    number: '03',
    title: 'Architecture',
    description: 'Design the technical architecture including system design, data models, and integration points.',
    color: 'bg-pankh-header',
  },
  {
    number: '04',
    title: 'Design',
    description: 'Create UI/UX designs with user flows, wireframes, and high-fidelity prototypes for validation.',
    color: 'bg-pankh-info',
  },
  {
    number: '05',
    title: 'Development',
    description: 'Build the product using agile sprints with continuous integration and regular demos.',
    color: 'bg-primary',
  },
  {
    number: '06',
    title: 'Testing',
    description: 'Comprehensive QA including unit tests, integration tests, performance tests, and security audits.',
    color: 'bg-pankh-accent2',
  },
  {
    number: '07',
    title: 'Launch',
    description: 'Production deployment with monitoring, rollback plans, and launch-day support.',
    color: 'bg-pankh-header',
  },
  {
    number: '08',
    title: 'Scale',
    description: 'Performance optimization, infrastructure scaling, and feature expansion based on user feedback.',
    color: 'bg-pankh-info',
  },
  {
    number: '09',
    title: 'Support',
    description: 'Ongoing maintenance, monitoring, incident response, and evolutionary architecture updates.',
    color: 'bg-primary',
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Our Process
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            From Concept to Scale in 9 Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured, repeatable methodology that takes your idea from discovery to production
            and beyond. No ad-hoc development — just proven process.
          </p>
        </AnimatedSection>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-12 left-0 right-0 h-px bg-border" />

            <div className="grid grid-cols-9 gap-4">
              {steps.map((step, index) => (
                <AnimatedSection key={step.number} delay={index * 0.08}>
                  <div className="relative flex flex-col items-center text-center">
                    {/* Step circle */}
                    <div className={`relative z-10 w-12 h-12 rounded-full ${step.color} flex items-center justify-center shadow-lg mb-4`}>
                      <span className="text-sm font-bold text-white">{step.number}</span>
                    </div>

                    <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed max-w-[140px]">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number} delay={index * 0.06}>
              <div className="flex gap-4 items-start">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <span className="text-xs font-bold text-white">{step.number}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full min-h-[40px] bg-border mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
