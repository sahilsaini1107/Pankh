"use client";
import { useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
const cases = [
  [
    "Finance & accounting",
    "Reconcile invoices",
    "Read PDFs, match purchase orders and flag duplicate bills.",
    "Finance reviews exceptions before payment.",
    "Minutes per invoice",
  ],
  [
    "FinTech & lending",
    "Prepare application files",
    "Collect documents, check completeness and highlight missing information.",
    "An authorized reviewer makes every lending decision.",
    "Time to complete a file",
  ],
  [
    "Retail & e-commerce",
    "Handle returns",
    "Check order history, delivery dates and return policies.",
    "A support lead approves exceptions and refunds.",
    "Time to resolve a return",
  ],
  [
    "SaaS & software",
    "Triage bug reports",
    "Group similar issues, retrieve logs and draft reproduction steps.",
    "An engineer verifies the issue before assigning a fix.",
    "Time to first diagnosis",
  ],
  [
    "Healthcare administration",
    "Coordinate appointments",
    "Check availability and draft reminders in the clinic’s booking system.",
    "Staff review scheduling conflicts and sensitive requests.",
    "Booking turnaround",
  ],
  [
    "Manufacturing",
    "Replenish inventory",
    "Compare stock, open orders and supplier lead times.",
    "The buyer approves a purchase order.",
    "Stockout frequency",
  ],
  [
    "Logistics",
    "Handle shipment delays",
    "Compare carrier updates with promised delivery windows.",
    "Dispatch reviews route changes and customer messages.",
    "Time to notify customers",
  ],
  [
    "Real estate",
    "Follow up on inquiries",
    "Match property requests to available listings and suggest viewing slots.",
    "An agent reviews the shortlist before sharing it.",
    "Time to first reply",
  ],
  [
    "Education",
    "Support course delivery",
    "Check enrollment records and find missing assignments.",
    "The instructor chooses who receives a reminder.",
    "Admin time per class",
  ],
  [
    "Agencies & consultants",
    "Prepare weekly client reports",
    "Pull campaign results into a dashboard and highlight changes.",
    "The account owner edits the narrative before sending.",
    "Hours per report",
  ],
  [
    "Enterprise IT",
    "Manage access requests",
    "Match software requests to policies and identify the right approver.",
    "The system owner signs off before access changes.",
    "Request resolution time",
  ],
  [
    "Construction",
    "Track supplier quotes",
    "Extract quantities and rates from bids and highlight gaps.",
    "A project manager confirms the comparison.",
    "Time to compare bids",
  ],
  [
    "Legal operations",
    "Organize case files",
    "Index approved documents and extract dates with links to the source.",
    "A lawyer verifies deadlines before they enter the calendar.",
    "Time spent locating documents",
  ],
  [
    "Hospitality",
    "Coordinate guest requests",
    "Route incoming messages to the right property and service team.",
    "The duty manager approves upgrades or credits.",
    "Time to assign a request",
  ],
  [
    "Individuals & freelancers",
    "Plan the workday",
    "Read selected emails and notes, then suggest time blocks around meetings.",
    "You approve each calendar change.",
    "Time spent planning",
  ],
];
export function Industries({ choose }: { choose: (value: string) => void }) {
  const [active, set] = useState(0);
  const [industry, title, task, review, measure] = cases[active];
  return (
    <section className="studio-section" id="industries">
      <div className="studio-shell sector">
        <div>
          <div className="kicker">Industry examples</div>
          <h2 className="studio-title">Where could you save time?</h2>
          <p className="studio-lede">
            Choose a field to see one task we could automate, where a person
            stays involved and how to measure the result.
          </p>
          <label htmlFor="sector-choice">Your field</label>
          <select
            id="sector-choice"
            value={active}
            onChange={(e) => set(Number(e.target.value))}
          >
            {cases.map(([name], i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <article key={active} aria-live="polite">
          <h3>{title}</h3>
          <strong>Automate</strong>
          <p>{task}</p>
          <ArrowDown size={16} />
          <strong>Review</strong>
          <p>{review}</p>
          <div>Measure · {measure}</div>
          <a
            className="studio-link"
            href="#contact"
            onClick={() => choose(industry + " — " + title)}
          >
            Plan a similar workflow <ArrowUpRight />
          </a>
        </article>
      </div>
    </section>
  );
}
