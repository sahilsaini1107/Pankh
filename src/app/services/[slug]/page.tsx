import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Navigation } from "@/components/pankh/navigation";
import { Footer } from "@/components/pankh/footer";
import { Contact } from "@/components/pankh/contact";
import { InquiryProvider } from "@/components/pankh/inquiry";
import { findService, serviceGroups, services } from "@/components/pankh/service-data";
import { servicePages } from "@/components/pankh/service-pages";
import { serviceIcons } from "@/components/pankh/service-icons";
import { tools } from "@/components/pankh/tools";
import { pageMetadata } from "../../site";
import { breadcrumbs, StructuredData } from "../../structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return {};
  return pageMetadata(page.title, page.description, "/services/" + slug);
}

/** Services that sell advice list topics instead of tools. */
const advice = ["agentic-readiness-audit", "fractional-cto"];
const sampled = ["workflow-automation", "document-processing", "ai-agents"];

const logos = new Map<string, string>(
  Object.values(tools)
    .filter(([, logo]) => logo !== "api" && logo !== "agents")
    .map(([name, logo]) => [name, logo]),
);
const logoNames: Record<string, string> = {
  Claude: "Anthropic Claude",
  Gemini: "Google Gemini",
  "Claude Agent SDK": "Anthropic Claude",
  ChatGPT: "OpenAI",
};

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const { slug, name } = service;
  const { description, flow, needs, related } = servicePages[slug];
  const group = serviceGroups.find((g) => g.items.includes(service))!;
  const Icon = serviceIcons[group.id];
  const stages = [
    ["Starts with", "01"],
    ["Then", <Icon key="icon" size={20} />],
    ["Ends with", <Check key="check" size={20} />],
  ];
  return (
    <>
      <StructuredData
        build={(url) => [
          {
            "@type": "Service",
            "@id": url + "/services/" + slug + "#service",
            name,
            serviceType: name,
            description,
            url: url + "/services/" + slug,
            provider: {
              "@type": "Organization",
              "@id": url + "/#org",
              name: "Pankh",
              url,
            },
          },
          breadcrumbs(url, [["Home", ""], ["Services", "/services"], [name]]),
        ]}
      />
      <Navigation />
      <InquiryProvider topic={name}>
        <main id="main">
          <section className="studio-hero service-hero">
            <div className="studio-shell intro-grid">
              <div className="intro-text">
                <nav className="kicker" aria-label="Breadcrumb">
                  <Link href="/services">Services</Link>
                  <span aria-hidden>/</span>
                  <span aria-current="page">{name}</span>
                </nav>
                <h1>{service.headline}</h1>
                <p>{service.body}</p>
                <a className="studio-cta" href="#contact">
                  Ask about this service <ArrowRight />
                </a>
              </div>
              <div className="studio-lab flow-card">
                <div className="lab-body">
                  <div className="lab-head">For example</div>
                  <h2>How it could work</h2>
                  <ol>
                    {flow.map((step, i) => (
                      <li key={step}>
                        <div className="lab-icon" aria-hidden>
                          {stages[i][1]}
                        </div>
                        <div>
                          <span>{stages[i][0]}</span>
                          <strong>{step}</strong>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="lab-foot">Illustration, not a client result</div>
                </div>
              </div>
            </div>
          </section>

          <section className="studio-section">
            <div className="studio-shell detail-grid">
              <article>
                <h2>You might need this if</h2>
                <ul>
                  {service.signs.map((sign) => (
                    <li key={sign}>{sign}</li>
                  ))}
                </ul>
              </article>
              <article>
                <h2>What you get</h2>
                <ul>
                  {service.get.map((item) => (
                    <li key={item}>
                      <Check aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <div className="first-band">
                <div>
                  <div className="kicker">A good first project</div>
                  <h2>{service.first}</h2>
                  <a className="studio-link" href="#contact">
                    Start with this <ArrowRight />
                  </a>
                </div>
                <div>
                  <h3 className="kicker">
                    {advice.includes(slug) ? "What it covers" : "Usually built with"}
                  </h3>
                  <ul>
                    {service.tools.map((tool) => {
                      const logo = logos.get(logoNames[tool] ?? tool);
                      return (
                        <li key={tool}>
                          {logo && (
                            <img
                              src={"/tools/" + logo + ".svg"}
                              width="20"
                              height="20"
                              alt=""
                            />
                          )}
                          {tool}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
              <article className="needs">
                <h2>What we need from you</h2>
                <ul>
                  {needs.map((need) => (
                    <li key={need}>{need}</li>
                  ))}
                </ul>
                {sampled.includes(slug) && (
                  <Link className="studio-link" href="/sample-project">
                    See a sample first project <ArrowUpRight />
                  </Link>
                )}
              </article>
            </div>
            <div className="studio-shell related">
              <h2>Related services</h2>
              <ul className="service-list cards">
                {related.map((other) => {
                  const s = findService(other)!;
                  return (
                    <li key={other}>
                      <Link href={"/services/" + other}>
                        <strong>{s.name}</strong>
                        <span>{s.line}</span>
                        <ArrowUpRight />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
          <Contact />
        </main>
      </InquiryProvider>
      <Footer />
    </>
  );
}
