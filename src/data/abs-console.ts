/** Portfolio copy checked against ABS Console at 7c7c64a (December 2, 2026). */
export const consoleStudioUrl = "https://atlas-beren-agent-console.vercel.app/demos";

interface ConsoleModule {
  id: string;
  title: string;
  headline: string;
  summary: string;
  example: { title: string; body: string };
  capabilities: string[];
  proof: { label: string; href: string };
  visual: {
    src: string;
    width: number;
    height: number;
    fullSize?: string;
    alt: string;
    caption: string;
  };
}

export const modules: readonly ConsoleModule[] = [
  {
    id: "crm",
    title: "CRM & sales",
    headline: "Know which deals need a call.",
    summary: "A sales manager can open the deals behind the forecast, see who influences each purchase, and agree with the rep on what needs to happen before the buyer can sign.",
    example: {
      title: "A shutdown date is holding up the order",
      body: "Purchasing is ready to talk price, but the plant manager still needs a shutdown window. The rep can record both contacts, check the buyer’s requested date against the draft quote, and schedule a call with operations. At the next forecast review, the manager can open the deal and see exactly what is outstanding.",
    },
    capabilities: [
      "Map technical, operations, and purchasing contacts to the opportunity and record the next agreed step.",
      "Find overdue follow-ups and deals missing a next step in the team’s shared queue.",
      "Track quotas, rep forecasts, and manager commitments. Break down totals by owner or stage and open the underlying deals.",
      "Compare a buyer’s request with the quote’s scope and exclusions. Check the passages behind a possible mismatch.",
      "Test up to three open deals against crew capacity and cash before offering a start date or deposit.",
    ],
    proof: { label: "Practice a buyer conversation in Deal Coach", href: `${consoleStudioUrl}/deal-coach` },
    visual: {
      src: "/assets/abs-console/sales-forecast-detail.webp", width: 971, height: 513,
      fullSize: "/assets/abs-console/sales-pipeline.png",
      alt: "Pipeline totals show 30 open deals needing attention and a weighted forecast of zero.",
      caption: "These 30 sample deals are awaiting estimates. The weighted forecast stays at zero until a deal has a price.",
    },
  },
  {
    id: "prospecting",
    title: "Prospect Finding",
    headline: "Find a reason to make the first call.",
    summary: "A business developer can narrow a territory, check the evidence behind each account, and prepare a discovery question that speaks to the company’s actual work.",
    example: {
      title: "An electrical contractor is hiring an estimator",
      body: "The job posting gives the rep a reason to ask how the contractor handles incoming bids. Finder keeps the dated posting and the contractor’s project history together. After the meeting, the rep can record the bottleneck the buyer described, who owns it, and whether there is enough evidence to put a value on the opportunity.",
    },
    capabilities: [
      "Search a territory by location and industry, save the search, and shortlist accounts for review.",
      "Compare candidates with customers whose completed jobs earned more than their recorded costs.",
      "Inspect the source and date behind a finding. Record a named contact and verify their email with a configured Hunter connection.",
      "In the ABS industrial workspace, qualify direct customers and referral partners separately, then hand the reviewed account to the right team.",
    ],
    proof: { label: "See how I qualify industrial accounts", href: "/abs-tooling#industrial-account-qualification" },
    visual: {
      src: "/assets/abs-console/finder-review-detail.webp", width: 818, height: 873,
      fullSize: "/assets/atlas-beren/prospect-review.png",
      alt: "Finder review of a sample Wichita HVAC company showing missing contact details and controls to shortlist or pass.",
      caption: "An earlier Finder demo shows the manual shortlist decision and which contact details still need research.",
    },
  },
  {
    id: "marketing",
    title: "Marketing",
    headline: "See which campaigns bring in profitable work.",
    summary: "A marketing lead can use a buyer’s own words to plan a campaign, then trace the inquiries it generated through sales, invoiced work, and recorded costs.",
    example: {
      title: "Turn a buyer’s objection into a campaign test",
      body: "A plant manager says downtime matters more than installation price. The team can save that reply and draft a campaign about shutdown planning. When someone responds, the rep opens a linked deal. After delivery, the marketing lead can review which jobs belong to the campaign and compare their contribution with what the team spent.",
    },
    capabilities: [
      "Audit a homepage for search and AI answer engines. Save findings and assign the work to an owner.",
      "Build briefs and experiments from buyer replies. Draft a case study using excerpts cleared for public use.",
      "Create campaign tracking links and carry the campaign details into CRM when a buyer responds.",
      "Review campaign spend alongside attributed invoices, collections, and job costs when deciding where to invest next.",
    ],
    proof: { label: "Build a brief from buyer interviews", href: `${consoleStudioUrl}/buyer-signals` },
    visual: {
      src: "/assets/abs-console/marketing-board-detail.webp", width: 1184, height: 634,
      fullSize: "/assets/atlas-beren/marketing-board.png",
      alt: "Marketing demo board with a keyword work item in the Review column and filters for site, status, and owner.",
      caption: "A sample keyword work item is ready for review on the marketing team’s board.",
    },
  },
  {
    id: "financial",
    title: "Financial",
    headline: "See which work paid off.",
    summary: "An owner can trace what a job earned, see which balances still need collecting, and test whether a late payment would leave enough cash for upcoming bills.",
    example: {
      title: "Where did the installation margin go?",
      body: "In the sample report, a $250 installation invoice covers $200 in labor. Parking and travel add another $65, putting the work $15 below its recorded costs. The owner can open those entries and ask the estimator to include those expenses when quoting the next installation.",
    },
    capabilities: [
      "Trace job, customer, and campaign margins to invoices, credits, labor, and other recorded costs.",
      "Track collections, deposits, and refunds separately from invoiced revenue.",
      "Find finished work awaiting an invoice, overdue balances, and unapplied deposits in the billing recovery desk.",
      "Move a payment date in a cash forecast to see when a shortfall could occur.",
    ],
    proof: { label: "Forecast a sample job in Margin Lab", href: `${consoleStudioUrl}/margin-lab` },
    visual: {
      src: "/assets/atlas-beren/connected-profit.jpg", width: 1265, height: 712,
      alt: "A sample profit report shows $250 in revenue and $265 in costs, with the invoice, labor, parking, and travel entries expanded.",
      caption: "The sample report links each cost to its source and identifies a travel bill payment already counted.",
    },
  },
  {
    id: "projects",
    title: "Project Management",
    headline: "Know who can take the next job.",
    summary: "A project manager can compare team capacity across jobs, identify the decision holding up a milestone, and see what an approved scope change means for billing.",
    example: {
      title: "A customer adds work halfway through a job",
      body: "A project manager records the customer’s approval and applies the revised estimate to the existing job. A priced addition gets its own line on the current billing schedule, preserving work already billed. The manager can then review the remaining labor and materials against the revised scope.",
    },
    capabilities: [
      "Assign milestones, RFIs, submittals, and punch items to named owners.",
      "Check dependencies, conflicting dates, and weekly workload before committing to a deadline.",
      "Combine recorded costs with estimated work remaining to forecast the margin at completion.",
      "Compare the closeout result with the original baseline and pass lessons to the next estimator.",
    ],
    proof: { label: "Compare delivery dates in Dispatch Replay", href: `${consoleStudioUrl}/dispatch-replay` },
    visual: {
      src: "/assets/abs-console/project-workload-detail.webp", width: 1186, height: 400,
      fullSize: "/assets/atlas-beren/project-capacity.png",
      alt: "The sample portfolio view flags Alex’s two open tasks at 60 estimated hours against 40 hours of weekly capacity.",
      caption: "Across two sample projects, one person is 20 hours over capacity for the week.",
    },
  },
  {
    id: "operations",
    title: "Connected Operations & CMMS",
    headline: "Carry the customer’s scope into the field.",
    summary: "Estimators, dispatchers, and technicians work from the approved job scope. They can check parts and crew availability, document what happened on site, and plan the asset’s next service.",
    example: {
      title: "The part on site is the wrong one",
      body: "A technician can compare the equipment label with the purchase order and call the project manager to show the discrepancy. The manager can mark the part on camera and save the agreed action. Dispatch can check replacement delivery dates, crew availability, and promised customer windows before moving the visit.",
    },
    capabilities: [
      "Price measured quantities and labor, compare supplier quotes, and show the buyer the selected options.",
      "Turn an accepted estimate into a job and check parts, crews, and arrival windows before dispatch.",
      "Record actual labor, consumed parts, and field observations against the completed work.",
      "Look up equipment service history, track preventive maintenance, and prepare the next work order.",
      "Let a customer compare equipment replacement budgets and approve a phase in the portal.",
    ],
    proof: { label: "Review a part in the Field Lens demo", href: `${consoleStudioUrl}/ai-studio#field-lens` },
    visual: {
      src: "/assets/abs-console/field-pointer.jpg", width: 779, height: 488,
      alt: "A yellow pointer marks the center of a red valve wheel on a field call.",
      caption: "In the Field Pointer demo, the project manager can point to the valve the technician needs to inspect.",
    },
  },
  {
    id: "automation",
    title: "Automation",
    headline: "Give recurring exceptions an owner.",
    summary: "An operations lead can route routine follow-ups to the right teammate and test a rule against past work before changing what the team will see.",
    example: {
      title: "The supplier says the shipment arrived",
      body: "The purchase order still shows items waiting to be received. A workflow can alert the teammate responsible for checking the delivery. They can follow the source record and confirm what arrived before adding stock. If similar alerts keep misfiring, the administrator can test a narrower rule against previous runs.",
    },
    capabilities: [
      "Compare a proposed condition with the current rule on up to 50 past inputs.",
      "Inspect each run to see which steps completed, failed, or are waiting.",
      "Schedule retries within set limits and hold an uncertain external action for review.",
      "Review an agent’s proposed change and keep a record of the approval decision.",
    ],
    proof: { label: "Test a sample rule in Exception Lab", href: `${consoleStudioUrl}/exception-lab` },
    visual: {
      src: "/assets/abs-console/exception-lab.jpg", width: 1200, height: 630,
      alt: "Exception Lab groups five sample assignment reversals and lets the reviewer flag individual runs.",
      caption: "Exception Lab lets you inspect the runs behind a recurring problem before testing a rule change.",
    },
  },
];

export const stackGroups = [
  {
    title: "Application & interface",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn / Base UI", "WebRTC"],
    purpose: "Next.js renders the workspace. On a job, WebRTC carries the technician’s camera feed and the project manager’s pointer between their devices.",
  },
  {
    title: "Data & access",
    technologies: ["Supabase", "PostgreSQL", "Supabase Auth & Storage", "Row-level security", "SAML / SCIM"],
    purpose: "Each organization controls who can open its records and private documents. To use SAML or SCIM, the customer needs to set up its identity provider.",
  },
  {
    title: "Business logic & interaction",
    technologies: ["Next.js route handlers", "Zod", "React Hook Form", "Zustand", "TanStack Table", "Recharts"],
    purpose: "The server validates a submitted change and checks whether the record has been edited since the form was opened. Sales reports load individual deals a page at a time.",
  },
  {
    title: "AI & research",
    technologies: ["Vercel AI SDK", "AI Gateway", "OpenAI Responses API", "Google Vertex AI", "Overture Maps", "Hunter"],
    purpose: "With a configured video model, a reviewer can trace an observation to the moment it appeared in a walkthrough. A separate reader can extract equipment labels on the reviewer’s device.",
  },
  {
    title: "Scheduled jobs & integrations",
    technologies: ["Vercel", "PostgreSQL pg_cron", "Vercel Cron", "n8n", "Trigger.dev / Inngest adapters", "MCP SDK"],
    purpose: "PostgreSQL’s pg_cron runs scheduled recipes. External runners require configuration, and MCP tools call the existing application services.",
  },
  {
    title: "Documents & tests",
    technologies: ["PDF.js", "pdf-lib", "ExcelJS", "Vitest", "PGlite / PostgreSQL", "Playwright browser checks"],
    purpose: "PDF.js reads drawings, pdf-lib creates estimate and invoice PDFs, and ExcelJS reads spreadsheet imports.",
  },
] as const;

export const integrationNote = "Each customer authorizes the services they use. Testing a payment through to accounting requires a Stripe test account and a designated QuickBooks or Xero test company.";
