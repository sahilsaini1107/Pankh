"use client";
import { UserRound, Users, LifeBuoy, ArrowUpRight } from "lucide-react";
export const models = [
  {
    title: "Work with Sahil",
    icon: UserRound,
    tag: "Freelance project",
    body: "You and I scope one outcome together. I build it, walk you through the code and hand over a working solution.",
    fit: "a broken integration, an MCP server, a dashboard or a first automation.",
  },
  {
    title: "Hire a project team",
    icon: Users,
    tag: "Team delivery",
    body: "I lead the project and bring in specialists for the parts we need. You see working demos and have one person to call.",
    fit: "a startup launch, a financial platform, a data migration or an AI product.",
  },
  {
    title: "Keep us on call",
    icon: LifeBuoy,
    tag: "Ongoing support",
    body: "We agree on a monthly scope for fixes, monitoring and upgrades. I can also join planning meetings as a fractional CTO.",
    fit: "an existing app, a growing engineering team or an agent that needs regular testing.",
  },
];
export function Programs({ choose }: { choose: (value: string) => void }) {
  return (
    <section id="programs" className="studio-section bg-secondary">
      <div className="studio-shell" id="about">
        <div className="kicker">Ways to work together</div>
        <h2 className="studio-title">One engineer or a team?</h2>
        <p className="studio-lede">
          I’m Sahil, your engineering contact at Pankh. We’ll decide the scope,
          who’s involved and what it will cost before work begins.
        </p>
        <div className="model-grid">
          {models.map(({ title, icon: Icon, tag, body, fit }) => (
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
              <a href="#contact" onClick={() => choose(tag)}>
                Discuss this option <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
