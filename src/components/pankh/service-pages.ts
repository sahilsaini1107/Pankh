/** Content only the service pages use, kept out of the home page's download. */
export type ServicePage = {
  /** Search title and description. */
  title: string;
  description: string;
  /** An illustration of the service at work, not a client result. */
  flow: [string, string, string];
  /** What the client provides. */
  needs: string[];
  /** Slugs of three related services. */
  related: string[];
};

export const servicePages: Record<string, ServicePage> = {
  "workflow-automation": {
    title: "Workflow automation with n8n, Python and APIs",
    description:
      "We automate one repeat task from start to finish with n8n, Python and your existing apps. Clear rules run on their own and odd cases go to a person.",
    flow: [
      "An invoice arrives by email",
      "It’s matched to the purchase order",
      "Finance sees only the differences",
    ],
    needs: [
      "A walkthrough from the person who does the task today",
      "Ten to twenty recent cases, including the awkward ones",
      "Someone who can approve access to the apps involved",
    ],
    related: [
      "document-processing",
      "ai-agents",
      "software-integrations",
    ],
  },
  "ai-agents": {
    title: "AI agent development with human approval",
    description:
      "Custom AI agents that read a request, check your systems and prepare the next step. You set permissions, approve key actions and see a full log.",
    flow: [
      "A customer asks about a delivery",
      "The agent checks the date and returns policy",
      "Your team sends the prepared reply",
    ],
    needs: [
      "Real requests, with the answer your team would give",
      "Test accounts for the systems the agent will use",
      "A decision on which actions always need approval",
    ],
    related: [
      "knowledge-assistants",
      "agent-testing",
      "voice-and-chat-agents",
    ],
  },
  "code-to-agentic-workflows": {
    title: "Turn existing code into AI agent tools",
    description:
      "Keep the scripts and apps you trust. We wrap useful functions as tested tools, then add an AI agent that can run them and pause for your approval.",
    flow: [
      "Your nightly reconciliation script runs",
      "The assistant explains each mismatch",
      "It asks before updating the ledger",
    ],
    needs: [
      "Access to the repository and a test environment",
      "Time with someone who knows why the rules exist",
      "Past inputs and outputs to compare against",
    ],
    related: [
      "mcp-servers",
      "ai-agents",
      "legacy-modernization",
    ],
  },
  "voice-and-chat-agents": {
    title: "AI voice agents and WhatsApp chatbots",
    description:
      "AI agents for phone, WhatsApp and web chat that answer common requests, book or update records and pass hard cases to a person with the transcript.",
    flow: [
      "A patient asks to move a visit on WhatsApp",
      "The agent offers real openings and confirms one",
      "The front desk gets an alert",
    ],
    needs: [
      "Recent call notes or chat logs you’re allowed to share",
      "Approved answers on prices, hours and policies",
      "A person or shared inbox to take the handoffs",
    ],
    related: [
      "knowledge-assistants",
      "agent-testing",
      "software-integrations",
    ],
  },
  "document-processing": {
    title: "Invoice and document processing automation",
    description:
      "Extract data from invoices, forms and contracts, check it against your records and send uncertain fields for review. Start with one document type.",
    flow: [
      "Shipping documents arrive by email",
      "Invoice, packing list and order are compared",
      "You get a list of every mismatch",
    ],
    needs: [
      "Sample documents, including poor scans and odd layouts",
      "The correct values for some of them, to measure accuracy",
      "A reviewer for the fields the system isn’t sure about",
    ],
    related: [
      "workflow-automation",
      "data-cleanup-and-migration",
      "software-integrations",
    ],
  },
  "knowledge-assistants": {
    title: "RAG chatbots for company documents",
    description:
      "An internal AI assistant that answers from your policies, manuals and tickets, links to the source and follows your existing file permissions.",
    flow: [
      "A technician asks how to reset a machine",
      "The assistant finds the steps for that model",
      "The answer links to the manual page",
    ],
    needs: [
      "Access to the folders or apps that hold your documents",
      "An owner who can say which version is current",
      "Questions people really ask, with the right answers",
    ],
    related: [
      "document-processing",
      "mcp-servers",
      "agent-security",
    ],
  },
  "mcp-servers": {
    title: "Custom MCP server development",
    description:
      "Connect Claude, ChatGPT and other AI assistants to your product, database or internal tools. OAuth sign-in, per-user access, logs and tests included.",
    flow: [
      "Someone asks for stock levels in chat",
      "The assistant reads your ERP",
      "It drafts a restock ticket and can’t order",
    ],
    needs: [
      "API documentation or read-only database access",
      "A list of what an assistant may see and what stays private",
      "A test account for each type of user",
    ],
    related: [
      "code-to-agentic-workflows",
      "agent-ready-products",
      "agent-security",
    ],
  },
  "software-integrations": {
    title: "CRM, ERP and API integration services",
    description:
      "Connect your CRM, ERP, online store and accounts so records stay matched. We build API, database or file-based syncs with alerts when an update fails.",
    flow: [
      "A Shopify order is paid",
      "The invoice is created and ERP stock updated",
      "A delivery task opens",
    ],
    needs: [
      "A test account or admin contact for each system",
      "A decision on which system wins when records disagree",
      "A few records that don’t match today",
    ],
    related: [
      "data-pipelines",
      "workflow-automation",
      "mcp-servers",
    ],
  },
  "data-cleanup-and-migration": {
    title: "Data cleanup and migration services",
    description:
      "Remove duplicates, fix gaps and move your CRM, ERP or database records. You get a quality report, a trial run, matching counts and a way to go back.",
    flow: [
      "You have three client lists",
      "Clear duplicates are merged",
      "Uncertain matches wait for your decision",
    ],
    needs: [
      "A full export or read-only copy of each source",
      "Someone who can decide on uncertain matches",
      "A date when the old system can stop taking changes",
    ],
    related: [
      "data-pipelines",
      "software-integrations",
      "legacy-modernization",
    ],
  },
  "data-pipelines": {
    title: "Data pipelines and automated reporting",
    description:
      "Collect data from your apps on a schedule, test it on arrival and load it into one database. Dashboards, reports and AI agents share the same numbers.",
    flow: [
      "Orders, payments and ad spend load hourly",
      "The data is tested on arrival",
      "Monday’s report is ready before login",
    ],
    needs: [
      "Read-only access to the apps that hold the data",
      "A copy of the report you put together by hand",
      "One agreed meaning for terms such as revenue or active customer",
    ],
    related: [
      "data-cleanup-and-migration",
      "knowledge-assistants",
      "custom-software",
    ],
  },
  "custom-software": {
    title: "Custom software and internal tools",
    description:
      "Client portals, dashboards, approval systems and apps built around how you work. See a clickable prototype first and receive the source code.",
    flow: [
      "Approvals live in a spreadsheet",
      "A client portal replaces it",
      "Everyone sees the status, files and owner",
    ],
    needs: [
      "Two or three people who will use it every week",
      "The spreadsheets, forms or emails it will replace",
      "One person who can make final decisions on scope",
    ],
    related: [
      "products-and-mvps",
      "legacy-modernization",
      "document-processing",
    ],
  },
  "products-and-mvps": {
    title: "MVP development for startup founders",
    description:
      "Take an idea to a first release with design, sign-in, payments and hosting. We cut the scope with you and hand over code your future team can use.",
    flow: [
      "A founder has a waiting list",
      "Booking and payments launch first",
      "The marketplace waits for release two",
    ],
    needs: [
      "The one question your first release has to answer",
      "A few likely users who will try early versions",
      "Domain, payment and hosting accounts in your company’s name",
    ],
    related: [
      "ai-built-app-rescue",
      "fractional-cto",
      "custom-software",
    ],
  },
  "agent-ready-products": {
    title: "Make your store ready for AI shopping agents",
    description:
      "Help AI assistants read your prices, stock and policies correctly. We add structured product data, server-rendered pages and agent access where it fits.",
    flow: [
      "A shopping assistant visits your store",
      "It reads live stock and delivery times",
      "It can quote your real return terms",
    ],
    needs: [
      "Access to your store or site, plus a product data export",
      "Your current terms for returns, delivery and stock",
      "A decision on which AI bots you want to let in",
    ],
    related: [
      "mcp-servers",
      "voice-and-chat-agents",
      "data-cleanup-and-migration",
    ],
  },
  "legacy-modernization": {
    title: "Legacy software modernization in stages",
    description:
      "Replace an old system one part at a time while the business keeps running. We map it, add tests and plan a way back before each release.",
    flow: [
      "Your older ERP stays in place",
      "An API feeds the new storefront",
      "The warehouse keeps the screens it knows",
    ],
    needs: [
      "Source code, database access and any documentation you have",
      "Time with the people who use the system every day",
      "Dates when a release would be risky, such as month end",
    ],
    related: [
      "code-to-agentic-workflows",
      "custom-software",
      "data-cleanup-and-migration",
    ],
  },
  "ai-built-app-rescue": {
    title: "Fix a vibe-coded app before launch",
    description:
      "Built an app with AI tools? We review sign-in, permissions, data access and code, then fix the riskiest problems first and keep the parts that work.",
    flow: [
      "A founder’s booking app works in a demo",
      "We add permissions, database rules and error tracking",
      "It’s ready for the first paid customer",
    ],
    needs: [
      "Access to the code, hosting and database accounts",
      "A list of what breaks and what must work at launch",
      "The prompts or rule files you used, if you kept them",
    ],
    related: [
      "products-and-mvps",
      "operations-and-support",
      "fractional-cto",
    ],
  },
  "agent-testing": {
    title: "AI agent testing and evaluation",
    description:
      "Find out how often your AI agent gets it right. We build a test set from real requests and score accuracy, wrong actions, cost and escalations.",
    flow: [
      "We take past support conversations",
      "The agent answers them again",
      "You see wrong answers and missed escalations",
    ],
    needs: [
      "Access to the agent and its tools in a test setup",
      "Past conversations or cases, with personal details removed",
      "Someone who can judge what counts as a correct answer",
    ],
    related: [
      "agent-security",
      "operations-and-support",
      "ai-agents",
    ],
  },
  "agent-security": {
    title: "AI agent security and governance",
    description:
      "Limit what AI agents can read, change and approve. We test for prompt injection and tool misuse, then set up permissions, audit logs and an off switch.",
    flow: [
      "An email hides an instruction to export contacts",
      "The permission check blocks it",
      "The agent’s owner gets an alert",
    ],
    needs: [
      "A list of the agents and AI tools you know about",
      "Details of the accounts and permissions each agent uses",
      "Written permission and a safe environment for attack tests",
    ],
    related: [
      "agent-testing",
      "mcp-servers",
      "agentic-readiness-audit",
    ],
  },
  "operations-and-support": {
    title: "AI agent and app monitoring and support",
    description:
      "Monthly monitoring, fixes, updates and AI cost control for live apps and agents, including ones we didn’t build. Response times agreed in writing.",
    flow: [
      "Your monthly AI bill is reviewed",
      "Simple requests move to a cheaper model",
      "The test set confirms quality held",
    ],
    needs: [
      "Access to hosting, logs and AI provider billing",
      "Notes or a walkthrough from whoever built it",
      "A contact who can approve urgent changes",
    ],
    related: [
      "agent-testing",
      "agent-security",
      "ai-built-app-rescue",
    ],
  },
  "agentic-readiness-audit": {
    title: "AI readiness assessment for workflows",
    description:
      "Find out which workflows suit AI agents and which need a simple script. You get a ranked list, data and risk gaps, and a costed plan for the first.",
    flow: [
      "Your team lists twelve ideas",
      "Each is scored for value and difficulty",
      "Three are worth building now",
    ],
    needs: [
      "Short interviews with the people who do the work",
      "A list of the software you use and what it costs",
      "A decision maker who can act on the recommendation",
    ],
    related: [
      "workflow-automation",
      "team-training",
      "fractional-cto",
    ],
  },
  "fractional-cto": {
    title: "Fractional CTO for startups and small teams",
    description:
      "Technical leadership a few days a month: roadmap, architecture, code and vendor reviews, and hiring support. Start with a review of your systems.",
    flow: [
      "A platform contract needs a signature",
      "We compare cost, lock-in and upkeep",
      "You decide with the trade-offs in writing",
    ],
    needs: [
      "Your current plan, budget and open technical decisions",
      "Read-only access to the code and cloud accounts",
      "A seat in the meetings where technical choices are made",
    ],
    related: [
      "agentic-readiness-audit",
      "products-and-mvps",
      "team-training",
    ],
  },
  "team-training": {
    title: "AI training for office teams and developers",
    description:
      "Hands-on AI workshops built around your team’s real tasks. Office staff learn to use and check AI output. Developers learn agents, MCP and testing.",
    flow: [
      "Your operations team brings a weekly report",
      "They automate it with us in the session",
      "One person learns how to maintain it",
    ],
    needs: [
      "Real tasks from the people attending",
      "Working accounts for the AI tools you’ve chosen",
      "Your current rules on sharing company data, if you have any",
    ],
    related: [
      "agentic-readiness-audit",
      "ai-agents",
      "code-to-agentic-workflows",
    ],
  },
};
