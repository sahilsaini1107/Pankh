import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Pankh | Freelance AI & Software Engineering by Sahil Saini",
  description:
    "Pankh builds custom software, financial platforms and AI agents. Connect existing tools through MCP, automate daily work and migrate data with checks at every step.",
  keywords: [
    "Software Development Company",
    "Product Engineering Company",
    "AI Development Company",
    "Agentic AI Development",
    "FinTech Development Company",
    "Workflow Automation Services",
    "CTO as a Service",
    "MVP Development",
    "Pankh",
    "End-to-End Development",
  ],
  authors: [{ name: "Sahil Saini" }],
  openGraph: {
    title: "Pankh | Freelance AI & Software Engineering by Sahil Saini",
    description:
      "Work directly with Sahil Saini or hire a project team for custom software, AI agents, MCP integrations and data pipelines.",
    type: "website",
    siteName: "Pankh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pankh | Freelance AI & Software Engineering by Sahil Saini",
    description:
      "Work directly with Sahil Saini or hire a project team for custom software, AI agents, MCP integrations and data pipelines.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
