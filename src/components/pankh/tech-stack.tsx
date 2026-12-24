import { Directory } from "./directory";

export function TechStack() {
  return (
    <section id="tech-stack" className="studio-section">
      <div className="studio-shell">
        <div className="kicker">Technology</div>
        <h2 className="studio-title">Keep the software you already use</h2>
        <p className="studio-lede wide">
          We link your apps through their own connections (APIs and webhooks).
          If an AI assistant needs access, we build an MCP server, a standard
          connector for AI. For new software, we choose tools your team can
          maintain.
        </p>
        <Directory />
      </div>
    </section>
  );
}
