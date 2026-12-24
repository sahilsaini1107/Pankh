import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Pankh — Building Intelligent Products, Financial Systems & AI-Powered Businesses",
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
  authors: [{ name: "Pankh" }],
  openGraph: {
    title: "Pankh — From Idea to Intelligent Product",
    description:
      "We partner with founders, startups, and enterprises to design, build, automate, and scale products that create lasting business value.",
    type: "website",
    siteName: "Pankh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pankh — From Idea to Intelligent Product",
    description:
      "We partner with founders, startups, and enterprises to design, build, automate, and scale products that create lasting business value.",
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
