export type Industry = {
  name: string;
  /** A published bottleneck. Left out when we have no source for one. */
  fact?: { text: string; source: string; url: string };
  jobs: [string, string, string];
  /** What stays with a person. */
  person: string;
};

export const industries: Industry[] = [
  {
    name: "Financial services",
    fact: {
      text: "In a survey of 110 risk and compliance staff at banks and asset managers in Singapore, Malaysia and Australia, 66% reported heavy manual workloads.",
      source: "Fenergo, 2026",
      url: "https://www.fenergo.com/newsroom/66ofapaccomplianceteamsremainheavilymanualdespitegrowingaiintent",
    },
    jobs: [
      "Collect KYC documents and flag what is missing or expired",
      "Match payment payouts with orders and refunds",
      "Prepare loan files for an authorized reviewer",
    ],
    person: "Lending decisions, write-offs and every payment out.",
  },
  {
    name: "Accounting and bookkeeping",
    fact: {
      text: "In a US and UK survey, accounting teams least mature in AI spent 63% of their time on manual work and took 8.7 days to close the month.",
      source: "FloQast, 2026",
      url: "https://www.floqast.com/blog/ai-maturity-in-accounting-demands-leadership",
    },
    jobs: [
      "Read supplier bills and suggest the right account",
      "Reconcile bank lines with invoices and receipts",
      "Chase missing receipts before month end",
    ],
    person: "Reviewing drafts and closing the books.",
  },
  {
    name: "Insurance",
    jobs: [
      "Collect claim documents and check that the file is complete",
      "Compare a claim with the policy wording and show the clause",
      "Keep customers updated while a claim moves",
    ],
    person: "Every coverage, payout and fraud decision.",
  },
  {
    name: "Healthcare",
    fact: {
      text: "In the US, only 24% of medical claim attachments are exchanged with health plans fully electronically.",
      source: "CAQH Index, 2025",
      url: "https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf",
    },
    jobs: [
      "Book, move and confirm appointments",
      "Collect intake forms before the visit",
      "Check insurance papers and list what is missing",
    ],
    person: "All medical questions. Agents handle admin only.",
  },
  {
    name: "Retail and e-commerce",
    fact: {
      text: "US retailers estimated that 19.3% of online sales would be returned in 2025.",
      source: "National Retail Federation, 2025",
      url: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025",
    },
    jobs: [
      "Check return requests against the order and your policy",
      "Keep stock and prices matched on every channel",
      "Answer “where is my order?” with live tracking",
    ],
    person: "Refunds and anything outside the policy.",
  },
  {
    name: "Manufacturing",
    jobs: [
      "Compare stock, open orders and supplier lead times",
      "Turn inspection notes and photos into quality reports",
      "Find the right manual page for a machine fault",
    ],
    person: "Purchase orders, safety and production changes.",
  },
  {
    name: "Logistics and supply chain",
    fact: {
      text: "In a logistics survey by Deep Current, 57% reported shipment delays caused by document errors.",
      source: "Deep Current",
      url: "https://deepcurrent.no/five-levers-of-digital-sophistication/",
    },
    jobs: [
      "Turn emailed orders into sales orders",
      "Check shipping documents before dispatch",
      "Spot late shipments and draft the customer update",
    ],
    person: "Carrier changes and purchase approvals.",
  },
  {
    name: "Customs and global trade",
    fact: {
      text: "The next edition of the Harmonized System starts on 1 January 2028 with 299 sets of amendments.",
      source: "World Customs Organization, 2026",
      url: "https://www.wcoomd.org/en/media/newsroom/2026/january/hs-2028-amendments-adapting-the-harmonized-system-to-global-priorities-and-trade-evolution.aspx",
    },
    jobs: [
      "Match invoices, packing lists and bills of lading",
      "Suggest HS codes and list products the 2028 edition affects",
      "Prepare export documents for each shipment",
    ],
    person: "Every HS code and customs declaration.",
  },
  {
    name: "Real estate",
    jobs: [
      "Match buyer requests to available listings",
      "Suggest viewing times and send reminders",
      "Pull dates and terms out of leases",
    ],
    person: "Pricing, negotiation and the final shortlist.",
  },
  {
    name: "Construction",
    jobs: [
      "Compare quantities and rates across supplier quotes",
      "Turn site notes into a daily report",
      "Track drawing changes and open questions",
    ],
    person: "Awarding work, safety and contract changes.",
  },
  {
    name: "Legal",
    jobs: [
      "Index case files and find passages with the source",
      "Pull dates and obligations out of contracts",
      "Collect client intake details before the first call",
    ],
    person: "Legal advice, deadlines and every filing.",
  },
  {
    name: "Software and SaaS",
    jobs: [
      "Group similar bug reports and attach the logs",
      "Answer customers’ setup questions from your docs",
      "Turn support tickets into drafts for the help center",
    ],
    person: "Code review, releases and roadmap choices.",
  },
  {
    name: "Professional services",
    fact: {
      text: "72% of project professionals surveyed spend half a day or more each month collating reports.",
      source: "Wellingtone, 2026",
      url: "https://wellingtone.co.uk/publications/state-of-project-management-research/",
    },
    jobs: [
      "Turn client calls into tasks with an owner",
      "Draft the weekly client report from project updates",
      "Chase missing timesheets before invoicing",
    ],
    person: "Priorities and anything a client will see.",
  },
  {
    name: "Marketing and agencies",
    jobs: [
      "Pull campaign results from every channel into one report",
      "Check content against brand rules before review",
      "Route new leads and prepare a brief for the first call",
    ],
    person: "Strategy, creative choices and publishing.",
  },
  {
    name: "HR and recruitment",
    fact: {
      text: "In a US survey of 200 HR professionals, 78% said they often or always provide the same data to multiple systems.",
      source: "Eagle Hill Consulting, 2026",
      url: "https://eaglehillconsulting.com/insights/hr-transformation-work-design-ai-automation/",
    },
    jobs: [
      "Schedule interviews around everyone’s calendar",
      "Prepare offer letters and onboarding tasks",
      "Answer leave and policy questions from your handbook",
    ],
    person: "Who to interview, hire and pay.",
  },
  {
    name: "Education",
    jobs: [
      "Answer admission and fee questions from your documents",
      "Enroll students and set up their courses",
      "Find missing assignments and draft reminders",
    ],
    person: "Admissions, grades and exceptions.",
  },
  {
    name: "Travel and hospitality",
    jobs: [
      "Send guest requests to the right property and team",
      "Handle booking changes within your fare rules",
      "Draft replies to reviews in your tone",
    ],
    person: "Upgrades, credits and complaints.",
  },
  {
    name: "Energy and utilities",
    jobs: [
      "Check meter and sensor data for gaps and odd readings",
      "Turn inspection reports into work orders",
      "Answer billing questions from the customer’s account",
    ],
    person: "Grid, field safety and disconnection decisions.",
  },
  {
    name: "Nonprofit and public sector",
    jobs: [
      "Check applications for missing information",
      "Draft grant and program reports from your records",
      "Answer common questions in several languages",
    ],
    person: "Eligibility, funding and policy decisions.",
  },
  {
    name: "Solo businesses and individuals",
    jobs: [
      "Turn flagged emails into a plan for the day",
      "Sort receipts and prepare them for your accountant",
      "Draft quotes, follow-ups and payment reminders",
    ],
    person: "Anything sent, booked or paid in your name.",
  },
];
