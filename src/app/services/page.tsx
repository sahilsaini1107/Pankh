import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/pankh/navigation";
import { Footer } from "@/components/pankh/footer";
import { Contact } from "@/components/pankh/contact";
import { InquiryProvider } from "@/components/pankh/inquiry";
import { serviceGroups, services } from "@/components/pankh/service-data";
import { serviceIcons } from "@/components/pankh/service-icons";
import { pageMetadata } from "../site";
import { breadcrumbs, StructuredData } from "../structured-data";

export const metadata = pageMetadata(
  "AI, automation and software services",
  `Compare ${services.length} services for automating work, building AI agents, connecting software and fixing data. Each page shows what you get and a good first project.`,
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        build={(url) => [breadcrumbs(url, [["Home", ""], ["Services"]])]}
      />
      <Navigation />
      <InquiryProvider>
        <main id="main">
          <section className="studio-hero service-hero">
            <div className="studio-shell intro-text">
              <nav className="kicker" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden>/</span>
                <span aria-current="page">Services</span>
              </nav>
              <h1>AI, automation and software services</h1>
              <p>
                {services.length} services in five groups. Each page explains
                when you need it, what you get and a small project to start
                with.
              </p>
              <a className="studio-cta" href="/#first-project">
                Help me choose <ArrowRight />
              </a>
            </div>
          </section>
          <section className="studio-section">
            <div className="studio-shell service-index">
              {serviceGroups.map((group) => {
                const Icon = serviceIcons[group.id];
                return (
                  <section key={group.id} aria-labelledby={group.id}>
                    <div>
                      <Icon aria-hidden />
                      <h2 id={group.id}>{group.name}</h2>
                      <p>{group.intro}</p>
                    </div>
                    <ul className="service-list cards">
                      {group.items.map((service) => (
                        <li key={service.slug}>
                          <Link href={"/services/" + service.slug}>
                            <strong>{service.name}</strong>
                            <span>{service.line}</span>
                            <ArrowUpRight />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </section>
          <Contact />
        </main>
      </InquiryProvider>
      <Footer />
    </>
  );
}
