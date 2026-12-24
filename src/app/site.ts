import type { Metadata } from "next";

/** Set NEXT_PUBLIC_SITE_URL to the live address so links and previews resolve. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export function pageMetadata(
  name: string,
  description: string,
  path: string,
): Metadata {
  const title = name + " | Pankh";
  const shared = { title, description, images: "/opengraph-image" };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, type: "website", siteName: "Pankh", url: path },
    twitter: { ...shared, card: "summary_large_image" },
  };
}
