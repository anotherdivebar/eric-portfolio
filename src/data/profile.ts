export const contact = {
  name: "Eric Martin",
  location: "Newton, Kansas",
  email: "ericm93.2023@outlook.com",
  phone: "316-214-9102",
  phoneHref: "tel:+13162149102",
  portfolioUrl: "https://eric-portfolio-five.vercel.app/",
  companyUrl: "https://www.atlas-beren-systems.com/",
} as const;

// Publish individual profiles only after Eric or a first-party source confirms ownership.
export const socialProfiles: { label: "LinkedIn" | "GitHub"; url: string }[] = [];

export const positioning = {
  title: "Business & Technology Leader",
  hero: { lead: "I solve complex business problems and", emphasis: "own the execution." },
  introduction: "I’m a business and technology leader. I’ve grown enterprise accounts, led national installation teams, and built software when the way we worked was holding us back.",
  availability: "Open to full-time opportunities",
  pageTitle: "Eric Martin | Business & Technology Leader",
  description: "Meet Eric Martin. Explore how he generated approximately $100M in sales opportunities, scaled national field operations, and built software to get more bids in front of customers.",
} as const;

export const featuredCases = ["kansas-electric", "program-delivery-at-scale", "atlas-beren-systems", "eden"] as const;
export type FeaturedCase = typeof featuredCases[number];

interface Measure {
  value: string;
  label: string;
  context: string;
  study: FeaturedCase;
}
export const measures = {
  opportunities: { value: "~$100M", label: "Sales opportunities generated", context: "Kansas Electric · 12 months", study: "kansas-electric" },
  wins: { value: "~$2M", label: "New business won", context: "Kansas Electric · 60 days", study: "kansas-electric" },
  scale: { value: "~$4M", label: "Annual revenue reached", context: "Vale · Within 18 months of launch", study: "program-delivery-at-scale" },
  estimating: { value: "Hours to minutes", label: "Estimating preparation time", context: "Kansas Electric · AI-assisted takeoffs", study: "kansas-electric" },
  bidRate: { value: "~3.6%", label: "Tracked opportunities reaching bid", context: "Kansas Electric · Before the tool", study: "kansas-electric" },
  productivity: { value: "~20%", label: "Improvement in team productivity", context: "Vale · National field operations", study: "program-delivery-at-scale" },
  speed: { value: "~15%", label: "Improvement in completion speed", context: "Vale · Deployment programs", study: "program-delivery-at-scale" },
  teams: { value: "Up to 10", label: "Installation teams coordinated nightly", context: "Vale · U.S. and Canada", study: "program-delivery-at-scale" },
  players: { value: "~30,000", label: "Players in the community", context: "Eden · Live multiplayer platform", study: "eden" },
} as const satisfies Record<string, Measure>;
export type MeasureId = keyof typeof measures;
export const homeMeasures: MeasureId[] = ["opportunities", "wins", "scale", "estimating"];
