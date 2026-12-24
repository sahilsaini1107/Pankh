import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navigation } from "@/components/pankh/navigation";
import { Footer } from "@/components/pankh/footer";
import { Contact } from "@/components/pankh/contact";
import { InquiryProvider } from "@/components/pankh/inquiry";
import { pageMetadata } from "../site";
import { breadcrumbs, StructuredData } from "../structured-data";

export const metadata = pageMetadata(
  "Sample first project: invoice checks",
  "See what a first automation project looks like on paper: the scope, workflow map, agreed tests and handover. A worked sample with invented details.",
  "/sample-project",
);

const scope = [
  [
    "Task",
    "Compare each emailed invoice with its purchase order and send differences to finance.",
  ],
  ["Included", "One inbox, one accounting system and one Slack channel."],
  [
    "Not included",
    "Making payments, changing supplier records or handling paper invoices.",
  ],
  [
    "Done when",
    "Every agreed test below behaves as expected and your team has run it with us.",
  ],
];

// The amounts match the finance demo in workflows.tsx.
const map = {
  caption: "Workflow map",
  columns: ["Step", "System", "What happens", "Who decides"],
  rows: [
    ["1", "Gmail", "Read invoice #1042 for $1,245", "Automatic"],
    ["2", "QuickBooks", "Find the $1,200 purchase order", "Automatic"],
    ["3", "Agent", "Flag the $45 difference", "Automatic"],
    ["4", "Slack", "Ask finance to review", "A person approves the request"],
    ["5", "Accounts", "Pay, query or reject", "Finance, outside this system"],
  ],
};

const tests = {
  caption: "Tests agreed before launch",
  columns: ["Case", "Expected behavior"],
  rows: [
    ["Amounts match", "Mark as matched. Don’t pay"],
    ["Amounts differ", "Hold and show the difference"],
    ["No purchase order", "Hold and ask finance for one"],
    ["Same invoice arrives twice", "Flag the duplicate and link the first"],
    ["Attachment can’t be read", "Ask a person to enter the details"],
    ["QuickBooks is unavailable", "Retry, then alert the owner. Change nothing"],
  ],
};

function Table({ caption, columns, rows }: typeof map) {
  return (
    <table className="panel sample-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={columns[i]} data-label={columns[i]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function SampleProject() {
  return (
    <>
      <StructuredData
        build={(url) => [
          breadcrumbs(url, [["Home", ""], ["Sample first project"]]),
        ]}
      />
      <Navigation />
      <InquiryProvider topic="Similar to the sample invoice project">
        <main id="main">
          <section className="studio-hero service-hero">
            <div className="studio-shell intro-text">
              <div className="kicker">Sample first project</div>
              <h1>Checking invoices before payment</h1>
              <p>
                This is a sample. The company, invoice and amounts are
                invented. It shows what we’d agree on and hand over, not a
                client result.
              </p>
              <a className="studio-cta" href="#contact">
                I have a similar task <ArrowRight />
              </a>
            </div>
          </section>

          <section className="studio-section">
            <div className="studio-shell sample">
              <h2>What we’d agree first</h2>
              <dl className="panel">
                {scope.map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>

              <h2>How each invoice moves</h2>
              <p>
                The first four steps are the ones in the{" "}
                <Link className="text-link" href="/#workflows">
                  finance demo
                </Link>
                . Payment always stays with your team.
              </p>
              <Table {...map} />

              <h2>What we’d test</h2>
              <Table {...tests} />
              <p className="source">
                We’ve left out test scores because this sample hasn’t been run
                for a client. Yours would show the result for every case.
              </p>

              <div className="detail-grid">
                <article>
                  <h2>What you’d receive</h2>
                  <ul>
                    {[
                      "The workflow map and approval rules",
                      "The working automation in the accounts we agree on",
                      "Test results for every case",
                      "A guide to changing, pausing and recovering it",
                    ].map((item) => (
                      <li key={item}>
                        <Check aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
                <article>
                  <h2>What we’d need from you</h2>
                  <ul>
                    {[
                      "Sample invoices, including awkward ones, with sensitive details removed",
                      "Read access to the inbox and QuickBooks, and permission to post in one Slack channel",
                      "One person who can answer questions about the rules",
                    ].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>
          <Contact />
        </main>
      </InquiryProvider>
      <Footer />
    </>
  );
}
