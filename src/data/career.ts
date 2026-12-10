export interface CareerEntry {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
  href: string;
  linkLabel: string;
}

export const resumeSummary = "I lead commercial development, national delivery programs, and software projects. At Kansas Electric I traced a bidding bottleneck to estimating capacity and built the tool to address it. At Vale I helped grow a field operation from inception to national enterprise delivery. I’m seeking a full-time, long-term role.";
export const resumeUrl = "/Resume%20-%20Eric%20Martin.pdf";
export const edenExperience = {
  company: "Eden",
  role: "Developer and Game Designer",
  dates: "2022 – Present",
  href: "/work/eden",
  summary: "On this live multiplayer platform serving tens of thousands of players, I develop C# server features, design progression and rewards, and use production metrics and player feedback to prioritize fixes.",
} as const;

export const career: CareerEntry[] = [
  {
    id: "atlas-beren-systems", company: "Atlas-Beren Systems", role: "Founder & Chief Systems Architect",
    dates: "Jan 2026 – Present", location: "Newton, Kansas / Remote",
    bullets: [
      "Founded Atlas-Beren Systems. I lead customer discovery, scope the work, price proposals, and own implementation.",
      "Designed and built Atlas-Beren Console to connect prospect discovery, CRM, estimating, projects, scheduling, inventory, field work, and finance.",
      "Implemented tenant isolation and role-based permissions in PostgreSQL. AI assistants can prepare changes for review, with approval and an audit history."
    ],
    href: "/work/atlas-beren-systems", linkLabel: "Explore the Console case study"
  },
  {
    id: "kansas-electric", company: "Kansas Electric", role: "Business Development Manager",
    dates: "Oct 2024 – Dec 2025", location: "Newton, Kansas",
    bullets: [
      "Generated approximately $100M in commercial opportunities over 12 months and won approximately $2M in new business within 60 days.",
      "Found that only about 3.6% of tracked opportunities reached bidding. I independently built an AI-assisted tool that cut document review and takeoff preparation from hours to minutes. Estimators retained final pricing authority.",
      "Developed industrial accounts, reviewed bids with leadership, led marketing initiatives, and coordinated industrial project needs with Rensenhouse."
    ],
    href: "/work/kansas-electric", linkLabel: "Read the estimating case study"
  },
  {
    id: "vale-field-services", company: "Vale Field Services", role: "Head of Strategic Operations",
    dates: "Jul 2019 – Oct 2024", location: "U.S. and Canada",
    bullets: [
      "Helped scale the business from inception to approximately $4M in annual revenue within 18 months. I managed customer relationships, pricing, subcontractors, and field delivery.",
      "Led four field supervisors and coordinated up to ten installation teams a night on national point-of-sale, networking, kiosk, and retrofit programs.",
      "Built training and quality checks into delivery. Project completion speed improved by approximately 15% and team productivity by approximately 20%."
    ],
    href: "/work/program-delivery-at-scale", linkLabel: "Read about the national rollouts"
  },
  {
    id: "quality-solutions", company: "Quality Solutions", role: "Construction Project Manager",
    dates: "2016 – 2019", location: "Colwich, Kansas",
    bullets: ["Managed national construction, maintenance, refresh, and rebranding programs. I coordinated customers and subcontractors, controlled budgets and schedules, and checked work from scope through closeout."],
    href: "/work/quality-solutions", linkLabel: "Read the construction case study"
  },
  {
    id: "sedgwick-county-911", company: "Sedgwick County 911", role: "Communications Training Officer",
    dates: "2013 – 2016", location: "Wichita, Kansas",
    bullets: ["Trained emergency call takers and dispatchers, including pursuit communications. I coordinated simultaneous EMS, fire, and law enforcement dispatch while training staff to make and communicate decisions under pressure."],
    href: "/work/sedgwick-county-911", linkLabel: "Read about dispatch and training"
  }
];
