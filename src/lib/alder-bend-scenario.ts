export type StageId = "prospecting" | "crm" | "marketing" | "operations" | "projects" | "automation" | "financial";
export type ChoiceId = "reference" | "alternate";
export type ScenarioChoices = Partial<Record<StageId, ChoiceId>>;

interface ScenarioStage {
  id: StageId;
  prompt: string;
  choices: readonly { id: ChoiceId; label: string; consequence: string }[];
}

export const scenarioStages: readonly ScenarioStage[] = [
  {
    id: "prospecting",
    prompt: "Who gets your first call about the second shift?",
    choices: [
      { id: "reference", label: "Ask Lena about the case backlog", consequence: "The packaging manager explains why operators leave Line 2 to stack cases. You have a production problem to discuss on the next call." },
      { id: "alternate", label: "Ask purchasing for an introduction", consequence: "Purchasing explains how the plant buys equipment and offers an introduction. Lena’s production priorities still need a conversation." },
    ],
  },
  {
    id: "crm",
    prompt: "How will you bring maintenance into the site walk?",
    choices: [
      { id: "reference", label: "Walk Line 2 with Lena and Dev", consequence: "Dev shows you the forklift aisle and explains when maintenance can release the line. You now have a direct working relationship with both people." },
      { id: "alternate", label: "Walk with Lena and send Dev the drawings", consequence: "Lena keeps the visit on the calendar while Dev is on another job. Dev can review the drawings, but Lena still carries the questions between teams." },
    ],
  },
  {
    id: "marketing",
    prompt: "The checklist uncovered a training requirement. When will you teach the shift lead?",
    choices: [
      { id: "reference", label: "Include training in Sunday’s handover", consequence: "Dev gets the hands-on session he requested. The quoted crew covers it during the shutdown, with two hours of Sunday’s schedule set aside." },
      { id: "alternate", label: "Add a weekday rehearsal with the shift lead", consequence: "A $900 trainer visit moves two hours of instruction ahead of the shutdown. The shift lead helps prepare the crew, and Dev still witnesses Sunday’s hands-on acceptance run." },
    ],
  },
  {
    id: "operations",
    prompt: "Purchasing wants the single station. What terms will you offer?",
    choices: [
      { id: "reference", label: "Hold the $140,000 fixed price", consequence: "Purchasing accepts the one-station scope at the quoted price. The plant keeps its aisle clear, and the installation follows the normal preparation schedule." },
      { id: "alternate", label: "Trade $3,000 for an early purchase order", consequence: "Purchasing commits early at $137,000. The shop uses the extra lead time to stage two hours of work before the shutdown." },
    ],
  },
  {
    id: "projects",
    prompt: "How much recovery time will you buy for the weekend?",
    choices: [
      { id: "reference", label: "Book the planned installation crew", consequence: "The project manager confirms the panel check and Dev’s line release with the scheduled crew. The job carries no backup crew charge." },
      { id: "alternate", label: "Reserve a backup crew for $1,600", consequence: "A second crew can take four hours of installation work in parallel after the panel and line are ready. Its $1,600 reservation fee applies even if the weekend runs on time." },
    ],
  },
  {
    id: "automation",
    prompt: "The supplier says the panel arrived. Who will verify it?",
    choices: [
      { id: "reference", label: "Have receiving trace the crate Thursday", consequence: "Receiving finds the panel at the second dock and checks it against the packing slip before dispatch. The installation crew starts with the panel in hand." },
      { id: "alternate", label: "Assign the Friday crew to trace the crate", consequence: "The crew spends four hours locating and verifying the panel before starting. That adds $1,200 in field labor. Time you reserved earlier can protect Monday’s restart." },
    ],
  },
  {
    id: "financial",
    prompt: "How will you close the job with Lena after the extra checkout shift?",
    choices: [
      { id: "reference", label: "Review the actual hours before pricing Line 3", consequence: "You show Lena what the extra checkout shift took and use the approved hours for the next estimate. The Line 2 invoice stands as issued." },
      { id: "alternate", label: "Issue a $1,500 service credit to the plant", consequence: "You recognize the plant team’s commissioning support with a new $1,500 credit against Line 2. Net job revenue falls by that amount. The crew’s hours and the restart stay as recorded." },
    ],
  },
];

export const scenarioAssumptions = "Every path assumes Alder Bend buys one station. Unanswered choices use the reference plan for estimates. Field closeout adds the same $3,500 checkout shift on every path. Schedule hours measure the change from the planned Monday restart. All amounts are illustrative US dollars before tax and company overhead.";

export interface ScenarioResult {
  answered: number;
  complete: boolean;
  relationship: string;
  relationshipDetail: string;
  schedule: string;
  scheduleDetail: string;
  delayHours: number;
  revenue: number;
  cost: number;
  contribution: number;
  marginPercent: number;
  earningsDetail: string;
  ledger: { label: string; amount: number }[];
}

function relationshipState(picks: ScenarioChoices, delayHours: number) {
  if (picks.financial && !picks.automation) return picks.financial === "alternate"
    ? { relationship: "Customer credit planned", relationshipDetail: "The owner would recognize the plant’s commissioning support with a credit. The delivery decision still determines whether Lena will also need a restart debrief." }
    : { relationship: "Closeout meeting planned", relationshipDetail: "The owner plans to bring actual hours to Lena. Whether they can move on to Line 3 depends on how the weekend finishes." };
  if (picks.financial === "alternate") return {
    relationship: delayHours ? "Recovery credit issued" : "Plant support recognized",
    relationshipDetail: delayHours
      ? "Lena has a service credit in hand. The team still owes her an explanation of the missed restart."
      : "The owner thanks Lena’s team for staying through checkout and issues a credit against their invoice.",
  };
  if (picks.financial) {
    if (delayHours) return { relationship: "Restart debrief due", relationshipDetail: "Lena needs an explanation for the late restart before discussing another line. The owner brings the actual hours to that conversation." };
    if (picks.crm === "alternate") return { relationship: "Follow-up through Lena", relationshipDetail: "Lena asks what Line 3 would cost and takes the estimate back to maintenance." };
    return { relationship: "Line 3 discussion", relationshipDetail: "Lena asks about a second installation. The owner can show her exactly how much time Line 2 took." };
  }
  if (picks.automation) return delayHours
    ? { relationship: "Restart promise missed", relationshipDetail: "The project manager needs to give Lena a revised restart time for the shipping team." }
    : { relationship: "Restart promise kept", relationshipDetail: "The team can give Lena a Monday restart despite the extra checkout shift." };
  if (picks.projects) return picks.projects === "alternate"
    ? { relationship: "Backup crew committed", relationshipDetail: "Lena can point her production team to a named contingency if the installation falls behind." }
    : { relationship: "Handoff agreed", relationshipDetail: "Dev owns the line release. Receiving and the project manager have agreed who checks the panel." };
  if (picks.operations) return picks.operations === "alternate"
    ? { relationship: "Early order secured", relationshipDetail: "Purchasing commits in return for the discount, giving the shop an earlier start on preparation." }
    : { relationship: "Single station approved", relationshipDetail: "Purchasing accepts the price and the layout that keeps Lena’s forklift aisle open." };
  if (picks.marketing) return picks.marketing === "alternate"
    ? { relationship: "Shift lead involved early", relationshipDetail: "The seller has a working session with the person who will run Line 2 on the new shift." }
    : { relationship: "Training agreed", relationshipDetail: "Dev’s request for Sunday training is part of the scope the seller takes to estimating." };
  if (picks.crm) return picks.crm === "alternate"
    ? { relationship: "Lena coordinates sign-off", relationshipDetail: "Lena carries Dev’s review back to the seller. The seller has yet to walk the bay with maintenance." }
    : { relationship: "Maintenance involved", relationshipDetail: "Lena and Dev can raise operating and maintenance questions directly with the seller." };
  if (picks.prospecting) return picks.prospecting === "alternate"
    ? { relationship: "Purchasing introduction", relationshipDetail: "The seller knows the buying process and is waiting to hear Lena’s operating priorities." }
    : { relationship: "Lena engaged", relationshipDetail: "The first conversation is with the manager who owns the packaging bottleneck." };
  return { relationship: "No contact yet", relationshipDetail: "Lena runs packaging, Dev leads maintenance, and purchasing issues the order." };
}

export function evaluateScenario(selections: ScenarioChoices): ScenarioResult {
  const picks: ScenarioChoices = {};
  for (const { id } of scenarioStages) {
    const choice = selections[id];
    if (choice === "reference" || choice === "alternate") picks[id] = choice;
  }
  const answered = Object.keys(picks).length;
  const complete = answered === scenarioStages.length;
  const rehearsal = picks.marketing === "alternate";
  const earlyOrder = picks.operations === "alternate";
  const backup = picks.projects === "alternate";
  const fridayTrace = picks.automation === "alternate";
  const fieldClosed = Boolean(picks.automation || picks.financial);

  const sales = [{ label: "Single-station contract", amount: 140_000 }];
  if (earlyOrder) sales.push({ label: "Early-order discount", amount: -3_000 });
  if (picks.financial === "alternate") sales.push({ label: "Customer service credit", amount: -1_500 });

  const costs = [
    { label: "Equipment and materials", amount: -84_000 },
    { label: "Planned engineering and field labor", amount: -23_000 },
    { label: "Freight and travel", amount: -5_000 },
  ];
  if (rehearsal) costs.push({ label: "Weekday trainer visit", amount: -900 });
  if (backup) costs.push({ label: "Backup crew reservation", amount: -1_600 });
  if (fridayTrace) costs.push({ label: "Friday dock search labor", amount: -1_200 });
  if (fieldClosed) costs.push({ label: "Extra checkout shift", amount: -3_500 });
  const revenue = sales.reduce((sum, row) => sum + row.amount, 0);
  const cost = costs.reduce((sum, row) => sum - row.amount, 0);
  const contribution = revenue - cost;

  // Only work moved off the critical path can absorb the Friday dock search.
  // Extra capacity never moves the plant's scheduled restart earlier than Monday.
  const recoveryHours = (rehearsal ? 2 : 0) + (earlyOrder ? 2 : 0) + (backup ? 4 : 0);
  const delayHours = Math.max(0, (fridayTrace ? 4 : 0) - recoveryHours);
  let schedule = recoveryHours ? `${recoveryHours} hours in reserve` : "Monday target";
  let scheduleDetail = recoveryHours
    ? `The team has ${recoveryHours} hours available to absorb a delay during the shutdown.`
    : "Friday release and Sunday acceptance leave the Monday restart on plan.";
  if (picks.automation) {
    schedule = delayHours ? `${delayHours} hours ${complete ? "late" : "past target"}` : (complete ? "Monday on time" : "Monday on track");
    scheduleDetail = fridayTrace
      ? `The dock search took four hours. Earlier commitments recovered ${Math.min(recoveryHours, 4)} of those hours.`
      : "Receiving verified the panel before dispatch. The crew completed checkout in time for Monday.";
  } else if (picks.financial) {
    schedule = "Monday projected";
    scheduleDetail = "This closeout projects a Monday restart if receiving checks the panel on Thursday. The delivery decision is still open.";
  }
  const earningsDetail = complete
    ? "Net job revenue less direct costs. Line 3 is a future opportunity and adds no revenue to this job."
    : fieldClosed
      ? "The projection includes the $3,500 checkout shift. Unanswered decisions still use the reference plan."
      : "The projection starts with the $112,000 cost estimate. The crew’s extra checkout hours enter at field closeout.";
  const relationship = relationshipState(picks, delayHours);
  const beyondSiteWalk = Boolean(picks.marketing || picks.operations || picks.projects || picks.automation || picks.financial);
  if (picks.crm && beyondSiteWalk) {
    const opener = picks.prospecting === "alternate" ? "Purchasing made the introduction" : picks.prospecting === "reference" ? "The first call reached packaging" : "";
    const contact = picks.crm === "reference" ? "the team met Dev on the plant floor" : "Lena remains the link to maintenance";
    relationship.relationshipDetail += opener ? ` ${opener}, and ${contact}.` : ` ${contact[0].toUpperCase()}${contact.slice(1)}.`;
  } else if (picks.prospecting && answered > 1) {
    relationship.relationshipDetail += picks.prospecting === "reference"
      ? " The relationship began with Lena’s production brief."
      : " Purchasing opened the account with an introduction.";
  }
  return {
    answered, complete, ...relationship,
    schedule, scheduleDetail, delayHours, revenue, cost, contribution,
    marginPercent: Math.round(contribution / revenue * 1_000) / 10,
    earningsDetail, ledger: [...sales, ...costs],
  };
}
