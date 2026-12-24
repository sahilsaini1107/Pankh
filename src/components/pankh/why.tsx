import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Checked on the Deloitte page on 24 December 2026. The report is dated 12 August 2026.
const source =
  "https://www.deloitte.com/us/en/insights/industry/technology/path-to-agentic-transformation.html";
const blockers = [
  {
    share: 72,
    problem: "Data isn’t unified or accessible",
    fix: "We clean it, connect it and keep it fresh, so people and agents work from the same facts.",
    link: ["Data pipelines", "data-pipelines"],
  },
  {
    share: 70,
    problem: "Agents are hard to trust and govern",
    fix: "We set limits and approvals, then test the agent against real cases before you rely on it.",
    link: ["Agent testing", "agent-testing"],
  },
  {
    share: 67,
    problem: "Integration is costly and complex",
    fix: "We build one connection to your software that your team and your agents can share.",
    link: ["MCP servers", "mcp-servers"],
  },
] as const;

export function Why() {
  return (
    <section className="studio-section bg-white" id="why">
      <div className="studio-shell">
        <div className="kicker">Why now</div>
        <h2 className="studio-title">What holds agent projects back, and what we do about it</h2>
        <p className="studio-lede wide">
          Deloitte asked 501 leaders at US organizations what keeps them from
          scaling AI agents. Only 16% said their processes were prepared, so
          there’s still time to lead.
        </p>
        <div className="model-grid why-grid">
          {blockers.map((b) => (
            <article key={b.share}>
              <strong className="share">{b.share}%</strong>
              <span className="meter" aria-hidden>
                <i style={{ width: b.share + "%" }} />
              </span>
              <h3>{b.problem}</h3>
              <p>{b.fix}</p>
              <Link href={"/services/" + b.link[1]}>
                {b.link[0]} <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
        <p className="source">
          Share of leaders naming each barrier.{" "}
          <a href={source} target="_blank" rel="noreferrer">
            Deloitte, August 2026
          </a>
        </p>
      </div>
    </section>
  );
}
