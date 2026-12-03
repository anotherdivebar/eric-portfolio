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
  label: "Industrial sales & business development",
  pageTitle: "Eric Martin | Revenue Growth, Industrial Sales & Technology",
  description: "Eric Martin grows industrial accounts through long-term customer relationships and builds sales and estimating tools. Explore his work at Kansas Electric, Vale, and Atlas-Beren Systems.",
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
  { title: "Earn the next call", description: "A relationship I built at Vale helped me win Walmart’s emergency lighting and relay work at Kansas Electric. I stayed on as Walmart’s contact while our project managers delivered in two regions.", href: "/work/kansas-electric#from-an-existing-relationship-to-a-walmart-project", linkText: "How I won the Walmart work" },
  { title: "Give estimators time to bid", description: "At Kansas Electric, bid packages were arriving faster than we could review them. I built a tool that cut document review and takeoff preparation from hours to minutes. Our estimators checked the quantities before pricing.", href: "/work/kansas-electric#estimate-accelerator-documents-to-reviewable-take-offs", linkText: "See the estimating tool" },
  { title: "Stay close through delivery", description: "At Vale, the store manager knew whether a site was ready for an overnight install. Staying in touch helped me move crews to ready stores, resolve issues, and plan the next group of installations with the customer.", href: "/work/program-delivery-at-scale", linkText: "Inside a national rollout" },
] as const satisfies readonly ExperienceLink[];

export const industries = [
  { title: "Industrial & Manufacturing", description: "I pursued electrical infrastructure and automation work and helped develop and position portable 480V power distribution panels.", href: "/work/kansas-electric" },
  { title: "Construction & Specialty Contracting", description: "I coordinated renovations at Quality Solutions and later worked with electrical contractors on bids, estimating capacity, and field delivery.", href: "/work/quality-solutions" },
  { title: "Enterprise AI & Software", description: "I built Asterline to surface adoption risks and Parallax to help engineering leaders evaluate the cost and quality of AI-assisted work.", href: "/technical-projects" },
  { title: "Restaurants & Multi-Location Retail", description: "At Vale, I worked with customer teams on national POS, kiosk, and networking rollouts across stores with different opening hours and readiness dates.", href: "/work/program-delivery-at-scale" },
  { title: "Public Safety & Emergency Communications", description: "I trained dispatchers to take emergency calls and coordinate EMS, fire, and law enforcement while conditions changed in real time.", href: "/work/sedgwick-county-911" },
  { title: "Logistics & Field Services", description: "At Vale, I coordinated up to ten installation teams on a busy night across the U.S. and Canada, moving crews to ready sites when customer schedules changed.", href: "/work/program-delivery-at-scale#before-deployment" },
] as const satisfies ReadonlyArray<Pick<ExperienceLink, "title" | "description" | "href">>;
