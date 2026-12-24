'use client';
import { Directory } from './directory';

import { AnimatedSection } from './animated-section';

const techCategories = [
  {
    name: 'Frontend',
    technologies: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Vue.js'],
    color: 'text-primary',
  },
  {
    name: 'Backend',
    technologies: ['Node.js', 'Python', 'FastAPI', 'Django', '.NET', 'Go', 'Rust'],
    color: 'text-pankh-accent2',
  },
  {
    name: 'Databases',
    technologies: ['PostgreSQL', 'pgvector', 'Supabase', 'Qdrant', 'SQL Server', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB'],
    color: 'text-pankh-header',
  },
  {
    name: 'Cloud',
    technologies: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
    color: 'text-pankh-info',
  },
  {
    name: 'AI / ML',
    technologies: ['OpenAI', 'Claude', 'LangGraph', 'RAG', 'Gemini', 'Pydantic AI', 'CrewAI', 'OpenAI Agents SDK', 'Claude Agent SDK', 'A2A', 'MCP'],
    color: 'text-primary',
  },
  {
    name: 'DevOps',
    technologies: ['n8n', 'LangSmith', 'Vercel', 'CI/CD', 'GitHub Actions', 'ArgoCD', 'Prometheus', 'Grafana', 'Datadog'],
    color: 'text-pankh-success',
  },
];

export function TechStack() {
  return (
    <section id="tech-stack" className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Technology Stack
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Tools that work together
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We connect your existing tools through APIs, webhooks and MCP servers. For custom builds, we choose the stack around your data, team and deployment needs.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <AnimatedSection key={category.name} delay={index * 0.08}>
              <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 h-full">
                <h3 className={`text-sm font-bold uppercase tracking-wider ${category.color} mb-4`}>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <Directory />

        {/* Products showcase hint */}
        <AnimatedSection delay={0.5} className="mt-12">
          <div className="text-center p-8 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground">We Build Products Too</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
              Beyond client services, we build and maintain our own SaaS products, mobile apps,
              Chrome extensions, AI products, FinTech tools, and developer tools — proving that
              we don&apos;t just advise, we ship.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['SaaS Products', 'Mobile Apps', 'Chrome Extensions', 'AI Products', 'FinTech Tools', 'Developer Tools'].map((cat) => (
                <span key={cat} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
