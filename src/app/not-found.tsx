import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/pankh/navigation";
import { Footer } from "@/components/pankh/footer";

export const metadata: Metadata = { title: "Page not found | Pankh" };

export default function NotFound() {
  return (
    <>
      <Navigation contact="/#contact" />
      <main id="main">
        <section className="studio-hero service-hero">
          <div className="studio-shell intro-text">
            <div className="kicker">Error 404</div>
            <h1>We can’t find that page</h1>
            <p>The link may be old or mistyped.</p>
            <div className="flex flex-wrap gap-3">
              <Link className="studio-cta" href="/services">
                See all services <ArrowRight />
              </Link>
              <Link className="studio-cta ghost" href="/">
                Go to the home page
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer contact="/#contact" />
    </>
  );
}
