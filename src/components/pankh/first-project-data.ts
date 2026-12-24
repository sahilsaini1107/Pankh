/** Each second answer leads to one service, and all 21 services can be reached. */
export const changes: {
  label: string;
  question: string;
  options: { label: string; slug: string }[];
}[] = [
  {
    label: "Repeat work takes too much time",
    question: "Which sounds most like the work?",
    options: [
      { label: "Copying details or chasing approvals between apps", slug: "workflow-automation" },
      { label: "Retyping invoices, forms or contracts", slug: "document-processing" },
      { label: "Reading each request to decide what happens next", slug: "ai-agents" },
      { label: "Answering the same calls or messages", slug: "voice-and-chat-agents" },
      { label: "Searching documents for answers", slug: "knowledge-assistants" },
    ],
  },
  {
    label: "Our data or software doesn’t match up",
    question: "What goes wrong?",
    options: [
      { label: "Two systems show different records", slug: "software-integrations" },
      { label: "Records are duplicated, incomplete or need moving", slug: "data-cleanup-and-migration" },
      { label: "Reports are slow to prepare or keep breaking", slug: "data-pipelines" },
    ],
  },
  {
    label: "We need something built or fixed",
    question: "What do you have today?",
    options: [
      { label: "An app made with AI tools that isn’t ready for customers", slug: "ai-built-app-rescue" },
      { label: "An idea or early prototype for a new product", slug: "products-and-mvps" },
      { label: "A spreadsheet or tool we’ve outgrown", slug: "custom-software" },
      { label: "An old system that’s hard to change", slug: "legacy-modernization" },
    ],
  },
  {
    label: "We want AI to use our software",
    question: "What should it be able to use?",
    options: [
      { label: "Our product, database or internal tools", slug: "mcp-servers" },
      { label: "Scripts or an app we already run", slug: "code-to-agentic-workflows" },
      { label: "Our online store or product pages", slug: "agent-ready-products" },
    ],
  },
  {
    label: "We already run an app or agent",
    question: "What do you need?",
    options: [
      { label: "To know how often an agent gets it right", slug: "agent-testing" },
      { label: "To control what an agent can access", slug: "agent-security" },
      { label: "Someone to monitor and maintain it", slug: "operations-and-support" },
    ],
  },
  {
    label: "We don’t know yet",
    question: "What would help most?",
    options: [
      { label: "A ranked list of tasks worth automating", slug: "agentic-readiness-audit" },
      { label: "Advice on technical decisions", slug: "fractional-cto" },
      { label: "Training for our team", slug: "team-training" },
    ],
  },
];

export const sharing = [
  {
    label: "Examples and access to the system",
    note: "Bring a few to the first call, including any awkward ones.",
  },
  {
    label: "Examples only, such as files or screenshots",
    note: "That’s enough to begin. We can agree on access once the scope is clear.",
  },
  {
    label: "Nothing yet",
    note: "That’s fine. We’ll start with a call and tell you what we need before we quote.",
  },
];
