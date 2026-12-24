"use client";
import { useInquiry } from "./inquiry";
import { UserRound, Users, LifeBuoy, ArrowUpRight } from "lucide-react";

/** `tag` is what the inbox receives, so keep it stable. */
export const models = [
  {
    title: "Work with Sahil",
    icon: UserRound,
    tag: "Freelance project",
    body: "You and I scope one outcome together. I build it, walk you through the code and hand over a working solution.",
    fit: "a broken integration, an MCP server, a dashboard or a first automation.",
    pay: "a fixed price once the scope is clear.",
  },
  {
    title: "Hire a project team",
    icon: Users,
    tag: "Team delivery",
    body: "I lead the project and bring in specialists for the parts we need. You see working demos and have one person to call.",
    fit: "a new product, a data migration or several agents that work together.",
    pay: "by milestone, each with something you can try.",
  },
  {
    title: "Keep us on after launch",
    icon: LifeBuoy,
    tag: "Ongoing support",
    body: "We agree on a monthly scope for fixes, monitoring and upgrades. I can also join planning meetings as a fractional CTO.",
    fit: "live apps and agents that need regular care, including ones we didn’t build.",
    pay: "monthly, with agreed hours and response times.",
  },
];

export function Programs() {
  const { setModel } = useInquiry();
  return (
    <section id="programs" className="studio-section">
      <div className="studio-shell" id="about">
        <div className="kicker">Ways to work together</div>
        <h2 className="studio-title">One engineer or a team?</h2>
        <p className="studio-lede wide">
          I’m Sahil, your engineering contact at Pankh. Start with me on a small
          job and add people if it grows. We agree on the scope, who’s involved
          and the cost before work begins.
        </p>
        <div className="model-grid">
          {models.map(({ title, icon: Icon, tag, body, fit, pay }) => (
            <article key={title}>
              <div>
                <Icon />
                <span>{tag}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              <p>
                <strong>Good fit for</strong> {fit}
              </p>
              <p>
                <strong>You pay</strong> {pay}
              </p>
              <a href="#contact" onClick={() => setModel(tag)}>
                Discuss this option <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
