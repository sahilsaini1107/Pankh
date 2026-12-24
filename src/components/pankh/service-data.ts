export type Service = {
  slug: string;
  name: string;
  /** One line for the service index. */
  line: string;
  headline: string;
  body: string;
  /** Situations where a client needs this. */
  signs: string[];
  /** What the client receives. */
  get: string[];
  /** The smallest sensible first project. */
  first: string;
  tools: string[];
};

export type ServiceGroup = {
  id: string;
  name: string;
  intro: string;
  items: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "automate",
    name: "Automate",
    intro: "Hand repeat work to software, with a person on the decisions.",
    items: [
      {
        slug: "workflow-automation",
        name: "Workflow automation",
        line: "Connect the steps your team repeats every day.",
        headline: "Stop doing the same task by hand every day",
        body: "Show us one task your team repeats. We map each handoff, automate the steps that follow clear rules and send the odd cases to a person.",
        signs: [
          "Someone copies data from one app to another",
          "Work waits in an inbox until somebody notices it",
          "A process breaks when one person is on leave",
        ],
        get: [
          "A map of the current process with time per case",
          "A working automation with retries and alerts",
          "Approval rules for payments, messages and deletions",
          "A guide your team can use to change it",
        ],
        first: "One recurring task, automated from start to finish.",
        tools: ["n8n", "Python", "Webhooks", "Slack", "Google Workspace"],
      },
      {
        slug: "ai-agents",
        name: "AI agents",
        line: "Assistants that look things up, decide the next step and act.",
        headline: "AI agents that finish the task and ask when it matters",
        body: "Some work can’t be written as fixed rules. We build agents that read the request, check your systems, choose the next step and stop for approval when it matters.",
        signs: [
          "Your team reads messages to work out what to do next",
          "Each case needs information from several systems",
          "A chatbot answers questions but can’t finish the task",
        ],
        get: [
          "An agent connected to the tools you choose",
          "Permissions for what it can read, write and approve",
          "A test set built from real requests",
          "A log of every action it takes",
        ],
        first: "One agent that drafts, while a person approves every action.",
        tools: ["Claude", "OpenAI", "LangGraph", "Pydantic AI", "MCP"],
      },
      {
        slug: "code-to-agentic-workflows",
        name: "Code to agentic workflows",
        line: "Turn scripts and apps you already have into tools an agent can use.",
        headline: "Keep the code you trust and add an agent on top",
        body: "Your scripts already hold years of business rules. We wrap the useful functions as tools, then add an agent that can choose which one to run, pause for approval and pick up where it stopped.",
        signs: [
          "Only one developer knows how to run the scripts",
          "Scheduled jobs fail and nobody can explain why",
          "You want AI features without rewriting the product",
        ],
        get: [
          "A review of which functions are ready to expose",
          "Typed tools with input checks and safe defaults",
          "Checkpoints, so a stopped run can resume",
          "Regression tests that compare old and new output",
        ],
        first: "One existing function, wrapped, tested and used by an agent.",
        tools: ["Python", "TypeScript", "LangGraph", "Claude Agent SDK", "MCP"],
      },
      {
        slug: "voice-and-chat-agents",
        name: "Voice and chat agents",
        line: "Answer calls, WhatsApp and web chat, then hand over cleanly.",
        headline: "Answer customers when your team can’t",
        body: "We build AI voice agents and chatbots for phone, WhatsApp and your website. They answer from approved information, book or update records and pass difficult conversations to a person with the full history.",
        signs: [
          "Calls go unanswered at busy hours or overnight",
          "Most messages ask the same ten questions",
          "Customers repeat themselves after every transfer",
        ],
        get: [
          "Conversation flows for your most common requests",
          "Booking, order or ticket lookups in your system",
          "Clear disclosure that the customer is talking to AI",
          "Handoff rules with the transcript attached",
        ],
        first: "One channel and your three most common requests.",
        tools: ["WhatsApp", "OpenAI", "Claude", "HubSpot", "Google Calendar"],
      },
      {
        slug: "document-processing",
        name: "Document processing",
        line: "Read invoices, forms and contracts into clean records.",
        headline: "Turn paperwork into data you can use",
        body: "We automate invoice processing and data entry from PDFs, scans and emails. The system reads each field, checks it against your records and flags anything uncertain. Every value links back to the page it came from.",
        signs: [
          "Staff retype invoices, forms or bills of lading",
          "Errors turn up weeks after the document arrived",
          "You search folders to answer a simple question",
        ],
        get: [
          "Extraction for the document types you choose",
          "Checks against orders, customers or policies",
          "A review queue for low-confidence fields",
          "An export or direct sync to your system",
        ],
        first: "One document type, tested on a sample you provide.",
        tools: ["Claude", "Gemini", "Python", "PostgreSQL", "Google Drive"],
      },
      {
        slug: "knowledge-assistants",
        name: "Knowledge assistants",
        line: "Search your own documents and get answers with sources (RAG).",
        headline: "Ask your documents a question and see the source",
        body: "We build chatbots that answer questions from your company documents and cite the original. People only see answers from files they’re allowed to open. Developers call this retrieval-augmented generation (RAG).",
        signs: [
          "New hires ask the same people the same questions",
          "Policies live in five places and three versions",
          "Public AI tools give confident answers that are wrong for you",
        ],
        get: [
          "A searchable index of approved sources",
          "Answers with links to the exact passage",
          "Access rules that follow your existing permissions",
          "A list of questions your documents don’t answer",
        ],
        first: "One team, one document collection and fifty real questions.",
        tools: ["LlamaIndex", "pgvector", "Qdrant", "Claude", "Notion"],
      },
    ],
  },
  {
    id: "connect",
    name: "Connect",
    intro: "Get your data and software ready for agents to use.",
    items: [
      {
        slug: "mcp-servers",
        name: "MCP servers",
        line: "A connector that lets Claude, ChatGPT and other assistants use your software, within limits you set.",
        headline: "Let AI assistants use your software on your terms",
        body: "The Model Context Protocol (MCP) is an open standard for connecting AI assistants to other software. We build servers that offer selected features of your product, database or internal tools, with sign-in and limits you control.",
        signs: [
          "Your team pastes company data into AI chats",
          "Customers ask if your product works with their assistant",
          "Each AI project builds the same integration again",
        ],
        get: [
          "A custom MCP server for your system",
          "Secure sign-in (OAuth) and access per user",
          "Read-only tools first, write access when you’re ready",
          "Logs, tests and setup notes for developers",
        ],
        first: "A read-only server with two or three useful tools.",
        tools: ["MCP", "FastAPI", "TypeScript", "OAuth", "Docker"],
      },
      {
        slug: "software-integrations",
        name: "Software integrations",
        line: "Make your CRM, ERP, store and accounts share the same facts.",
        headline: "Make your software work together",
        body: "We connect the systems you already pay for so a change in one shows up in the others. When there’s no ready-made connector, we build one through the API, a database or file exports.",
        signs: [
          "Sales and finance report different numbers",
          "Staff keep a spreadsheet to bridge two systems",
          "An older system has no modern connector",
        ],
        get: [
          "A map of which system owns each piece of data",
          "Two-way or one-way sync with duplicate checks",
          "Alerts and replay when an update fails",
          "Documentation for every field we move",
        ],
        first: "Two systems and the one record they disagree about.",
        tools: ["REST APIs", "Webhooks", "HubSpot", "SAP", "Stripe"],
      },
      {
        slug: "data-cleanup-and-migration",
        name: "Data cleanup and migration",
        line: "Fix duplicates and gaps, then move records and check that the counts match.",
        headline: "Fix the data before you build on it",
        body: "We profile your spreadsheets, exports and databases, remove duplicates, fill gaps where the answer is known and move the result to its new home. You approve uncertain matches.",
        signs: [
          "The same customer appears under three names",
          "You’re changing CRM, ERP or database",
          "Nobody trusts the report without checking it",
        ],
        get: [
          "A data quality report before any changes",
          "Agreed rules for matching and formatting",
          "A trial run with record counts that reconcile",
          "A backup and a way to go back",
        ],
        first: "A quality report on one source, with a cleaned sample.",
        tools: ["Python", "SQL", "PostgreSQL", "Excel", "Supabase"],
      },
      {
        slug: "data-pipelines",
        name: "Data pipelines and reporting",
        line: "Fresh, tested data for dashboards, forecasts and agents.",
        headline: "One set of numbers, updated on schedule",
        body: "We build scheduled or live pipelines that collect data from your apps, test it on arrival and load it where people and agents can query it. Dashboards come from the same tables.",
        signs: [
          "Reports take a day to put together each week",
          "Dashboards break when a column changes",
          "Agents need data that is spread across apps",
        ],
        get: [
          "Pipelines with tests for missing or late data",
          "A warehouse or database with clear definitions",
          "Dashboards for the questions you ask most",
          "A guide to fixing failures and reloading missed data",
        ],
        first: "One source, one tested pipeline and one report.",
        tools: ["BigQuery", "Snowflake", "PostgreSQL", "Python", "SQL"],
      },
    ],
  },
  {
    id: "build",
    name: "Build",
    intro: "New software, or a better version of what you run today.",
    items: [
      {
        slug: "custom-software",
        name: "Custom software and internal tools",
        line: "Portals, dashboards and apps shaped around how you work.",
        headline: "Software that fits the way you already work",
        body: "When off-the-shelf tools force awkward workarounds, we build the missing part: client portals, admin panels, approval systems, mobile apps or a whole platform.",
        signs: [
          "An important process runs in a shared spreadsheet",
          "You pay for a large tool and use a small part of it",
          "Clients email to ask for updates they could look up",
        ],
        get: [
          "A clickable prototype before the full build",
          "A tested web or mobile app with user roles",
          "Deployment to your own cloud account",
          "Source code and operating notes",
        ],
        first: "A prototype of the one screen people need most.",
        tools: ["Next.js", "React", "FastAPI", "PostgreSQL", "AWS"],
      },
      {
        slug: "products-and-mvps",
        name: "Products and MVPs",
        line: "Take an idea to a first release that real users can try.",
        headline: "Get your idea in front of real users",
        body: "We help founders cut the scope to what must be proven, then design, build and launch it. You see a working version at every demo.",
        signs: [
          "You have an idea and early interest but no engineers",
          "Your prototype can’t handle paying customers",
          "You need something real to show investors or partners",
        ],
        get: [
          "A first-release plan with clear limits",
          "Design, app, sign-in, payments and hosting",
          "Usage tracking for the question you need answered",
          "A codebase your future team can take over",
        ],
        first: "A scoping session that ends with a release plan and estimate.",
        tools: ["Next.js", "Supabase", "Stripe", "Vercel", "TypeScript"],
      },
      {
        slug: "agent-ready-products",
        name: "Agent-ready stores and products",
        line: "Help AI assistants find, understand and buy from you.",
        headline: "Be ready when the customer is an AI assistant",
        body: "People now ask assistants to compare products and complete purchases. We prepare your catalog, content and checkout so those assistants can read accurate details and act on them.",
        signs: [
          "Assistants describe your product incorrectly",
          "Prices and stock only load after a page script runs",
          "Your SaaS product has an API but no agent access",
        ],
        get: [
          "A check of how assistants read your site today",
          "Structured product data and pages that load without scripts",
          "An MCP server or agent checkout where it fits",
          "Rules for which bots can access what",
        ],
        first: "A readiness check on your ten most important pages.",
        tools: ["Shopify", "Stripe", "MCP", "Next.js", "REST APIs"],
      },
      {
        slug: "legacy-modernization",
        name: "Legacy modernization",
        line: "Update old systems in stages while the business keeps running.",
        headline: "Replace the old system one piece at a time",
        body: "We document what the system does, add tests around it and move one part at a time. We agree on a way back before each release, so nobody has to bet the business on a single switchover.",
        signs: [
          "Few people understand the system and one is retiring",
          "Security updates have stopped",
          "Every small change takes weeks",
        ],
        get: [
          "A plain-language map of the current system",
          "Tests that capture today’s behavior",
          "Staged releases with a way back",
          "An API so new tools can connect early",
        ],
        first: "A system health check and a staged plan.",
        tools: ["Python", "Node.js", "Docker", "PostgreSQL", "CI/CD"],
      },
      {
        slug: "ai-built-app-rescue",
        name: "AI-built app rescue",
        line: "Get an app built with AI tools ready for real users.",
        headline: "Get your AI-built app ready for real users",
        body: "We review and repair vibe-coded apps built with tools such as Lovable, Bolt or Cursor. We check sign-in, permissions and data handling, fix the risky parts and keep what works.",
        signs: [
          "Each new prompt breaks something that worked",
          "You aren’t sure who can see customer data",
          "It slows down or fails with more than a few users",
        ],
        get: [
          "A review of security, data access and structure",
          "A fix list in order of risk",
          "Repairs with tests, backups and monitoring",
          "Project rules so your AI tools stay consistent",
        ],
        first: "A code and security review with a ranked fix list.",
        tools: ["Next.js", "Supabase", "GitHub", "TypeScript", "Vercel"],
      },
    ],
  },
  {
    id: "run",
    name: "Run",
    intro: "Keep agents accurate, secure and affordable after launch.",
    items: [
      {
        slug: "agent-testing",
        name: "Agent testing and evaluation",
        line: "Find out where an agent fails before your customers do.",
        headline: "Know how often your agent gets it right",
        body: "A good demo proves one case. We build a test set from real requests, awkward inputs and tool failures, then score the agent each time a prompt, model or tool changes.",
        signs: [
          "A pilot looks good but nobody will approve launch",
          "Quality changed after a model update",
          "You find mistakes through complaints",
        ],
        get: [
          "A reusable test set with pass criteria",
          "Scores for accuracy, wrong actions and escalation",
          "Cost and time per completed task",
          "A ranked list of fixes",
        ],
        first: "A test of one agent against fifty real cases.",
        tools: ["LangSmith", "Python", "Claude", "OpenAI", "GitHub"],
      },
      {
        slug: "agent-security",
        name: "Agent security and governance",
        line: "Set what agents can touch, who approves and what gets logged.",
        headline: "Give agents access without losing control",
        body: "An agent that can act can also act wrongly. We limit permissions, test for tool misuse and prompt injection (hidden instructions in a message or file), and set up approvals and audit logs. The OWASP Top 10 for Agentic Applications is our checklist.",
        signs: [
          "Agents share one admin key",
          "Teams are adopting AI tools without a list of them",
          "A client or auditor has asked how you control AI",
        ],
        get: [
          "A register of agents, owners and access",
          "Least-access permissions and approval rules",
          "Attack tests with findings and fixes",
          "Audit logs and a way to switch an agent off",
        ],
        first: "An access and risk review of one live agent.",
        tools: ["OAuth", "MCP", "LangSmith", "AWS", "Docker"],
      },
      {
        slug: "operations-and-support",
        name: "Monitoring, cost control and support",
        line: "Regular checks on your apps, agents and AI bill after launch.",
        headline: "Someone to call after launch",
        body: "We monitor your apps and agents, fix faults, update dependencies and keep model costs in check. The monthly scope, response times and incident owner are agreed in writing.",
        signs: [
          "The original developer has moved on",
          "Your AI bill grows faster than usage",
          "You hear about outages from customers",
        ],
        get: [
          "Uptime, error and cost dashboards",
          "Agreed response times and a named contact",
          "Regular updates, backups and agent retests",
          "A monthly note on what changed and what’s next",
        ],
        first: "A one-month review of reliability and cost.",
        tools: ["Docker", "AWS", "LangSmith", "GitHub Actions", "Vercel"],
      },
    ],
  },
  {
    id: "advise",
    name: "Advise",
    intro: "Decide what to do first and bring your team along.",
    items: [
      {
        slug: "agentic-readiness-audit",
        name: "Agentic readiness audit",
        line: "Find the workflows worth automating and what’s in the way.",
        headline: "Find out where an agent is worth building first",
        body: "This is an AI readiness assessment based on your actual workflows. We score each one by value and difficulty, and check whether your data and systems are ready. Sometimes the right answer is a simple script.",
        signs: [
          "Leadership wants AI but nobody has picked a starting point",
          "You ran a pilot and it went nowhere",
          "Vendors are pitching and you need a neutral view",
        ],
        get: [
          "A ranked list of workflows with expected value",
          "Data, access and risk gaps for each",
          "A build, buy or leave-alone recommendation",
          "A costed plan for the first project",
        ],
        first: "Interviews with one team and a review of its top five tasks.",
        tools: ["Process mapping", "Data review", "Cost model"],
      },
      {
        slug: "fractional-cto",
        name: "Fractional CTO",
        line: "Technical judgment without a full-time hire.",
        headline: "Technical leadership a few days a month",
        body: "I join your planning, review architecture, compare vendors and help you hire. You get one person who can explain the trade-offs and read the code.",
        signs: [
          "You’re making technical decisions without an engineer",
          "Agencies give you estimates you can’t judge",
          "Your developers need direction and review",
        ],
        get: [
          "A technical roadmap tied to business goals",
          "Architecture, code and vendor reviews",
          "Help with hiring and interviews",
          "A regular call and written decisions",
        ],
        first: "A review of your roadmap, team and current systems.",
        tools: ["Architecture review", "Vendor review", "Hiring support"],
      },
      {
        slug: "team-training",
        name: "Team training",
        line: "Teach your people to use, check and extend AI workflows.",
        headline: "Teach your team to use and check AI",
        body: "Hands-on sessions built around your real tasks. Office teams learn to use and check AI output. Developers learn to build agents, MCP servers and tests in your codebase.",
        signs: [
          "You bought AI licenses and few people use them",
          "Staff worry about what they’re allowed to share",
          "Developers use AI tools in very different ways",
        ],
        get: [
          "Workshops using your own examples",
          "Simple rules for data and review",
          "Templates your team can reuse",
          "Follow-up sessions after people have tried it",
        ],
        first: "A half-day workshop for one team.",
        tools: ["Claude", "ChatGPT", "n8n", "MCP", "GitHub"],
      },
    ],
  },
];

export const services = serviceGroups.flatMap((group) => group.items);

export const findService = (slug: string) =>
  services.find((service) => service.slug === slug);
