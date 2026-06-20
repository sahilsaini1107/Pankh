'use client';

import { AnimatedSection } from './animated-section';
import { Button } from '@/components/ui/button';
import { ArrowRight, Rocket, UserCog } from 'lucide-react';

export function Programs() {
  return (
    <section id="programs" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Startup Launch Program */}
        <AnimatedSection className="mb-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-pankh-accent2 p-8 sm:p-12 lg:p-16">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }}
              />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-sm font-medium mb-6">
                  <Rocket size={14} />
                  Startup Launch Program
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                  Turn Your Idea Into Reality
                </h2>
                <p className="mt-4 text-lg text-white/80 max-w-xl leading-relaxed">
                  For founders who know what they want but need a world-class team to execute.
                  Idea validation, product planning, design, development, cloud setup, launch, and
                  post-launch support — all under one roof.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['Idea Validation', 'Product Planning', 'UI/UX Design', 'Development', 'Cloud Setup', 'Launch', 'Support'].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div className="text-5xl font-bold text-white">Weeks</div>
                  <div className="text-sm text-white/70 mt-2">Not Years</div>
                  <div className="mt-4 text-xs text-white/60">Launch your MVP with our dedicated team</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-medium group"
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Start Your Journey
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* CTO as a Service */}
        <AnimatedSection delay={0.2}>
          <div className="rounded-3xl bg-card border border-border p-8 sm:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <UserCog size={14} />
                  CTO as a Service
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  Strategic Technical Leadership On Demand
                </h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-xl leading-relaxed">
                  For startups without technical leadership, we provide fractional CTO services.
                  Get expert guidance on architecture decisions, team building, and technical strategy
                  without the cost of a full-time executive.
                </p>
              </div>

              <div className="flex-1">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    'Technical Strategy & Architecture',
                    'Architecture Reviews',
                    'Team Hiring Support',
                    'Product Roadmaps',
                    'Vendor Evaluation',
                    'Scaling Guidance',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm font-medium text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button
                variant="outline"
                size="lg"
                className="group"
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Schedule a Consultation
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
