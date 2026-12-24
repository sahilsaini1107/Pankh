"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { changes, sharing } from "./first-project-data";
import { services } from "./service-data";
import { models } from "./programs";
import { useInquiry } from "./inquiry";

const ongoing = ["operations-and-support", "fractional-cto"];

/** Three questions that lead an unsure visitor to one service. */
function Finder() {
  const { choose, suggestModel, addBrief } = useInquiry();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [error, setError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const change = changes[answers[0] ?? 0];
  const steps = [
    {
      question: "What would you like to change?",
      options: changes.map((c) => c.label),
    },
    { question: change.question, options: change.options.map((o) => o.label) },
    {
      question: "What could you share to get started?",
      options: sharing.map((s) => s.label),
    },
  ];

  function go(to: number) {
    moved.current = true;
    setError(false);
    setStep(to);
  }

  function answer(value: number) {
    setError(false);
    // A new first answer changes the second question, so that answer is cleared.
    setAnswers((a) =>
      step === 0 ? [value, null, a[2]] : a.map((old, i) => (i === step ? value : old)),
    );
  }

  if (step < 3) {
    const { question, options } = steps[step];
    return (
      <form
        className="finder"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (answers[step] === null) setError(true);
          else go(step + 1);
        }}
      >
        <p className="kicker">Question {step + 1} of 3</p>
        <fieldset aria-describedby={error ? "finder-error" : undefined}>
          <legend>
            <h3 ref={heading} tabIndex={-1}>
              {question}
            </h3>
          </legend>
          {options.map((label, i) => (
            <label key={question + label}>
              <input
                type="radio"
                name={"finder-" + step}
                checked={answers[step] === i}
                onChange={() => answer(i)}
              />
              {label}
            </label>
          ))}
        </fieldset>
        {error && (
          <p className="finder-error" id="finder-error" role="alert">
            Choose the closest answer to continue.
          </p>
        )}
        <div className="finder-foot">
          {step > 0 && (
            <button type="button" className="studio-cta ghost" onClick={() => go(step - 1)}>
              <ArrowLeft /> Back
            </button>
          )}
          <button type="submit" className="studio-cta">
            {step === 2 ? "See my first project" : "Next"} <ArrowRight />
          </button>
        </div>
      </form>
    );
  }

  const detail = change.options[answers[1] ?? 0];
  const share = sharing[answers[2] ?? 0];
  const service = services.find((s) => s.slug === detail.slug)!;

  function handOver() {
    choose("First project: " + service.name);
    suggestModel(ongoing.includes(service.slug) ? models[2].tag : "");
    addBrief(
      [
        "What we’d like to change: " + change.label,
        "More detail: " + detail.label,
        "What we can share: " + share.label,
        "Suggested first project: " + service.first,
        "",
        "The task, the tools we use and the result we want:",
        "",
      ].join("\n"),
    );
  }

  return (
    <div className="finder">
      <p className="kicker">A good place to start</p>
      <h3 ref={heading} tabIndex={-1}>
        {service.name}
      </h3>
      <p>{service.first}</p>
      <ul>
        {service.get.slice(0, 2).map((item) => (
          <li key={item}>
            <Check aria-hidden />
            {item}
          </li>
        ))}
      </ul>
      <p>{share.note}</p>
      <div className="finder-foot">
        <a className="studio-cta" href="#contact" onClick={handOver}>
          Use this in my message <ArrowRight />
        </a>
        <Link className="studio-link" href={"/services/" + service.slug}>
          Read about this service <ArrowUpRight />
        </Link>
      </div>
      <p className="finder-note">
        This suggestion is based on three answers. It isn’t a quote.{" "}
        <button
          type="button"
          onClick={() => {
            setAnswers([null, null, null]);
            go(0);
          }}
        >
          Start again
        </button>
      </p>
    </div>
  );
}

export function FirstProject() {
  return (
    <section className="studio-section" id="first-project">
      <div className="studio-shell finder-grid">
        <div>
          <div className="kicker">Find your first project</div>
          <h2 className="studio-title">Not sure where to start?</h2>
          <p className="studio-lede">
            Answer three questions and we’ll suggest one small project to begin
            with. Nothing is sent until you submit the contact form.
          </p>
        </div>
        <Finder />
      </div>
    </section>
  );
}
