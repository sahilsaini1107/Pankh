'use client';

import { useState } from 'react';
import { AnimatedSection } from './animated-section';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Map your workflow, its users and the decisions that need human approval.',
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
    description: 'Define tool permissions, data models and API contracts.',
    color: 'bg-pankh-header',
  },
  {
    number: '04',
    title: 'Design',
    description: 'Test a prototype with sample inputs and review exceptions together.',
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

const deliverables = [
  'A workflow map with the current cost, error rate and approval rules.',
  'A release plan with measurable acceptance criteria.',
  'A system diagram showing data sources, permissions and integrations.',
  'A prototype you can try with representative tasks.',
  'Versioned application code and deployment scripts.',
  'A test report covering tool failures, permissions and edge cases.',
  'A staged release with health checks and a rollback plan.',
  'Capacity and cost measurements under realistic traffic.',
  'Monitoring dashboards, an incident guide and a handover session.',
];

export function Process() {
  const [active, setActive] = useState(0);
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
            We start by mapping a task with you, test a prototype against real examples and roll out in stages with monitoring and a rollback plan.
          </p>
        </AnimatedSection>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-6 left-[5%] right-[5%] h-px bg-border" />

            <div aria-hidden className="absolute top-6 left-[5%] h-px bg-primary transition-all duration-500" style={{width: (active / (steps.length - 1)) * 90 + '%'}} />
            <div className="grid grid-cols-9 gap-4">
              {steps.map((step, index) => (
                <AnimatedSection key={step.number} delay={index * 0.08}>
                  <div className="relative flex flex-col items-center text-center">
                    <button aria-pressed={active === index} onClick={() => setActive(index)} className="group flex flex-col items-center gap-4">
                      <span className={`relative grid size-12 place-items-center rounded-full text-sm font-bold text-white shadow-md transition group-hover:scale-105 ${step.color} ${index===active?'ring-4 ring-primary/20':''}`}>{step.number}</span>
                      <span className="text-sm font-semibold">{step.title}</span>
                    </button>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 hidden rounded-2xl border bg-card p-7 lg:block" aria-live="polite">
          <p className="mb-2 text-sm font-semibold text-primary">{steps[active].number} / {steps[active].title}</p>
          <p>{steps[active].description}</p>
          <p className="mt-3 text-sm text-muted-foreground"><strong>You receive</strong> · {deliverables[active]}</p>
          <div className="mt-4 flex gap-5 text-sm font-medium text-primary">
            <button disabled={active === 0} className="disabled:opacity-40" onClick={()=>setActive(active-1)}>← Previous</button>
            <button disabled={active === steps.length-1} className="disabled:opacity-40" onClick={()=>setActive(active+1)}>Next step →</button>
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
                  <p className="mt-2 text-sm text-primary">{deliverables[index]}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
