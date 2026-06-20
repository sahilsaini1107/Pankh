'use client';

import { AnimatedSection } from './animated-section';
import {
  Code2,
  BrainCircuit,
  Workflow,
  Landmark,
  CloudCog,
  Wrench,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Product Development',
    description: 'End-to-end software development from ideation to production deployment and ongoing support.',
    highlights: ['MVP Development', 'Full-Stack Engineering', 'Product Strategy', 'UI/UX Design'],
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Agentic Systems',
    description: 'Autonomous AI solutions including agent frameworks, RAG pipelines, and intelligent workflow automation.',
    highlights: ['AI Agents', 'RAG Systems', 'LLM Integration', 'Agentic Workflows'],
    gradient: 'from-pankh-accent2/20 to-pankh-accent2/5',
    iconColor: 'text-pankh-accent2',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Business process automation that eliminates manual bottlenecks and improves operational efficiency.',
    highlights: ['Process Mining', 'Automation Design', 'Integration', 'Scalable Pipelines'],
    gradient: 'from-pankh-header/20 to-pankh-header/5',
    iconColor: 'text-pankh-header',
  },
  {
    icon: Landmark,
    title: 'FinTech Engineering',
    description: 'Financial platforms built with domain expertise in lending, payments, compliance, and risk management.',
    highlights: ['Fund Accounting', 'Digital Lending', 'Payment Systems', 'Compliance'],
    gradient: 'from-pankh-info/20 to-pankh-info/5',
    iconColor: 'text-pankh-info',
  },
  {
    icon: CloudCog,
    title: 'Cloud & DevOps',
    description: 'Scalable infrastructure design, migration, and management on AWS, Azure, and GCP.',
    highlights: ['Cloud Architecture', 'CI/CD Pipelines', 'Kubernetes', 'Infrastructure as Code'],
    gradient: 'from-pankh-warning/20 to-pankh-warning/5',
    iconColor: 'text-pankh-warning',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description: 'Long-term technical partnership including monitoring, optimization, and evolutionary architecture.',
    highlights: ['24/7 Monitoring', 'Performance Tuning', 'Bug Fixes', 'Architecture Evolution'],
    gradient: 'from-pankh-success/20 to-pankh-success/5',
    iconColor: 'text-pankh-success',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            What We Do
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            End-to-End Technology Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We don&apos;t just write code — we partner with you to build, scale, and maintain
            products that drive real business outcomes.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.08}>
              <div className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full cursor-pointer overflow-hidden">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground font-medium"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Learn more <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
