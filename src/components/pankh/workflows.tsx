"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  Bot,
  Check,
  Play,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { tools, type Tool } from "./tools";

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
  {
    name: "Code to agent",
    title: "Turn a script into a release assistant",
    apps: ["github", "python", "jira"],
    actions: [
      "Read the proposed release changes",
      "Run your existing validation script",
      "Explain two failed checks",
      "Create a bug report with the test log",
    ],
    decision: "Create a ticket for the two failures? The release stays paused.",
    result: "The test log is attached to the ticket. No code was deployed.",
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
    <div className="studio-lab" id="workflows">
      <div className="lab-body">
        <div className="lab-head">
          <span>
            <i /> Interactive demo
          </span>
          <label>
            <select
              aria-label="Choose a workflow"
              value={selected}
              onChange={(e) => {
                select(Number(e.target.value));
                setStep(-1);
              }}
            >
              {flows.map((f, i) => (
                <option key={f.name} value={i}>
                  {f.name}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
        </div>
        <h2>{flow.title}</h2>
        <ol key={selected}>
          {nodes.map((id, i) => {
            const done = step > i && !(i === 3 && step === 5);
            const current = step === i;
            return (
              <li
                key={i}
                data-state={
                  done
                    ? "done"
                    : current
                      ? "active"
                      : i === 2
                        ? "agent"
                        : "ready"
                }
              >
                <div className="lab-icon">
                  {id ? (
                    <img
                      src={"/tools/" + tools[id][1] + ".svg"}
                      width="24"
                      height="24"
                      alt=""
                    />
                  ) : (
                    <Bot size={27} />
                  )}
                </div>
                <div>
                  <strong>{id ? tools[id][0] : "Pankh agent"}</strong>
                  <span>{flow.actions[i]}</span>
                </div>
                {done ? (
                  <Check size={18} />
                ) : current && running ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <small>
                    {i === 2 ? "AI" : i === 3 ? "Review" : "0" + (i + 1)}
                  </small>
                )}
              </li>
            );
          })}
        </ol>
        <div className="lab-foot">
          <div role="status">
            {running
              ? flow.actions[step]
              : step === 3
                ? flow.decision
                : step === 4
                  ? flow.result
                  : step === 5
                    ? "Stopped. No changes made."
                    : "Sample data · No live accounts"}
          </div>
          {step === 3 ? (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(5)}>
                Stop
              </Button>
              <Button onClick={() => setStep(4)}>Approve</Button>
            </div>
          ) : (
            <Button disabled={running} onClick={() => setStep(0)}>
              {step > 3 ? (
                <RotateCcw />
              ) : (
                <Play size={14} fill="currentColor" />
              )}
              {running ? "Running…" : step > 3 ? "Run again" : "Run demo"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
