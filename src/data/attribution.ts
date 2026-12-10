// Only non-personal, published campaign vocabulary may reach a provider.
// A numeric suffix can distinguish applications in the owner’s private tracker.
export const campaignNames = [
  "business_development", "strategic_partnerships", "commercial_strategy", "account_executive", "revenue_operations",
  "operations_leadership", "program_management", "implementation_leadership",
  "full_stack_engineering", "ai_engineering", "systems_engineering", "automation_engineering",
  "forward_deployed_engineering", "solutions_engineering", "technical_account_management",
  "product_management", "product_operations", "founding_product",
  "growth", "operations", "engineering", "solutions", "product",
] as const;
const vocabulary: Record<string, readonly string[]> = {
  utm_source: ["application", "linkedin", "referral", "resume", "email", "portfolio"],
  utm_medium: ["link", "email", "application", "social", "referral", "pdf"],
  utm_content: ["resume", "cover_letter", "profile", "follow_up", "portfolio"],
  utm_term: ["growth", "operations", "engineering", "solutions", "product"],
};

export function safeAttribution(params: URLSearchParams): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, values] of Object.entries(vocabulary)) {
    const value = params.get(key);
    if (value && values.includes(value)) result[key] = value;
  }
  const campaign = params.get("utm_campaign");
  if (campaign && campaignNames.some(name => name === campaign || (campaign.startsWith(name + "-") && /^\d{1,4}$/.test(campaign.slice(name.length + 1))))) {
    result.utm_campaign = campaign;
  }
  return result;
}
