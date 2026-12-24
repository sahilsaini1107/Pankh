import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Workflows } from "./workflows";
import { tools, type Tool } from "./tools";

const logos: Tool[] = [
  "slack",
  "hubspot",
  "shopify",
  "openai",
  "notion",
  "n8n",
  "stripe",
];

export function Hero() {
  return (
    <>
      <section className="studio-hero">
        <div className="studio-shell intro-grid">
          <div className="intro-text">
            <div className="kicker">
              <i />
              Independent engineer + project team
            </div>
            <h1>
              Your industry is <em className="sm:whitespace-nowrap">going agentic.</em>{" "}
              <span className="whitespace-nowrap">Go first.</span>
            </h1>
            <p>
              An AI agent reads a request, checks your systems and does the next step, with your approval where it matters. I’m Sahil Saini. My team and I build agents, automate workflows and connect the software you already use. Hire me alone or with the team.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="studio-cta" href="#contact">
                Tell me about your project <ArrowUpRight />
              </a>
              <a className="studio-cta ghost" href="#work">
                See examples <ArrowDown />
              </a>
            </div>
          </div>
          <Workflows />
        </div>
      </section>
      <div className="border-y bg-white">
        <div className="studio-shell logo-shelf">
          <span>Tools we connect</span>
          {logos.map((id) => (
            <a key={id} href="#tech-stack">
              <img
                width="25"
                height="25"
                src={"/tools/" + tools[id][1] + ".svg"}
                alt=""
              />
              {tools[id][0]}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
