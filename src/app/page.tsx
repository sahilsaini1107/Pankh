import { Navigation } from "@/components/pankh/navigation";
import { Hero } from "@/components/pankh/hero";
import { Services } from "@/components/pankh/services";
import { FirstProject } from "@/components/pankh/first-project";
import { Why } from "@/components/pankh/why";
import { Work } from "@/components/pankh/work";
import { Industries } from "@/components/pankh/industries";
import { Programs } from "@/components/pankh/programs";
import { Process } from "@/components/pankh/process";
import { TechStack } from "@/components/pankh/tech-stack";
import { Faq } from "@/components/pankh/faq";
import { Contact } from "@/components/pankh/contact";
import { Footer } from "@/components/pankh/footer";
import { InquiryProvider } from "@/components/pankh/inquiry";
import { pageMetadata } from "./site";
import { StructuredData } from "./structured-data";

const description =
  "Hire an independent engineer or a small team to automate workflows, build AI agents and MCP servers, connect your software and fix your data.";

export const metadata = pageMetadata(
  "AI agents, automation and custom software",
  description,
  "/",
);

export default function Home() {
  return (
    <>
      <StructuredData
        build={(url) => [
          {
            "@type": "Organization",
            "@id": url + "/#org",
            name: "Pankh",
            url,
            logo: url + "/apple-icon.png",
            description,
            email: "pankh.space@gmail.com",
            telephone: "+918949676260",
            address: { "@type": "PostalAddress", addressCountry: "IN" },
            founder: { "@type": "Person", name: "Sahil Saini" },
          },
          {
            "@type": "WebSite",
            "@id": url + "/#website",
            name: "Pankh",
            url,
            publisher: { "@id": url + "/#org" },
          },
        ]}
      />
      <Navigation />
      <InquiryProvider>
        <main id="main">
          <Hero />
          <Services />
          <FirstProject />
          <Why />
          <Work />
          <Industries />
          <Programs />
          <Process />
          <TechStack />
          <Faq />
          <Contact />
        </main>
      </InquiryProvider>
      <Footer />
    </>
  );
}
