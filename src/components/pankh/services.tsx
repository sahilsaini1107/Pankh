"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { serviceIcons } from "./service-icons";
import { serviceGroups, services } from "./service-data";

export function Services() {
  const [active, set] = useState(0);
  return (
    <section className="studio-section" id="services">
      <div className="studio-shell">
        <div className="kicker">Services</div>
        <h2 className="studio-title">What do you need help with?</h2>
        <p className="studio-lede wide">
          Not sure which one fits?{" "}
          <a className="text-link" href="#first-project">
            Answer three questions
          </a>{" "}
          or{" "}
          <Link className="text-link" href="/services">
            compare all {services.length} services
          </Link>
          .
        </p>
        <div className="service-browser">
          <div role="group" aria-label="Select a type of service">
            {serviceGroups.map(({ id, name, intro }, i) => {
              const Icon = serviceIcons[id];
              return (
                <button
                  key={id}
                  aria-pressed={active === i}
                  aria-controls={"services-" + id}
                  onClick={() => set(i)}
                >
                  <Icon />
                  <span>
                    {name}
                    <small>{intro}</small>
                  </span>
                  <ChevronRight />
                </button>
              );
            })}
          </div>
          {/* Every group stays in the page so search engines can follow the links. */}
          {serviceGroups.map((group, i) => (
            <article
              key={group.id}
              id={"services-" + group.id}
              hidden={active !== i}
            >
              <ul className="service-list">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
