const steps = [
  {
    title: "Scope",
    text: "We map the task and agree on limits, approvals and price.",
    get: "a workflow map and a written scope.",
  },
  {
    title: "Prototype",
    text: "You try a small version on sample cases, and we adjust it together.",
    get: "a working prototype.",
  },
  {
    title: "Build and test",
    text: "We connect your real systems and test errors, permissions and odd cases.",
    get: "the code and a test report.",
  },
  {
    title: "Launch and hand over",
    text: "We release in stages with a way back, then walk your team through it.",
    get: "operating notes and a handover session.",
  },
];

export function Process() {
  return (
    <section id="process" className="studio-section bg-white">
      <div className="studio-shell">
        <div className="kicker">Process</div>
        <h2 className="studio-title">From first call to handover</h2>
        <p className="studio-lede wide">
          Small jobs move through these steps in one go. Larger ones repeat
          steps two and three for each milestone.
        </p>
        <ol className="steps">
          {steps.map(({ title, text, get }, i) => (
            <li key={title}>
              <span aria-hidden>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <p>
                <strong>You get</strong> {get}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
