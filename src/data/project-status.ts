export const projectStatuses = [
  "In Development",
  "Working Prototype",
  "Public Demo",
  "Released",
  "Production Deployment",
] as const;

export type ProjectStatus = typeof projectStatuses[number];
