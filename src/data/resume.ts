// The HTML edition of the supplied résumé. The downloadable original is in public/.
export const headline = "Revenue Operations | GTM Strategy | Commercial Systems";
export const summary = "Commercial and operational leader combining B2B growth, revenue forecasting, customer lifecycle management and independent software engineering. Builds scalable processes and connected business systems that align Sales, Marketing, Finance and service delivery. Founder of Atlas-Beren Systems, where he independently developed a multi-tenant business operations platform with integrated CRM, estimating, finance and AI automation.";

export const careerImpact = [
  "Closed $13M in revenue and generated approximately $100M in opportunities over 12 months at Kansas Electric.",
  "Established 78 new customer relationships, with a $120K average deal and a $4.4M largest closed deal.",
  "Identified a bid conversion bottleneck and independently built AI software that reduced estimating time from hours to minutes.",
  "Helped scale Vale to $4M annual revenue within 18 months, with 28% net profit margin and 100% customer retention.",
];

// Employer names, titles and case-study links come from the shared career records.
export const experience: Record<string, { dates: string; context: string; bullets: string[] } | undefined> = {
  "atlas-beren-systems": {
    dates: "2026–Present", context: "Newton, KS",
    bullets: [
      "Independently engineered Atlas-Beren Console, a multi-tenant business platform connecting CRM, prospect discovery, estimating, finance, project management, inventory and field operations.",
      "Designed connected lead-to-delivery workflows, configurable agents, prospect qualification, reporting and API integrations to reduce manual handoffs and support scalable operations.",
      "Implemented permission-aware AI, tenant isolation, role-based access, approval controls and auditable execution to protect business data and improve process governance.",
    ],
  },
  "kansas-electric": {
    dates: "Oct 2024–Dec 2025", context: "Newton, KS",
    bullets: [
      "Led industrial and commercial acquisition, consultative sales, pipeline tracking, CRM processes, forecasting and marketing. Closed $13M in revenue.",
      "Analyzed funnel progression and identified estimating capacity as a constraint. Only 3.6% of tracked opportunities reached bid. Built an AI-assisted application to accelerate preliminary takeoffs for estimator review.",
      "Coordinated customer requirements, quoting and commercial handoffs across sales, estimating and project teams.",
    ],
  },
  "vale-field-services": {
    dates: "2019–2024", context: "Remote / North America",
    bullets: [
      "Joined as employee number two and helped establish scalable operations supporting $4M annual revenue, 28% net profit margin and 33 personnel, including four field supervisors.",
      "Oversaw approximately 10,000 enterprise location deployments. Maintained 100% customer retention and year-over-year revenue growth per customer.",
      "Standardized reporting, workforce planning, SOPs and QA. Improved workforce productivity by approximately 20% and completion speed by approximately 15%.",
    ],
  },
  "quality-solutions": {
    dates: "2016–2019", context: "Commercial construction and facilities services",
    bullets: ["Managed customer requirements, scopes, schedules, vendors and subcontractors across national commercial programs."],
  },
};

export const systems = [
  {
    title: "Atlas-Beren Console | Revenue Infrastructure & Business Systems",
    subtitle: "Independent full-stack product development",
    details: [
      ["Problem", "Fragmented customer, estimating, project and financial information creates manual reconciliation, inconsistent handoffs and administrative overhead as businesses grow."],
      ["Solution", "Designed a unified multi-tenant platform with prospect discovery, qualification, CRM, estimating, finance, project delivery and billing workflows. It connects commercial activity with operational execution."],
      ["Technical implementation", "Next.js, React, TypeScript and Supabase/PostgreSQL, with API integrations, CSV/provider ingestion, configurable agent orchestration and permission-aware reporting with source-linked AI responses."],
      ["Governance", "Built tenant isolation, RBAC/RLS, approval gates, audit trails, execution guardrails and usage controls. Improved sorting performance approximately 22×."],
    ],
  },
  {
    title: "Kansas Electric | Revenue Funnel Diagnosis & AI-Assisted Estimating",
    subtitle: "Pipeline analytics and commercial workflow improvement",
    details: [
      ["Problem", "Generated approximately $100M in opportunities over 12 months, yet only 3.6% of tracked opportunities progressed to bid. Estimating capacity limited throughput."],
      ["Solution", "Translated commercial constraints into technical requirements and independently developed an application that ingests bid documents, analyzes requirements and extracts quantities for preliminary takeoffs."],
      ["Impact", "Reduced estimating time from hours to minutes while maintaining human estimator review. Used funnel data to prioritize high-value automation."],
    ],
  },
  {
    title: "Vale Field Services | Customer Lifecycle & Scalable Delivery",
    subtitle: "Retention, account expansion and operating discipline",
    details: [
      ["Problem", "A growing enterprise customer base required repeatable delivery, predictable staffing and consistent customer communication across geographically distributed locations."],
      ["Solution", "Established delivery playbooks, capacity planning, quality controls, field reporting, training and escalation processes. Aligned customer scope and account needs with execution across up to 10 concurrent installation teams."],
      ["Impact", "Supported 100% customer retention, year-over-year revenue growth per customer and a 28% net profit margin."],
    ],
  },
];
