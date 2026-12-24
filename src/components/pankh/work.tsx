"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectPreview } from "./project-preview";
import { cn } from "@/lib/utils";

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
    "invoicechaser",
    "InvoiceChaser",
    "Automation",
    "Follow up on overdue invoices and stop when paid.",
    "Match payment events to open invoices, then cancel scheduled reminders when the balance clears. Route mismatches to finance.",
    "n8n · Razorpay · Stripe · PostgreSQL",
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
  const cards = useRef<HTMLDivElement>(null);
  // Phones start with three examples to keep the page short.
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="work" className="studio-section">
      <div className="studio-shell">
        <div className="kicker">Example projects</div>
        <h2 className="studio-title">Six examples of what we can build</h2>
        <p className="studio-lede wide">
          These are demonstrations with sample data, not client projects. To
          see how we’d scope, test and hand one over, read a{" "}
          <Link className="text-link" href="/sample-project">
            sample first project
          </Link>
          .
        </p>
        <div className="mb-7 flex flex-wrap gap-2">
          {["All", "AI agents", "Automation", "Software"].map((f) => (
            <Button
              key={f}
              className="rounded-full max-sm:px-3"
              variant={filter === f ? "default" : "outline"}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
        <div ref={cards} className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => filter === "All" || p[2] === filter)
            .map(([slug, title, category, summary, how, stack], i) => (
              <article
                key={slug}
                className={cn(
                  "panel reveal p-3 transition hover:border-primary/40",
                  filter === "All" && !expanded && i > 2 && "max-md:hidden",
                )}
              >
                <ProjectPreview slug={slug} />
                <div className="px-3 pt-5 pb-1">
                  <h3 tabIndex={-1} className="text-xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-2 min-h-11 text-sm leading-relaxed text-muted-foreground">
                    {summary}
                  </p>
                  <details className="group mt-2">
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-medium text-primary">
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
        {filter === "All" && !expanded && (
          <Button
            variant="outline"
            className="mt-5 h-11 w-full md:hidden"
            onClick={() => {
              flushSync(() => setExpanded(true));
              cards.current?.querySelectorAll("h3")[3]?.focus();
            }}
          >
            Show all six examples
          </Button>
        )}
      </div>
    </section>
  );
}
