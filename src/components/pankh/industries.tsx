"use client";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { industries } from "./industry-data";
import { useInquiry } from "./inquiry";
import { Choice } from "./choice";

const fields = industries.map(({ name }, i) => ({ value: String(i), label: name }));

export function Industries() {
  const { choose } = useInquiry();
  const [active, set] = useState(0);
  return (
    <section className="studio-section bg-white" id="industries">
      <div className="studio-shell sector">
        <div>
          <div className="kicker">Industry examples</div>
          <h2 className="studio-title">Where could you save time?</h2>
          <p className="studio-lede">
            Choose your field to see three jobs an agent could take on first,
            and what should stay with a person.
          </p>
          <label htmlFor="sector-choice">Your field</label>
          <Choice
            id="sector-choice"
            value={String(active)}
            onChange={(v) => set(Number(v))}
            options={fields}
          />
          {industries.map(
            ({ name, fact }, i) =>
              fact && (
                <p key={name} className="source" hidden={active !== i}>
                  {fact.text}{" "}
                  <a href={fact.url} target="_blank" rel="noreferrer">
                    {fact.source}
                  </a>
                </p>
              ),
          )}
        </div>
        {/* Every industry stays in the page so search engines can read it. */}
        <div aria-live="polite">
          {industries.map(({ name, jobs, person }, i) => (
            <article key={name} hidden={active !== i}>
              <h3>{name}</h3>
              <strong>An agent can</strong>
              <ul>
                {jobs.map((job) => (
                  <li key={job}>
                    <Check aria-hidden />
                    {job}
                  </li>
                ))}
              </ul>
              <div>
                <strong>Stays with a person</strong>
                <p>{person}</p>
              </div>
              <a
                className="studio-link"
                href="#contact"
                onClick={() => choose(name)}
              >
                Ask about one of these jobs <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
