"use client";
import { useState } from "react";
import {
  Workflow,
  Bot,
  Cable,
  CodeXml,
  Database,
  Braces,
  ClipboardCheck,
  Wrench,
  ArrowUpRight,
  Check,
  ChevronRight,
} from "lucide-react";

const offers = [
  {
    icon: Workflow,
    title: "Workflow automation",
    headline: "Give routine work a predictable path.",
    body: "Walk me through one task you repeat. I map the handoffs, automate the steps with clear rules and flag the few cases that need a decision.",
    example:
      "An invoice arrives by email. The workflow matches it to an order and sends only discrepancies to finance.",
    delivery: [
      "Workflow audit and time baseline",
      "Connected triggers, retries and alerts",
      "Approval rules and a handover guide",
    ],
    stack: "n8n · Python · Webhooks",
  },
  {
    icon: Bot,
    title: "Custom AI agents",
    headline: "Give customers an answer and a next step.",
    body: "I build chat and voice agents that look up approved information, use your tools and hand complex cases to a person with the context attached.",
    example:
      "A support agent checks a delivery date, cites the returns policy and prepares a reply for your team.",
    delivery: [
      "Knowledge retrieval with sources (RAG)",
      "Tool permissions and human handoff",
      "Tests against real customer questions",
    ],
    stack: "OpenAI · Claude · LangGraph",
  },
  {
    icon: Cable,
    title: "APIs & MCP servers",
    headline: "Let assistants use your software.",
    body: "I connect your apps through APIs and build Model Context Protocol (MCP) servers that expose selected features to AI tools. You decide who can read, write or approve.",
    example:
      "Ask for stock availability in chat. The assistant checks SAP and drafts a restock ticket without placing an order.",
    delivery: [
      "Custom API or MCP server",
      "Scoped access and action logs",
      "Integration tests and developer docs",
    ],
    stack: "MCP · OAuth · FastAPI",
  },
  {
    icon: Braces,
    title: "Existing code to agents",
    headline: "Turn a working script into a guided workflow.",
    body: "Keep the business logic your team trusts. I wrap existing functions as typed tools and add an agent that can choose the next step, pause and resume.",
    example:
      "A nightly reconciliation script becomes an on-demand assistant that explains mismatches and asks before updating the ledger.",
    delivery: [
      "Code and dependency review",
      "Agent tools with validation and checkpoints",
      "Regression tests and a rollback path",
    ],
    stack: "Python · TypeScript · LangGraph",
  },
  {
    icon: Database,
    title: "Data cleanup & pipelines",
    headline: "Bring scattered records into one reliable view.",
    body: "We clean spreadsheets and database exports, extract fields from documents and build repeatable data pipelines for reporting and AI search.",
    example:
      "Merge three client lists, flag ambiguous matches and reconcile record counts before switching CRMs.",
    delivery: [
      "Data quality report and field mapping",
      "Tested import or scheduled sync",
      "Exception queue and reporting dashboard",
    ],
    stack: "SQL · Python · PostgreSQL · BigQuery",
  },
  {
    icon: CodeXml,
    title: "Custom software & SaaS",
    headline: "Ship the part your off-the-shelf tools miss.",
    body: "Start with a prototype or bring an existing product. We build web and mobile apps, internal tools, commerce sites and financial platforms with your team.",
    example:
      "Replace spreadsheet approvals with a client portal that shows request status, supporting files and the person responsible.",
    delivery: [
      "Product scope and working prototype",
      "Application, backend and automated tests",
      "Cloud deployment and source handover",
    ],
    stack: "Next.js · React · FastAPI · AWS",
  },
  {
    icon: ClipboardCheck,
    title: "AI audits & evaluations",
    headline: "Find out where an agent fails before scaling it.",
    body: "I review a prototype, an AI-generated codebase or an existing deployment. We test realistic requests, unexpected inputs and tool failures before expanding access.",
    example:
      "Replay support conversations to catch unsupported answers, repeated actions and missing escalations.",
    delivery: [
      "Prioritized risk and cost review",
      "Reusable test set with pass criteria",
      "Recommendations and a team walkthrough",
    ],
    stack: "LangSmith · Test fixtures · Production traces",
  },
  {
    icon: Wrench,
    title: "Modernization & support",
    headline: "Improve the software you already depend on.",
    body: "We fix bugs, upgrade dependencies, improve uptime and add integrations to legacy systems. Migrate one piece at a time with a plan to reverse each release.",
    example:
      "Connect an older ERP to a new storefront while the warehouse keeps using its existing screens.",
    delivery: [
      "System health check and upgrade plan",
      "Monitoring, backups and deployment checks",
      "Ongoing maintenance or fractional CTO support",
    ],
    stack: "Docker · CI/CD · Cloud infrastructure",
  },
];
export function Services({ choose }: { choose: (value: string) => void }) {
  const [active, set] = useState(0);
  const service = offers[active];
  return (
    <section className="studio-section" id="services">
      <div className="studio-shell">
        <div className="kicker">Services</div>
        <h2 className="studio-title">What do you need help with?</h2>
        <div className="service-browser">
          <div role="group" aria-label="Select a service">
            {offers.map(({ icon: Icon, title }, i) => (
              <button
                key={title}
                aria-pressed={active === i}
                onClick={() => set(i)}
              >
                <Icon />
                {title}
                <ChevronRight />
              </button>
            ))}
          </div>
          <article key={active} aria-live="polite">
            <div className="tool-tags">{service.stack}</div>
            <h3>{service.headline}</h3>
            <p>{service.body}</p>
            <ul>
              {service.delivery.map((d) => (
                <li key={d}>
                  <Check />
                  {d}
                </li>
              ))}
            </ul>
            <p className="service-example">
              <strong>For example</strong> {service.example}
            </p>
            <a
              href="#contact"
              className="studio-link"
              onClick={() => choose(service.title)}
            >
              Discuss this service <ArrowUpRight />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
