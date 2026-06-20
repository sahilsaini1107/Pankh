import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pankh — Building Intelligent Products, Financial Systems & AI-Powered Businesses",
  description:
    "Pankh is a Product Engineering, AI Innovation, and Financial Technology Company. We design, build, automate, and scale software products, AI systems, and financial platforms for ambitious businesses.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
