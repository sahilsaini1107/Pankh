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
              Custom software.
              <br />
              <em>AI agents.</em>
              <br />
              Less busywork.
            </h1>
            <p>
              I’m Sahil Saini. I build software, connect your tools and turn
              repetitive work into reliable AI workflows. Work with me directly
              or bring in my team for a larger build.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="studio-cta" href="#contact">
                Tell me about your project <ArrowUpRight />
              </a>
              <a className="studio-cta ghost" href="#work">
                See the work <ArrowDown />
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
