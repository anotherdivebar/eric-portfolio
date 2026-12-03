import { commercialMetrics } from "./profile.ts";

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

export const resumeSummary = "I grow revenue by building long-term customer relationships in industrial contracting and national field services. I work with buyers to define the job, price it with the people who will deliver it, and stay involved through closeout. When bid volume outgrew our estimating capacity at Kansas Electric, I built software to help our estimators respond sooner.";

export const resumeUrl = "/Resume%20-%20Eric%20Martin.pdf";
export const selectedTechnology = "I built the Atlas-Beren website to help buyers evaluate an engagement. My enterprise AI projects include Asterline for identifying adoption risks and Parallax for reviewing the cost and quality of AI-assisted work.";

const [closed, presented, pipeline, annual] = commercialMetrics;

export const career: CareerEntry[] = [
  {
    id: "atlas-beren-systems",
    company: "Atlas-Beren Systems",
    role: "Founder & Principal Systems Architect",
    dates: "Jan 2026 – Present",
    location: "Newton, Kansas / Remote",
    bullets: [
      "I founded Atlas-Beren Systems. I find prospective customers, lead discovery, set pricing, and write proposals. I stay responsible for scope, delivery, and the customer relationship.",
      "I deliver websites, customer-facing digital infrastructure, and custom software for logistics, service, and healthcare clients.",
      "I built ABS Console to connect sales, estimating, and delivery. I developed a robotic palletizing planner that turns a proposed equipment layout into an itemized estimate so a seller can explain the scope and price to a buyer."
    ],
    href: "/work/atlas-beren-systems",
    linkLabel: "How I develop business at Atlas-Beren"
  },
  {
    id: "kansas-electric",
    company: "Kansas Electric, Inc.",
    role: "Director, Business Development & Technical Systems",
    dates: "Oct 2024 – Dec 2025",
    location: "Newton, Kansas",
    bullets: [
      `I closed ${closed.value} in new work in my first 60 days. We presented ${presented.value} in opportunities in 2025. Our forward pipeline represented ${pipeline.value} in potential work over the following 24 months.`,
      "I developed industrial and commercial accounts, qualified bids, and reviewed the forecast with leadership. A relationship I built at Vale helped me win Walmart’s emergency lighting and relay work. I stayed on as the customer contact through delivery in the Midwest and Southeast.",
      "I built an AI-assisted estimating application when the volume of opportunities outpaced our estimating capacity. It cut document review and takeoff preparation from hours to minutes. Our estimators validated the quantities and final estimates.",
      "I led the rebrand and advertising, worked with Rensenhouse on industrial project and supply needs, and helped develop and position portable 480V power distribution panels."
    ],
    href: "/work/kansas-electric",
    linkLabel: "How I won and delivered electrical work"
  },
  {
    id: "vale-field-services",
    company: "Vale Field Services",
    role: "Head of Strategic Operations",
    dates: "Jul 2019 – Oct 2024",
    location: "Remote / U.S. and Canada",
    bullets: [
      `I joined at the outset, installed equipment in the field, and went on to lead sales, customer acquisition, pricing, and operations. We reached ${annual.value} in annual revenue within 18 months and grew to 35 employees.`,
      "I developed customer, manufacturer, and subcontractor relationships for national installation programs. Our teams supported restaurant and retail customers including Taco Bell, McDonald’s, CKE Restaurants, and Walgreens.",
      "I managed four field supervisors and coordinated up to ten installation teams a night. I worked through site readiness with customers, trained crews, and checked the finished installation before invoicing."
    ],
    href: "/work/program-delivery-at-scale",
    linkLabel: "How we scaled national rollouts"
  },
  {
    id: "quality-solutions",
    company: "Quality Solutions, Inc.",
    role: "Construction Project Manager",
    dates: "2016 – 2019",
    location: "Colwich, Kansas",
    bullets: [
      "I ran multi-site facilities maintenance, retail renovations, and rebrand projects across the U.S. and Canada. I coordinated customers, vendors, and subcontractors from the initial scope through closeout, including estimating, budgets, scheduling, quality checks, and invoicing."
    ],
    href: "/work/quality-solutions",
    linkLabel: "How I managed commercial facilities projects"
  },
  {
    id: "sedgwick-county-911",
    company: "Sedgwick County 911",
    role: "Communications Training Officer",
    dates: "Four years",
    location: "Wichita, Kansas",
    bullets: [
      "I trained new personnel to handle emergency calls while simultaneously dispatching EMS, fire, and law enforcement. I also conducted pursuit training for new dispatchers and coordinated with regional public safety agencies during live incidents."
    ],
    href: "/work/sedgwick-county-911",
    linkLabel: "How I trained emergency dispatchers"
  }
];
