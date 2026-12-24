import { siteUrl } from "./site";

/** Facts about a page for search engines. They need full addresses, so nothing renders until the domain is set. */
export function StructuredData({
  build,
}: {
  build: (siteUrl: string) => object[];
}) {
  if (!siteUrl) return null;
  const data = { "@context": "https://schema.org", "@graph": build(siteUrl) };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** The last crumb is the current page, so it has no address. */
export const breadcrumbs = (base: string, trail: [string, string?][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    ...(path !== undefined && { item: base + path }),
  })),
});
