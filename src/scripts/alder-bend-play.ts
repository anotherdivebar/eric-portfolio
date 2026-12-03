import {
  evaluateScenario,
  scenarioStages,
  type ChoiceId,
  type ScenarioChoices,
} from "../lib/alder-bend-scenario";

const storageKey = "alder-bend-tour:choices:v1";
const currency = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });

function isChoice(value: unknown): value is ChoiceId {
  return value === "reference" || value === "alternate";
}

function loadChoices(): ScenarioChoices {
  const choices: ScenarioChoices = {};
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      for (const { id } of scenarioStages) {
        if (isChoice(saved[id])) choices[id] = saved[id];
      }
    }
  } catch {
    // A fresh run also works when browser storage is disabled or unreadable.
  }
  return choices;
}

function saveChoices(choices: ScenarioChoices) {
  try {
    if (Object.keys(choices).length) sessionStorage.setItem(storageKey, JSON.stringify(choices));
    else sessionStorage.removeItem(storageKey);
  } catch {
    // The in-memory choices remain active for the current page.
  }
}

function setText(root: Element, selector: string, text: string) {
  const field = root.querySelector(selector);
  if (field) field.textContent = text;
}

export function setupAlderBendChoices(
  tour: HTMLElement, chapters: HTMLElement[], signal: AbortSignal, navigate: (index: number) => void,
) {
  const stops = scenarioStages.map(stage => {
    const chapter = chapters.find(item => item.id === stage.id);
    const stepLink = tour.querySelector<HTMLAnchorElement>(`.timeline a[href="#${stage.id}"]`);
    return {
      stage, chapter, stepLink, linkLabel: stepLink?.getAttribute("aria-label") ?? "",
      fieldset: chapter?.querySelector<HTMLFieldSetElement>("[data-scenario-options]"),
      results: chapter?.querySelector<HTMLElement>("[data-scenario-results]"),
    };
  });
  const announcement = tour.querySelector<HTMLElement>("[data-scenario-announcement]");
  const ledger = tour.querySelector<HTMLElement>("[data-scenario-ledger]");
  let choices = loadChoices();

  function render(announceChoice?: string) {
    const outcome = evaluateScenario(choices);
    const amount = currency.format(outcome.contribution);
    const earningsLabel = outcome.complete ? "Closeout contribution" : "Projected contribution";
    for (const { stage, chapter, fieldset, results, stepLink, linkLabel } of stops) {
      const answer = choices[stage.id];
      if (fieldset) {
        for (const radio of fieldset.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
          radio.checked = radio.value === answer;
        }
      }
      if (stepLink) {
        stepLink.toggleAttribute("data-answered", Boolean(answer));
        stepLink.setAttribute("aria-label", answer ? `${linkLabel}, decision made` : linkLabel);
      }
      if (!results) continue;
      results.hidden = outcome.answered === 0;
      setText(results, "[data-run-label]", `${outcome.answered} of ${stops.length} decisions made`);
      setText(results, "[data-outcome=relationship]", outcome.relationship);
      setText(results, "[data-detail=relationship]", outcome.relationshipDetail);
      setText(results, "[data-outcome=schedule]", outcome.schedule);
      setText(results, "[data-detail=schedule]", outcome.scheduleDetail);
      setText(results, "[data-earnings-label]", earningsLabel);
      setText(results, "[data-outcome=contribution]", amount);
      setText(results, "[data-job-basis]", `${outcome.marginPercent}% margin · ${currency.format(outcome.revenue)} revenue less ${currency.format(outcome.cost)} in direct costs.`);
      setText(results, "[data-detail=contribution]", outcome.earningsDetail);
      const consequence = chapter?.querySelector<HTMLElement>("[data-consequence]");
      if (consequence) {
        consequence.textContent = stage.choices.find(option => option.id === answer)?.consequence ?? "";
        consequence.hidden = !answer;
      }
    }
    if (ledger) {
      ledger.hidden = outcome.answered === 0;
      setText(ledger, "[data-ledger-title]", outcome.complete ? "Your job at closeout" : "Your projected job closeout");
      const rows = outcome.ledger.map(line => {
        const row = document.createElement("tr");
        const heading = document.createElement("th");
        heading.scope = "row";
        heading.textContent = line.label;
        const value = document.createElement("td");
        value.textContent = currency.format(line.amount);
        row.append(heading, value);
        return row;
      });
      ledger.querySelector("[data-ledger-lines]")?.replaceChildren(...rows);
      setText(ledger, "[data-ledger-contribution]", amount);
      setText(ledger, "[data-ledger-margin]", percent.format(outcome.marginPercent / 100));
    }
    if (missing) missing.hidden = outcome.complete;
    if (announcement && announceChoice) {
      announcement.textContent = `${announceChoice}. ${outcome.relationship}. ${outcome.schedule}. ${earningsLabel} ${amount}.`;
    }
  }

  const missing = tour.querySelector<HTMLButtonElement>("[data-scenario-missing]");
  missing?.addEventListener("click", () => {
    const index = stops.findIndex(({ stage }) => !choices[stage.id]);
    if (index >= 0) navigate(index);
  }, { signal });

  for (const [index, { stage, chapter, fieldset }] of stops.entries()) {
    if (!chapter || !fieldset) continue;
    fieldset.hidden = false;
    const fallback = chapter.querySelector<HTMLElement>("[data-scenario-fallback]");
    if (fallback) fallback.hidden = true;
    fieldset.addEventListener("change", event => {
      const radio = event.target;
      if (!(radio instanceof HTMLInputElement) || !radio.checked || !isChoice(radio.value)) return;
      const option = stage.choices.find(item => item.id === radio.value);
      if (!option) return;
      choices[stage.id] = option.id;
      saveChoices(choices);
      render(option.label);
    }, { signal });
    chapter.querySelector("[data-scenario-next]")?.addEventListener("click", () => {
      if (index + 1 < stops.length) navigate(index + 1);
    }, { signal });
  }

  for (const reset of tour.querySelectorAll("[data-scenario-reset]")) {
    reset.addEventListener("click", event => {
      event.preventDefault();
      choices = {};
      saveChoices(choices);
      render();
      navigate(0);
      if (announcement) announcement.textContent = "Your choices have been cleared. Start a new run at step 1.";
    }, { signal });
  }
  render();
}
