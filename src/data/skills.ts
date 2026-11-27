interface SkillGroup {
  title: string;
  resume: string;
  description: string;
  capabilities: string[];
  evidence: { label: string; href: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Sales & Business Development",
    resume: "Consultative B2B sales, customer acquisition, strategic accounts, proposals, negotiation, and revenue forecasting.",
    description: "I developed electrical contractor and industrial accounts at Kansas Electric. I qualified work with estimating, reviewed open bids with leadership, and kept the customer relationship through project delivery.",
    capabilities: ["Relationship-driven selling", "Enterprise account development", "Strategic account management", "Opportunity origination", "Consultative selling", "Customer acquisition", "Proposal development and RFP pursuit", "Commercial negotiation", "Market development", "Pipeline management", "Revenue forecasting", "Account expansion"],
    evidence: [{ label: "Winning the Walmart work", href: "/work/kansas-electric" }, { label: "My commercial approach", href: "/commercial" }]
  },
  {
    title: "Strategic Leadership",
    resume: "Go-to-market strategy, strategic partnerships, customer discovery, executive communication, and organizational scaling.",
    description: "At Atlas-Beren I choose the markets to pursue and lead the conversation from discovery to proposal. At Vale I used what I learned in customer stores to build a vendor network and a field leadership team that could deliver national programs.",
    capabilities: ["Go-to-market strategy", "Strategic partnerships", "Commercial strategy", "Cross-functional leadership", "Executive stakeholder engagement", "Business transformation", "Customer success", "Organizational scaling"],
    evidence: [{ label: "Developing Atlas-Beren Systems", href: "/work/atlas-beren-systems" }, { label: "Scaling Vale Field Services", href: "/work/program-delivery-at-scale" }]
  },
  {
    title: "Operational Execution",
    resume: "National program delivery, distributed operations, project management, subcontractor coordination, quality assurance, and training.",
    description: "Before sending a crew to a restaurant, I checked which sites were ready with the customer and supervisors. After installation, I reviewed the work and followed up on exceptions before the invoice went out.",
    capabilities: ["Program and project management", "Vendor and subcontractor management", "Distributed operations", "Resource planning", "Process improvement", "Implementation", "Quality assurance", "Training and enablement"],
    evidence: [{ label: "Delivering national installations", href: "/work/program-delivery-at-scale" }, { label: "Coordinating facilities programs", href: "/work/quality-solutions" }]
  },
  {
    title: "AI & Technical Systems",
    resume: "Enterprise AI deployment, AI evaluation and orchestration, CRM and ERP systems, business intelligence, governance, and observability.",
    description: "I built ABS Console to connect sales, job delivery, and finance. In Parallax I compare the quality and cost of coding-tool results. In Nightglass I trace a failed agent decision to the step that produced it.",
    capabilities: ["Agentic AI", "Enterprise AI deployment", "AI workflow automation", "AI evaluation", "Agent orchestration", "Enterprise systems architecture", "API integrations", "CRM and ERP systems", "Business intelligence", "Governance and observability"],
    evidence: [{ label: "ABS Console workflows", href: "/abs-tooling" }, { label: "Evaluating coding tools in Parallax", href: "/technical-projects/parallax" }, { label: "Tracing decisions in Nightglass", href: "/technical-projects/nightglass" }]
  },
  {
    title: "Development & Infrastructure",
    resume: "JavaScript, TypeScript, C#/.NET, SQL, PostgreSQL, React, Next.js, Supabase, REST APIs, Git/GitHub, Vercel, RBAC, and RLS.",
    description: "I use TypeScript, React, and PostgreSQL for ABS Console. I tested an encrypted restore with synthetic records and used permission checks to control which workspace records each person can see.",
    capabilities: ["JavaScript and TypeScript", "C# / .NET", "Python and Node.js", "SQL and PostgreSQL", "Next.js and React", "Supabase", "REST APIs and OAuth", "Git and GitHub CI/CD", "Vercel", "Cursor and Codex", "Workflow orchestration", "Role-based access control (RBAC)", "Row-level security (RLS)", "PWAs", "React Query and Zod", "Vitest and Playwright", "Vercel AI Gateway", "OpenAI API, Google Cloud, and Vertex AI", "OCR and computer vision", "MCP tools", "Stripe, QuickBooks, and Xero APIs", "Gmail and Microsoft Graph"],
    evidence: [{ label: "Testing backup and recovery", href: "/abs-tooling#migration-and-recovery" }, { label: "Reviewing repository readiness with Runewright", href: "/technical-projects/runewright" }]
  }
];
