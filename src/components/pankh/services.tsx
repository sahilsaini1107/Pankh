'use client';

import { AnimatedSection } from './animated-section';
import {
  Code2, Plug, Database, Layers,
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
    description: 'Custom agents use your documents to answer questions, choose tools and ask for approval before sensitive actions.',
    highlights: ['AI Agents', 'RAG Systems', 'LLM Integration', 'Agentic Workflows'],
    gradient: 'from-pankh-accent2/20 to-pankh-accent2/5',
    iconColor: 'text-pankh-accent2',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Automate repetitive tasks like email follow-ups, appointment reminders and weekly reports. Failed steps retry safely or go to a person.',
    highlights: ['Process Mining', 'Automation Design', 'Integration', 'Scalable Pipelines'],
    gradient: 'from-pankh-header/20 to-pankh-header/5',
    iconColor: 'text-pankh-header',
  },
  {
    icon: Plug,
    title: 'MCP & System Integrations',
    description: 'We build Model Context Protocol servers so assistants can use approved features of your software, from a stock lookup to creating a ticket.',
    highlights: ['MCP servers', 'REST APIs', 'Webhooks', 'Access controls'],
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Database,
    title: 'Data Processing & Migration',
    description: 'Extract fields from PDFs and spreadsheets, merge duplicate records and reconcile totals before moving data to a new system.',
    highlights: ['Data cleanup', 'Validation', 'Migration', 'Reporting'],
    gradient: 'from-pankh-info/20 to-pankh-info/5',
    iconColor: 'text-pankh-info',
  },
  {
    icon: Layers,
    title: 'Legacy Modernization',
    description: 'Keep the system your team relies on. We add APIs, approval screens and AI assistants around older applications without a full rewrite.',
    highlights: ['Legacy APIs', 'ERP integration', 'Phased upgrades'],
    gradient: 'from-pankh-success/20 to-pankh-success/5',
    iconColor: 'text-pankh-success',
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
    description: 'We take over existing code, investigate slow screens, fix bugs and monitor releases after launch.',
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
            Start with a single task, modernize a system you already run, or build a new product with us.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.08}>
              <div className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 h-full overflow-hidden">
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

                  <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline" aria-label={`Discuss ${service.title}`}>Discuss a project <ArrowRight size={14} /></a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
