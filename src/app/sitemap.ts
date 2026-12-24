import type { MetadataRoute } from "next";
import { services } from "@/components/pankh/service-data";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  // A sitemap needs full addresses, so it stays empty until the domain is set.
  if (!siteUrl) return [];
  const paths = [
    "",
    "/services",
    "/sample-project",
    ...services.map(({ slug }) => "/services/" + slug),
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}
