import type { FeaturedCase, MeasureId } from "./profile";

interface RoleView {
  label: string;
  headline: string;
  description: string;
  measures: MeasureId[];
  cases: FeaturedCase[];
  capabilities: [string, string][];
  career: string;
  next: { href: string; label: string };
}

export const roles = {
  growth: {
    label: "Commercial growth", headline: "Grow the account. Keep the customer’s trust.",
    description: "I develop enterprise relationships by learning what a buyer needs and what the delivery team can promise. At Kansas Electric, a relationship I built in field services opened the door to electrical work across two regions.",
    measures: ["opportunities", "wins", "scale"], cases: ["kansas-electric", "program-delivery-at-scale", "atlas-beren-systems"],
    capabilities: [
      ["Account development", "I kept the customer relationship after the award, working with project managers on delivery and discussing the next group of sites."],
      ["Pipeline review", "I separated tracked opportunities, active bids, and wins so leadership could see where work stopped moving."],
      ["Partnerships and pricing", "At Vale I built proposals around manufacturer relationships, subcontractor coverage, and the actual cost of sending a crew."]
    ], career: "Field installations taught me what makes a commitment realistic. I carried that into national account development at Vale, industrial sales at Kansas Electric, and discovery and proposals at Atlas-Beren.",
    next: { href: "/commercial", label: "How I develop an account" }
  },
  operations: {
    label: "Operations leadership", headline: "Deliver across sites, shifts, and teams.",
    description: "At Vale Field Services I was accountable to customers for national technology rollouts. A store had to be ready, the right people and equipment had to arrive overnight, and the installation had to pass inspection before billing.",
    measures: ["teams", "speed", "productivity"], cases: ["program-delivery-at-scale", "kansas-electric"],
    capabilities: [
      ["Deployment planning", "I reviewed readiness with customers and reassigned crews to available stores when schedules changed."],
      ["People and quality", "I managed four field supervisors, wrote installation procedures, and trained crews to check the finished work before leaving."],
      ["Commercial accountability", "I priced installations, coordinated subcontractors, and resolved open items before the office invoiced the customer."]
    ], career: "Dispatch and personnel training taught me to communicate under pressure. National construction programs at Quality Solutions and technology rollouts at Vale extended that responsibility across customers, vendors, and field teams.",
    next: { href: "/work/quality-solutions", label: "Explore construction delivery" }
  },
  engineering: {
    label: "Software engineering", headline: "Build systems people can rely on.",
    description: "I build software around the records, permissions, and exceptions people encounter in daily work. My projects range from a multi-tenant business platform to document extraction and server-side changes on a live multiplayer game.",
    measures: ["estimating", "players"], cases: ["atlas-beren-systems", "kansas-electric", "eden"],
    capabilities: [
      ["Tenant boundaries", "In the Console, role-based access and PostgreSQL row-level security govern which records a person or assistant can read."],
      ["Failure and recovery", "A field report can wait on a device for connectivity. An ambiguous provider response can pause an automation until someone checks the result."],
      ["Live software", "On Eden I investigated slow events using server measurements and managed changes that had to preserve player progress."]
    ], career: "At Kansas Electric I independently built software around a constraint I encountered in sales. At Atlas-Beren I own the architecture and implementation. On Eden I share responsibility for live releases and production support.",
    next: { href: "/abs-tooling#migration-and-recovery", label: "Inspect the recovery design" }
  },
  solutions: {
    label: "Customer solutions", headline: "Turn a customer constraint into a working solution.",
    description: "I work with the people who sell a job, price it, and deliver it. At Kansas Electric that meant tracing stalled opportunities back to document review, then building software estimators could check against the bid package.",
    measures: ["bidRate", "estimating"], cases: ["kansas-electric", "atlas-beren-systems", "program-delivery-at-scale"],
    capabilities: [
      ["Technical discovery", "I compare the customer’s description with the work itself. Tracking where opportunities stopped helped isolate estimating capacity as a constraint."],
      ["A reviewable result", "The estimating tool exposed quantities and confidence for human review. Pricing remained with the estimator."],
      ["Implementation ownership", "At Vale I stayed involved from the site-readiness call through installation and customer sign-off."]
    ], career: "I’ve been the customer’s commercial contact, the manager responsible for deployment, and the engineer building a tool for the people doing the work. Those roles shape how I explain tradeoffs and agree on a deliverable.",
    next: { href: "/abs-tooling/account-walkthrough", label: "Follow a sample implementation" }
  },
  product: {
    label: "Product design", headline: "Design around the decisions users need to make.",
    description: "A contractor deciding what to bid and a player weighing a reward face different choices. In both settings I translate what users need into a change that fits the software and can be supported after release.",
    measures: ["players", "estimating"], cases: ["atlas-beren-systems", "eden", "kansas-electric"],
    capabilities: [
      ["Problem selection", "I started the Console with repeated handoffs between sales, estimating, and field work. Each handoff identified a record the next person needed."],
      ["Product tradeoffs", "On Eden I weighed requests for progression and reward changes against their effect on existing players and the economy."],
      ["Feedback after release", "Player reports, staff investigations, and server measurements helped me distinguish a balance issue from a performance problem."]
    ], career: "At Atlas-Beren I own product decisions and their implementation. On Eden I develop changes within an existing architecture and player community. At Kansas Electric I had a direct view of the estimating workflow I was changing.",
    next: { href: "/abs-tooling#customer-journey", label: "Explore a Console workflow" }
  }
} as const satisfies Record<string, RoleView>;
export type RoleId = keyof typeof roles;
