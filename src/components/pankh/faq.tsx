import Link from "next/link";
import { Plus } from "lucide-react";

const questions = [
  [
    "How much does a project cost?",
    "It depends on the scope. When the work is clear, we quote a fixed price before we start. When data quality or access is uncertain, we suggest a short paid review first, and you keep the findings either way.",
  ],
  [
    "Can I hire just one person for a small job?",
    "Yes. Many jobs only need one engineer, such as a broken integration, one automation or a code review. If the work grows, we can add people without starting again.",
  ],
  [
    "What’s an AI agent, and do we need one?",
    "Ordinary automation follows fixed steps. An agent reads the situation and chooses the next step, so it suits work where every case is a little different. If fixed rules will do, we’ll suggest those. They cost less to run and are easier to check.",
  ],
  [
    "How long does a project take?",
    "That depends on scope, access and how quickly questions get answered. The proposal gives dates for each stage. We start small, so you can try something working before the full build is finished.",
  ],
  [
    "Who will do the work?",
    "On a small job, I do. On a larger one, I lead and bring in specialists. You’ll know who is involved and what each person does before work begins, and I stay your contact throughout.",
  ],
  [
    "Will an agent act without asking us?",
    "Only where you allow it. Most new agents start by drafting, and a person approves. You decide which actions can run alone, such as confirming an open appointment. Payments, deletions and messages to customers can always need approval.",
  ],
  [
    "What happens to our data?",
    "You choose which systems we can reach, and we ask for the least access the job needs. Where possible we work inside your own accounts. If data can’t leave your environment, we plan around that from the first call.",
  ],
  [
    "Which AI models do you use?",
    "Whichever does your task well at a sensible cost. When the choice matters, we compare more than one on your examples. We also keep the design flexible, so you can switch later.",
  ],
  [
    "Do we need clean data or new software first?",
    "Usually not. We start from the tools and files you have. If something does need fixing first, we’ll tell you before you spend money on an agent.",
  ],
  [
    "What if something breaks after launch?",
    "Before launch we agree in writing who fixes faults and how to reach them. You get operating notes, and you can add monthly support if you want us to keep looking after it.",
  ],
  [
    "Where are you based?",
    "In India. We work remotely and agree on meeting times that suit both sides.",
  ],
];

export function Faq() {
  return (
    <section className="studio-section bg-white" id="faq">
      <div className="studio-shell faq">
        <div>
          <div className="kicker">Questions</div>
          <h2 className="studio-title">Before you get in touch</h2>
          <p className="studio-lede">
            For a worked example on paper, read a{" "}
            <Link className="text-link" href="/sample-project">
              sample first project
            </Link>
            .
          </p>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus aria-hidden />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
