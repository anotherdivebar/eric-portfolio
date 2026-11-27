export const contact = {
  name: "Eric Martin",
  email: "ericm93.2023@outlook.com",
  phone: "316-214-9102",
  phoneHref: "tel:+13162149102",
  location: "Newton, Kansas",
  linkedin: "https://www.linkedin.com/in/eric-m-53b374174/",
  companyUrl: "https://www.atlas-beren-systems.com/",
  portfolioUrl: "https://eric-portfolio-five.vercel.app/",
} as const;

export const positioning = {
  title: "Commercial Growth & Technology Leader",
  hero: "I grow businesses through relationships, strategy, and technology.",
  label: "BUSINESS DEVELOPMENT / STRATEGIC RELATIONSHIPS / AI & TECHNOLOGY",
  pageTitle: "Eric Martin | Business Development, Commercial Growth & AI Technology",
  description: "Eric Martin is a commercial growth and technology leader with experience in enterprise business development, strategic customer relationships, industrial technology, operational leadership, and agentic AI systems.",
} as const;

interface CommercialMetric {
  value: string;
  label: string;
  context: string;
  href: string;
}

const kansasResults = "/work/kansas-electric#commercial-results-and-system-outcomes";
export const commercialMetrics = [
  { value: "$2M", label: "Closed in 60 days", context: "Kansas Electric", href: kansasResults },
  { value: "$100M+", label: "Presented opportunities", context: "Kansas Electric, 2025", href: kansasResults },
  { value: "$200M+", label: "Forward pipeline", context: "24-month outlook", href: kansasResults },
  { value: "~$4M", label: "Annual scale", context: "Vale Field Services", href: "/work/program-delivery-at-scale#business-context" },
] as const satisfies readonly CommercialMetric[];

interface ExperienceLink {
  title: string;
  description: string;
  href: string;
  linkText: string;
}

export const disciplines = [
  { title: "Commercial Growth", description: "I develop industrial accounts, find the people who own the buying decision, and turn a conversation into a qualified pursuit. At Kansas Electric I carried that work through proposals, negotiations, and award.", href: "/commercial", linkText: "How I pursue business" },
  { title: "Operational Leadership", description: "I’ve been the person who made the promise and the one the customer called when a site wasn’t ready. At Vale, I led field supervisors, coordinated vendors, trained crews, and checked the work before billing.", href: "/work/program-delivery-at-scale", linkText: "Inside a national rollout" },
  { title: "Technology & AI", description: "When our bid volume outgrew our estimating capacity, I built an AI-assisted application that cut document review and takeoff preparation from hours to minutes. Estimators checked the quantities and approved the final estimate.", href: "/technical-projects", linkText: "Explore my technology work" },
] as const satisfies readonly ExperienceLink[];

export const industries = [
  { title: "Industrial & Manufacturing", description: "I pursued electrical infrastructure and automation work and helped develop and position portable 480V power distribution panels.", href: "/work/kansas-electric" },
  { title: "Construction & Specialty Contracting", description: "I coordinated renovations at Quality Solutions and later worked with electrical contractors on bids, estimating capacity, and field delivery.", href: "/work/quality-solutions" },
  { title: "Enterprise AI & Software", description: "I built Asterline to surface adoption risks and Parallax to help engineering leaders evaluate the cost and quality of AI-assisted work.", href: "/technical-projects" },
  { title: "Restaurants & Multi-Location Retail", description: "At Vale, I worked with customer teams on national POS, kiosk, and networking rollouts across stores with different opening hours and readiness dates.", href: "/work/program-delivery-at-scale" },
  { title: "Public Safety & Emergency Communications", description: "I trained dispatchers to take emergency calls and coordinate EMS, fire, and law enforcement while conditions changed in real time.", href: "/work/sedgwick-county-911" },
  { title: "Logistics & Field Services", description: "At Vale, I coordinated up to ten installation teams on a busy night across the U.S. and Canada, moving crews to ready sites when customer schedules changed.", href: "/work/program-delivery-at-scale#before-deployment" },
] as const satisfies ReadonlyArray<Pick<ExperienceLink, "title" | "description" | "href">>;
