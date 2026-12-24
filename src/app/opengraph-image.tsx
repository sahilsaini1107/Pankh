import { ImageResponse } from "next/og";
import { Mark } from "@/components/pankh/logo";

export const alt = "Pankh. Your industry is going agentic. Go first.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(115deg, #faf9f6 45%, #e2d9fb)",
        color: "#191816",
      }}
    >
      <div style={{ fontSize: 42, display: "flex", alignItems: "center", gap: 18 }}>
        <Mark size={68} /> Pankh
      </div>
      <div
        style={{
          fontSize: 100,
          lineHeight: 1.03,
          letterSpacing: -5,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div>Your industry is</div>
        <div style={{ color: "#5035a2" }}>going agentic.</div>
        <div>Go first.</div>
      </div>
      <div style={{ fontSize: 30, color: "#585660", display: "flex" }}>
        AI agents, automation, MCP servers and custom software
      </div>
    </div>,
    size,
  );
}
