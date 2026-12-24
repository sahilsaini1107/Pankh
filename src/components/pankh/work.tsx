"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectPreview } from "./project-preview";
import { AnimatedSection } from "./animated-section";

const projects = [
  [
    "supportpilot-ai",
    "SupportPilot AI",
    "AI agents",
    "Answer order questions from verified store records.",
    "The agent searches the policy library, checks Shopify and hands uncertain cases to a person with the conversation attached.",
    "WhatsApp · Shopify · OpenAI · Pinecone",
  ],
  [
    "leadforge-automation",
    "LeadForge",
    "Automation",
    "Qualify prospects and keep the sales pipeline current.",
    "A Python job enriches leads and checks for duplicates. A rep reviews suggested outreach before the workflow updates HubSpot.",
    "Python · n8n · HubSpot · Google Calendar",
  ],
  [
    "shopflow-dashboard",
    "ShopFlow",
    "Software",
    "See sales and stock levels in one operations dashboard.",
    "Combine order, inventory and payment data, flag low stock and generate the weekly report from the same records.",
    "React · PostgreSQL · Stripe · Shopify",
  ],
  [
    "medbook-ai",
    "MedBook AI",
    "AI agents",
    "Book and reschedule visits through a chat assistant.",
    "The agent checks availability, asks for confirmation and sends a reminder. Scheduling exceptions go to the front desk.",
    "WhatsApp · Google Calendar · Supabase",
  ],
  [
    "invoicechaser",
    "InvoiceChaser",
    "Automation",
    "Follow up on overdue invoices and stop when paid.",
    "Match payment events to open invoices, then cancel scheduled reminders when the balance clears. Route mismatches to finance.",
    "n8n · Razorpay · Stripe · PostgreSQL",
  ],
  [
    "nexastudio-website",
    "NexaStudio",
    "Software",
    "Publish studio projects without developer handoffs.",
    "Editors manage case studies in a CMS. A project inquiry form collects the brief and routes it to the studio team.",
    "React · Vite · Node.js · Framer Motion",
  ],
] as const;
export function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="work" className="bg-secondary/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Example projects
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            What a finished build can look like
          </h2>
          <p className="mt-4 text-muted-foreground">
            These concepts use sample data. Open a preview to see how the tools
            fit together.
          </p>
        </AnimatedSection>
        <div className="my-7 flex flex-wrap justify-center gap-2">
          {["All", "AI agents", "Automation", "Software"].map((f) => (
            <Button
              key={f}
              size="sm"
              className="rounded-full"
              variant={filter === f ? "default" : "outline"}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => filter === "All" || p[2] === filter)
            .map(([slug, title, category, summary, how, stack]) => (
              <article
                key={slug}
                className="rounded-2xl border bg-card p-3 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <ProjectPreview slug={slug} />
                <div className="px-3 pt-5 pb-3">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-2 min-h-11 text-sm leading-relaxed text-muted-foreground">
                    {summary}
                  </p>
                  <details className="group mt-4">
                    <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-primary">
                      How it works
                      <ChevronDown
                        size={17}
                        className="transition group-open:rotate-180"
                      />
                    </summary>
                    <p className="my-3 text-sm leading-relaxed">{how}</p>
                    <p className="text-xs text-muted-foreground">{stack}</p>
                  </details>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
