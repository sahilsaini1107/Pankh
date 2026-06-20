'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatedSection } from './animated-section';

const metrics = [
  { value: 8, suffix: '+', label: 'Industries Served', description: 'Active engagements across diverse sectors' },
  { value: 50, suffix: '+', label: 'Technologies Used', description: 'Technology stacks in production use' },
  { value: 25, suffix: '+', label: 'Systems Delivered', description: 'Production systems deployed and maintained' },
  { value: 40, suffix: '+', label: 'Years Combined Experience', description: 'Aggregate team engineering expertise' },
];

function AnimatedCounter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = (currentTime - startTime) / (duration * 1000);
            const progress = Math.min(elapsed, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function TrustMetrics() {
  return (
    <section className="relative py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Built for Scale. Trusted by Leaders.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our track record speaks for itself. We deliver production-grade systems that power real businesses.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {metrics.map((metric, index) => (
            <AnimatedSection key={metric.label} delay={index * 0.1}>
              <div className="text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <div className="text-4xl sm:text-5xl font-bold text-primary group-hover:scale-105 transition-transform">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <div className="mt-3 text-sm font-semibold text-foreground">{metric.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">{metric.description}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Client logos placeholder */}
        <AnimatedSection delay={0.5} className="mt-16">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by innovative companies across industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-40">
            {['FinFlow', 'CloudSync', 'DataVault', 'NexGen', 'AlphaTech', 'QuantEdge'].map((name) => (
              <div
                key={name}
                className="flex items-center justify-center h-10 px-6 rounded-lg border border-border bg-card/50"
              >
                <span className="text-sm font-semibold text-muted-foreground tracking-wide">{name}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
