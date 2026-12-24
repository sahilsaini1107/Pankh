'use client';

import { Navigation } from '@/components/pankh/navigation';
import { Workflows } from '@/components/pankh/workflows';
import { Work } from '@/components/pankh/work';
import { Hero } from '@/components/pankh/hero';
import { TrustMetrics } from '@/components/pankh/trust-metrics';
import { Services } from '@/components/pankh/services';
import { WhyPankh } from '@/components/pankh/why-pankh';
import { Industries } from '@/components/pankh/industries';
import { Process } from '@/components/pankh/process';
import { Programs } from '@/components/pankh/programs';
import { TechStack } from '@/components/pankh/tech-stack';
import { About } from '@/components/pankh/about';
import { Contact } from '@/components/pankh/contact';
import { Footer } from '@/components/pankh/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Workflows />
        <Services />
        <Work />
        <TrustMetrics />
        <WhyPankh />
        <Industries />
        <Process />
        <Programs />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
