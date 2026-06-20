'use client';

import { AnimatedSection } from './animated-section';
import { Target, Eye, Lightbulb, Shield, Users, Zap } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Engineering Excellence',
    description: 'Build for scale, security, and maintainability. Every product and system is engineered to withstand real-world demands and grow with the business.',
  },
  {
    icon: Users,
    title: 'Customer Obsession',
    description: 'Focus on business outcomes, not just deliverables. We measure success by the impact our work has on client businesses.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Continuously explore new technologies. Stay ahead of the curve by investing in AI, agentic systems, and emerging paradigms.',
  },
  {
    icon: Shield,
    title: 'Ownership',
    description: 'Act like partners, not vendors. Take full responsibility for the success of the products and systems being built.',
  },
  {
    icon: Zap,
    title: 'Simplicity',
    description: 'Create elegant solutions for complex problems. Avoid over-engineering; seek clarity and efficiency in every decision.',
  },
  {
    icon: Eye,
    title: 'Trust',
    description: 'Build long-term relationships. The goal is not a one-time transaction but a sustained partnership that grows over time.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            About Pankh
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Our Mission & Values
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We empower businesses with intelligent technology that drives growth, efficiency, and innovation.
            Our vision: a global technology company building AI-native products and financial infrastructure.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <AnimatedSection key={value.title} delay={index * 0.08}>
              <div className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Innovation Lab teaser */}
        <AnimatedSection delay={0.4} className="mt-12">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-pankh-accent2/5 border border-primary/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Innovation Lab</h3>
                <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                  Exploring agentic AI, autonomous workflows, financial infrastructure, tokenization,
                  knowledge systems, and next-generation productivity tools.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 flex-shrink-0">
                {['Agentic AI', 'RAG Systems', 'AI Assistants', 'FinTech'].map((area) => (
                  <span key={area} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
