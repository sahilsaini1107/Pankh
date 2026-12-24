"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Play,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { tools, type Tool } from "./tools";
import { AnimatedSection } from "./animated-section";

type Flow = {
  name: string;
  title: string;
  apps: [Tool, Tool, Tool];
  actions: [string, string, string, string];
  decision: string;
  result: string;
};
const flows: Flow[] = [
  {
    name: "Finance",
    title: "Check an invoice before it gets paid",
    apps: ["gmail", "quickbooks", "slack"],
    actions: [
      "Read invoice #1042 for $1,245",
      "Find the $1,200 purchase order",
      "Flag the $45 difference",
      "Ask finance to review",
    ],
    decision: "Send the discrepancy to finance? Payment stays on hold.",
    result: "Finance received the review request. No payment was made.",
  },
  {
    name: "Personal planning",
    title: "Turn your inbox into a daily plan",
    apps: ["gmail", "notion", "calendar"],
    actions: [
      "Read flagged emails",
      "Find three open tasks",
      "Find a free hour at 2 pm",
      "Reserve a focus block",
    ],
    decision: "Add a private focus block from 2 to 3 pm today?",
    result: "The hour is reserved. No invitations were sent.",
  },
  {
    name: "Customer support",
    title: "Answer an order question",
    apps: ["whatsapp", "shopify", "hubspot"],
    actions: [
      "Read the delivery question",
      "Check order #4812",
      "Draft a tracking update",
      "Save the draft in the CRM",
    ],
    decision: "Save the reply for the support team to review?",
    result:
      "The draft is ready in HubSpot. The customer has not been messaged.",
  },
  {
    name: "MCP tools",
    title: "Let an assistant check stock in your ERP",
    apps: ["slack", "sap", "jira"],
    actions: [
      "Receive a stock request",
      "Read stock via MCP",
      "Find a shortfall of 12 units",
      "Create a restock ticket",
    ],
    decision: "Open a ticket for purchasing? The agent cannot place an order.",
    result:
      "Ticket created for 12 units. The ERP connection remains read-only.",
  },
  {
    name: "Data migration",
    title: "Move customer records without duplicates",
    apps: ["excel", "postgres", "supabase"],
    actions: [
      "Read 250 spreadsheet rows",
      "Match existing customer IDs",
      "Set aside 8 duplicate rows",
      "Import 242 unique records",
    ],
    decision:
      "Import the 242 verified records and leave duplicates for review?",
    result: "242 rows imported. Eight duplicates are waiting for review.",
  },
];

export function Workflows() {
  const [selected, select] = useState(0);
  const [step, setStep] = useState(-1);
  const flow = flows[selected];
  const running = step >= 0 && step < 3;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), 950);
    return () => clearTimeout(timer);
  }, [step, running]);
  const nodes = [flow.apps[0], flow.apps[1], null, flow.apps[2]];
  return (
    <section id="workflows" className="bg-secondary/50 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AnimatedSection className="text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Interactive workflows
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            See what an agent can take off your plate
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pick a task and run it with sample data. You decide whether the
            agent can finish the job.
          </p>
        </AnimatedSection>
        <div
          role="group"
          aria-label="Workflow examples"
          className="my-7 flex flex-wrap justify-center gap-2"
        >
          {flows.map(({ name }, i) => (
            <Button
              key={name}
              size="sm"
              className="rounded-full"
              aria-pressed={i === selected}
              variant={selected === i ? "default" : "outline"}
              onClick={() => {
                select(i);
                setStep(-1);
              }}
            >
              {name}
            </Button>
          ))}
        </div>
        <div className="overflow-hidden rounded-3xl border bg-card shadow-lg shadow-primary/5">
          <div className="bg-gradient-to-br from-primary/5 via-white to-pankh-accent2/10 p-6 sm:p-9">
            <h3 className="text-center text-xl font-semibold tracking-tight">
              {flow.title}
            </h3>
            <ol className="mt-7 grid gap-4 sm:grid-cols-4 sm:gap-0">
              {nodes.map((id, i) => {
                const done = step > i && !(i === 3 && step === 5);
                const current = step === i;
                return (
                  <li
                    key={i}
                    className="relative flex items-center gap-4 sm:flex-col sm:text-center"
                  >
                    {i < 3 && (
                      <span className="absolute top-11 left-6 h-[calc(100%-1.5rem)] w-px bg-border sm:top-7 sm:left-1/2 sm:h-0.5 sm:w-full">
                        <span
                          className={
                            "block size-full origin-top bg-pankh-accent2 transition-transform duration-700 sm:origin-left " +
                            (done || current ? "scale-100" : "scale-0")
                          }
                        />
                      </span>
                    )}
                    <div
                      className={
                        "relative grid size-12 shrink-0 place-items-center rounded-2xl border shadow-sm transition-all sm:size-14 " +
                        (id ? "bg-card" : "bg-primary text-white") +
                        (current ? " ring-4 ring-primary/20 scale-110" : "")
                      }
                    >
                      {id ? (
                        <img
                          src={"/tools/" + tools[id][1] + ".svg"}
                          alt=""
                          width="27"
                          height="27"
                        />
                      ) : (
                        <Bot size={28} />
                      )}
                      {done && (
                        <Check
                          className="absolute -top-1 -right-1 rounded-full bg-pankh-success p-1 text-white"
                          size={20}
                        />
                      )}
                    </div>
                    <div>
                      <strong className="text-sm font-semibold">
                        {id ? tools[id][0] : "AI agent"}
                      </strong>
                      <p className="mt-1 px-0 text-sm text-muted-foreground sm:px-3">
                        {flow.actions[i]}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 border-t p-5 sm:flex-row sm:px-8">
            <div role="status" className="flex items-center gap-3 text-sm">
              <ShieldCheck className="shrink-0 text-pankh-success" />
              {running
                ? flow.actions[step]
                : step === 3
                  ? flow.decision
                  : step === 4
                    ? flow.result
                    : step === 5
                      ? "Stopped before the final action. Nothing changed."
                      : "Simulation only. No accounts are connected."}
            </div>
            <div className="flex gap-2">
              {step === 3 ? (
                <>
                  <Button variant="outline" onClick={() => setStep(5)}>
                    Stop
                  </Button>
                  <Button onClick={() => setStep(4)}>
                    Approve <ArrowRight />
                  </Button>
                </>
              ) : (
                <Button disabled={running} onClick={() => setStep(0)}>
                  {step > 3 ? <RotateCcw /> : <Play />}
                  {running
                    ? "Running…"
                    : step > 3
                      ? "Run again"
                      : "Run workflow"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
